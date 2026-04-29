const express = require('express');
const pool = require('../config/db');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// PUT /api/admin/orders/:id/complete - Mark order as completed
router.put('/orders/:id/complete', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const orderId = req.params.id;

        const [orders] = await pool.query('SELECT * FROM orders WHERE id = ?', [orderId]);
        if (orders.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        if (orders[0].status === 'completed') {
            return res.status(400).json({ error: 'Order already completed' });
        }

        await pool.query(
            'UPDATE orders SET status = ? WHERE id = ?',
            ['completed', orderId]
        );

        // Get updated order with items
        const [updatedOrders] = await pool.query(
            `SELECT o.*, u.name as user_name, u.email as user_email
             FROM orders o
             JOIN users u ON o.user_id = u.id
             WHERE o.id = ?`,
            [orderId]
        );

        const [orderItems] = await pool.query(
            `SELECT oi.*, mi.name, mi.price, mi.category
             FROM order_items oi
             JOIN menu_items mi ON oi.item_id = mi.id
             WHERE oi.order_id = ?`,
            [orderId]
        );

        res.json({
            message: 'Order marked as completed',
            order: {
                ...updatedOrders[0],
                items: orderItems
            }
        });
    } catch (err) {
        console.error('Order complete error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/admin/orders/today - Get today's orders and stats
router.get('/orders/today', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // Get today's orders
        const [orders] = await pool.query(
            `SELECT o.*, u.name as user_name, u.email as user_email
             FROM orders o
             JOIN users u ON o.user_id = u.id
             WHERE DATE(o.created_at) = CURDATE()
             ORDER BY o.created_at DESC`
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

        // Calculate stats
        const totalOrders = orders.length;
        const completedOrders = orders.filter(o => o.status === 'completed').length;
        const pendingOrders = orders.filter(o => o.status === 'pending').length;
        const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total_amount), 0);

        res.json({
            stats: {
                totalOrders,
                completedOrders,
                pendingOrders,
                totalRevenue: Math.round(totalRevenue * 100) / 100
            },
            orders
        });
    } catch (err) {
        console.error('Admin orders fetch error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
