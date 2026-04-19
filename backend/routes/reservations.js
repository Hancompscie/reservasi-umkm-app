const express = require('express');
const router = express.Router();
const { query, run, get } = require('../config/database');
const { authMiddleware } = require('../middleware/auth');

router.get('/available-slots', async (req, res) => {
    const { date, service_id } = req.query;
    
    try {
        const booked = await query(
            'SELECT time FROM reservations WHERE date = ? AND status != "cancelled"', 
            [date]
        );
        const bookedTimes = booked.map(b => b.time);
        const allSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
        const available = allSlots.filter(slot => !bookedTimes.includes(slot));
        res.json({ slots: available });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get slots' });
    }
});

router.post('/', async (req, res) => {
    console.log('Received reservation data:', req.body);
    
    const { customer_name, customer_phone, service_id, date, time, notes } = req.body;
    
    if (!customer_name || !customer_phone || !service_id || !date || !time) {
        return res.status(400).json({ 
            error: 'Semua field wajib diisi: nama, telepon, layanan, tanggal, jam' 
        });
    }
    
    try {
        const result = await run(
            `INSERT INTO reservations (customer_name, customer_phone, service_id, date, time, notes, status) 
             VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
            [customer_name, customer_phone, service_id, date, time, notes || '']
        );
        
        console.log('Reservation created with ID:', result.lastID);
        res.json({ success: true, reservation_id: result.lastID });
    } catch (error) {
        console.error('Error creating reservation:', error);
        res.status(500).json({ error: 'Failed to create reservation: ' + error.message });
    }
});

router.use(authMiddleware);

router.get('/', async (req, res) => {
    try {
        const reservations = await query(`
            SELECT r.*, s.name as service_name, s.price 
            FROM reservations r
            LEFT JOIN services s ON r.service_id = s.id
            ORDER BY r.date DESC, r.time ASC
        `);
        res.json({ reservations });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get reservations' });
    }
});

router.put('/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    
    try {
        await run('UPDATE reservations SET status = ? WHERE id = ?', [status, id]);
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update status' });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        await run('DELETE FROM reservations WHERE id = ?', [id]);
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete reservation' });
    }
});

module.exports = router;