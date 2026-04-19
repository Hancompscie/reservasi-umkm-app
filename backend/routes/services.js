const express = require('express');
const router = express.Router();
const { query, run } = require('../config/database');
const { authMiddleware } = require('../middleware/auth');

router.get('/public', async (req, res) => {
    try {
        const services = await query('SELECT * FROM services');
        res.json({ services });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get services' });
    }
});

router.use(authMiddleware);

router.get('/', async (req, res) => {
    try {
        const services = await query('SELECT * FROM services');
        res.json({ services });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get services' });
    }
});

router.post('/', async (req, res) => {
    const { name, description, duration, price } = req.body;
    
    try {
        const result = await run(
            'INSERT INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)',
            [name, description || '', duration || 60, price]
        );
        res.json({ success: true, service_id: result.lastID });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create service' });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, description, duration, price } = req.body;
    
    try {
        await run('UPDATE services SET name = ?, description = ?, duration = ?, price = ? WHERE id = ?', 
            [name, description || '', duration || 60, price, id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update service' });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        await run('DELETE FROM services WHERE id = ?', [id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete service' });
    }
});

module.exports = router;