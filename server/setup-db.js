require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setup() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 3306,
        multipleStatements: true
    });

    try {
        console.log('Creating database and tables...');
        const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
        await connection.query(schema);
        console.log('Tables created successfully.');

        console.log('Seeding data...');
        const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
        await connection.query(seed);
        console.log('Seed data inserted successfully.');

        console.log('Database setup complete!');
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            console.log('Seed data already exists. Skipping...');
        } else {
            console.error('Setup error:', err.message);
        }
    } finally {
        await connection.end();
    }
}

setup();
