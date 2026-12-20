// Shared MongoDB connection used by every API route.
// Serverless functions can be started many times, so we keep ONE connection
// promise on `global` and reuse it instead of reconnecting on every request.
const { MongoClient } = require('mongodb');

async function getDb() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error('MONGODB_URI is not set');
    }
    if (!global._mongoClientPromise) {
        global._mongoClientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 8000, connectTimeoutMS: 8000 }).connect().catch(function (err) {
            global._mongoClientPromise = null;   // allow a retry on the next request
            throw err;
        });
    }
    const client = await global._mongoClientPromise;
    return client.db(process.env.MONGODB_DB || 'alkaram');
}

module.exports = { getDb };
