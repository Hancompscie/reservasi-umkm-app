const { body, validationResult } = require('express-validator');

const validateReservation = [
    body('customer_name').notEmpty().withMessage('Nama pelanggan wajib diisi'),
    body('customer_phone').isMobilePhone('id-ID').withMessage('Nomor telepon tidak valid'),
    body('reservation_date').isDate().withMessage('Tanggal tidak valid'),
    body('start_time').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Format jam tidak valid'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

const validateService = [
    body('name').notEmpty().withMessage('Nama layanan wajib diisi'),
    body('price').isNumeric().withMessage('Harga harus angka'),
    body('duration').isInt({ min: 15 }).withMessage('Durasi minimal 15 menit'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = { validateReservation, validateService };