const pool = require('./src/config/db');

const migrate = async () => {
    try {
        await pool.query('ALTER TABLE users ADD COLUMN password VARCHAR(255);');
        console.log('Password column added successfully');
    } catch (err) {
        console.error('Migration failed (maybe column exists):', err.message);
    } finally {
        // We probably shouldn't end the pool if it's used by the app, but for a script we must to exit.
        // However, require('./src/config/db') shares the pool.
        // If the pool is exported as a singleton, we can use it.
        // But `pool.end()` might kill the app's connection if it's reusing the same process?
        // No, this script runs in a separate process.
        // So we can end it.
        // Wait, did I export pool instance or a class?
        // `const pool = require('../config/db');` in models suggests it exports a pool instance.
        // Let's check db.js content.
        process.exit();
    }
};

migrate();
