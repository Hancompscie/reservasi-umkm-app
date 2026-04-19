const express = require('express');
const router = express.Router();
const { query } = require('../config/database');
const { authMiddleware } = require('../middleware/auth');
const ExcelJS = require('exceljs');

router.use(authMiddleware);

router.get('/stats', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        
        const todayStats = await query(
            `SELECT COUNT(*) as total FROM reservations WHERE date = ?`,
            [today]
        );
        
        const monthlyStats = await query(
            `SELECT COUNT(*) as total, COALESCE(SUM(s.price), 0) as revenue
             FROM reservations r
             LEFT JOIN services s ON r.service_id = s.id
             WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')`
        );
        
        res.json({
            stats: {
                today: { total: todayStats[0]?.total || 0 },
                monthly: { total_bookings: monthlyStats[0]?.total || 0, total_revenue: monthlyStats[0]?.revenue || 0 },
                recent_reservations: [],
                popular_services: []
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get stats' });
    }
});

router.get('/export/excel', async (req, res) => {
    try {
        const reservations = await query(`
            SELECT r.*, s.name as service_name, s.price 
            FROM reservations r
            LEFT JOIN services s ON r.service_id = s.id
            ORDER BY r.date DESC
        `);
        
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Laporan Reservasi');
        
        worksheet.columns = [
            { header: 'ID', key: 'id', width: 10 },
            { header: 'Pelanggan', key: 'customer_name', width: 25 },
            { header: 'Telepon', key: 'customer_phone', width: 20 },
            { header: 'Layanan', key: 'service_name', width: 20 },
            { header: 'Tanggal', key: 'date', width: 15 },
            { header: 'Jam', key: 'time', width: 12 },
            { header: 'Status', key: 'status', width: 15 }
        ];
        
        reservations.forEach(r => worksheet.addRow(r));
        
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename=laporan_${Date.now()}.xlsx`);
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        res.status(500).json({ error: 'Failed to export' });
    }
});

module.exports = router;