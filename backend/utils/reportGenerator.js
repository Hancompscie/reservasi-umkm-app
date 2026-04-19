const ExcelJS = require('exceljs');

async function generateExcelReport(reservations, businessName) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Laporan Reservasi');
    
    worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Nama Pelanggan', key: 'customer_name', width: 25 },
        { header: 'Nomor Telepon', key: 'customer_phone', width: 20 },
        { header: 'Layanan', key: 'service_name', width: 20 },
        { header: 'Tanggal', key: 'reservation_date', width: 15 },
        { header: 'Jam Mulai', key: 'start_time', width: 12 },
        { header: 'Jam Selesai', key: 'end_time', width: 12 },
        { header: 'Harga', key: 'price', width: 15 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Status Pembayaran', key: 'payment_status', width: 18 }
    ];
    
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF4472C4' }
    };
    
    reservations.forEach(reservation => {
        worksheet.addRow({
            id: reservation.id,
            customer_name: reservation.customer_name,
            customer_phone: reservation.customer_phone,
            service_name: reservation.service_name,
            reservation_date: reservation.reservation_date,
            start_time: reservation.start_time,
            end_time: reservation.end_time,
            price: reservation.price,
            status: reservation.status,
            payment_status: reservation.payment_status
        });
    });
    
    const totalAmount = reservations.reduce((sum, r) => sum + parseFloat(r.price || 0), 0);
    const totalRow = worksheet.addRow({
        customer_name: 'TOTAL',
        price: totalAmount
    });
    totalRow.font = { bold: true };
    
    return workbook;
}

module.exports = { generateExcelReport };