// GET /api/products  ->  returns every menu item stored in MongoDB.
const { getDb } = require('../lib/db');

module.exports = async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    try {
        const db = await getDb();
        const products = await db.collection('products')
            .find({}, { projection: { _id: 0 } })   // hide MongoDB's internal _id
            .sort({ id: 1 })
            .toArray();
        return res.status(200).json(products);
    } catch (err) {
        console.error('GET /api/products failed:', err.message);
        return res.status(500).json({ error: 'Could not load the menu. Please try again.' });
    }
};
