const db = require('../config/db');

exports.placeOrder = async (req, res) => {
    // Expected body: { user_id, items: [{ product_id, quantity, price }] }
    // Note: In a real app, price should be fetched from DB to prevent tampering. 
    // For this assignment, we'll trust the input or simplified validation.

    const { user_id, items } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: 'No items in order' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Calculate total (or trust frontend, but let's recalculate or verify)
        // For simplicity, we assume frontend provides correct `total_amount` or we sum it up.
        // Let's sum it up based on payload for now.
        const total_amount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // 2. Insert into orders
        const [orderResult] = await connection.query(
            'INSERT INTO orders (user_id, total_amount) VALUES (?, ?)',
            [user_id, total_amount]
        );

        const orderId = orderResult.insertId;

        // 3. Insert order_items
        const orderItemsValues = items.map(item => [orderId, item.product_id, item.quantity, item.price]);

        await connection.query(
            'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?',
            [orderItemsValues]
        );

        await connection.commit();

        res.status(201).json({ message: 'Order placed successfully', orderId });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Failed to place order' });
    } finally {
        connection.release();
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const [orders] = await db.query('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.params.userId]);
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
