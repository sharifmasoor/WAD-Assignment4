// POST /api/orders  ->  validates an order and saves it in MongoDB.
// Body: { customerName, phone, items: [{ id, quantity }] }
// IMPORTANT: prices are NOT taken from the browser. We look each item up in the
// database and calculate the total here, so nobody can change a price by editing JS.
const { getDb } = require('../lib/db');

const PHONE_PATTERN = /^(03\d{9}|\+923\d{9})$/;   // same format as the A3 forms

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const body = req.body || {};
    const customerName = String(body.customerName || '').trim();
    const phone = String(body.phone || '').trim();
    const items = Array.isArray(body.items) ? body.items : [];

    if (customerName.length < 2 || customerName.length > 60) {
        return res.status(400).json({ error: 'Enter your name (2 to 60 characters).' });
    }
    if (!PHONE_PATTERN.test(phone)) {
        return res.status(400).json({ error: 'Enter a phone number like 03001234567 or +923001234567.' });
    }
    if (items.length === 0 || items.length > 30) {
        return res.status(400).json({ error: 'Your cart is empty.' });
    }

    try {
        const db = await getDb();
        const ids = items.map(item => Number(item.id));
        const found = await db.collection('products').find({ id: { $in: ids } }).toArray();

        const orderItems = [];
        let total = 0;
        for (const item of items) {
            const product = found.find(p => p.id === Number(item.id));
            const quantity = Number(item.quantity);
            if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
                return res.status(400).json({ error: 'One of the items in your cart is not valid.' });
            }
            orderItems.push({ id: product.id, name: product.name, price: product.price, quantity: quantity });
            total += product.price * quantity;
        }

        const result = await db.collection('orders').insertOne({
            customerName: customerName,
            phone: phone,
            items: orderItems,
            total: total,
            status: 'received',
            createdAt: new Date()
        });

        return res.status(201).json({ orderId: result.insertedId.toString(), total: total });
    } catch (err) {
        console.error('POST /api/orders failed:', err.message);
        return res.status(500).json({ error: 'Could not save your order. Please try again.' });
    }
};
