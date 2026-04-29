const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/orders - Create a new order
router.post('/', authenticateToken, async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { items } = req.body; // [{item_id, quantity}, ...]
        const userId = req.user.id;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Order must contain at least one item' });
        }

        // Validate all items exist and calculate total
        const itemIds = items.map(i => i.item_id);
        const [menuItems] = await connection.query(
            'SELECT id, price, name FROM menu_items WHERE id IN (?) AND availability = TRUE',
            [itemIds]
        );

        if (menuItems.length !== itemIds.length) {
            return res.status(400).json({ error: 'One or more items are unavailable' });
        }

        const priceMap = {};
        menuItems.forEach(mi => { priceMap[mi.id] = mi.price; });

        let totalAmount = 0;
        items.forEach(item => {
            totalAmount += priceMap[item.item_id] * item.quantity;
        });
        totalAmount = Math.round(totalAmount * 100) / 100;

        await connection.beginTransaction();

        // Create order
        const [orderResult] = await connection.query(
            'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
            [userId, totalAmount, 'pending']
        );
        const orderId = orderResult.insertId;

        // Insert order items
        const orderItemValues = items.map(item => [orderId, item.item_id, item.quantity]);
        await connection.query(
            'INSERT INTO order_items (order_id, item_id, quantity) VALUES ?',
            [orderItemValues]
        );

        await connection.commit();

        res.status(201).json({
            message: 'Order placed successfully',
            order: {
                id: orderId,
                total_amount: totalAmount,
                status: 'pending'
            }
        });
    } catch (err) {
        await connection.rollback();
        console.error('Order creation error:', err);
        res.status(500).json({ error: 'Server error' });
    } finally {
        connection.release();
    }
});

// GET /api/orders/:id - Get order by ID
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;

        const [orders] = await pool.query(
            `SELECT o.*, u.name as user_name, u.email as user_email
             FROM orders o
             JOIN users u ON o.user_id = u.id
             WHERE o.id = ?`,
            [orderId]
        );

        if (orders.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const order = orders[0];

        // Check access: user can only see own orders, admin can see all
        if (req.user.role !== 'admin' && order.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const [orderItems] = await pool.query(
            `SELECT oi.*, mi.name, mi.price, mi.category, mi.image_url
             FROM order_items oi
             JOIN menu_items mi ON oi.item_id = mi.id
             WHERE oi.order_id = ?`,
            [orderId]
        );

        res.json({
            ...order,
            items: orderItems
        });
    } catch (err) {
        console.error('Order fetch error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/orders/user/:userId - Get user's order history
router.get('/user/:userId', authenticateToken, async (req, res) => {
    try {
        const userId = parseInt(req.params.userId);

        // Users can only see their own orders
        if (req.user.role !== 'admin' && req.user.id !== userId) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const [orders] = await pool.query(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );

        // Fetch items for each order
        for (let order of orders) {
            const [items] = await pool.query(
                `SELECT oi.*, mi.name, mi.price, mi.category
                 FROM order_items oi
                 JOIN menu_items mi ON oi.item_id = mi.id
                 WHERE oi.order_id = ?`,
                [order.id]
            );
            order.items = items;
        }

        res.json(orders);
    } catch (err) {
        console.error('User orders fetch error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
