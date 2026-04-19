const express = require('express');
const router = express.Router();
const { query, run, get } = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { authMiddleware } = require('../middleware/auth');

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const user = await get('SELECT * FROM users WHERE email = ?', [email]);
        
        if (!user) {
            return res.status(401).json({ error: 'Email tidak ditemukan' });
        }
        
        const isValid = bcrypt.compareSync(password, user.password);
        
        if (!isValid) {
            return res.status(401).json({ error: 'Password salah' });
        }
        
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await get('SELECT id, name, email, role FROM users WHERE id = ?', [req.user.id]);
        res.json({ user });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get profile' });
    }
});

module.exports = router;