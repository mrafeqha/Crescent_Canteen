const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/menu
router.get('/', authenticateToken, async (req, res) => {
    try {
        const [items] = await pool.query(
            'SELECT * FROM menu_items WHERE availability = TRUE ORDER BY category, name'
        );
        res.json(items);
    } catch (err) {
        console.error('Menu fetch error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
