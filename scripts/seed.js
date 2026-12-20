// Run once:  npm run seed
// Clears the "products" collection and inserts the 12 menu items.
const { getDb } = require('../lib/db');
const products = require('../lib/products');

async function main() {
    const db = await getDb();
    const collection = db.collection('products');

    await collection.deleteMany({});
    await collection.createIndex({ id: 1 }, { unique: true });
    const result = await collection.insertMany(products);

    console.log('Inserted ' + result.insertedCount + ' products into MongoDB.');
    process.exit(0);
}

main().catch(function (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
});
