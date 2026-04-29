require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./config/db');

async function updateAdminPassword() {
    try {
        const hashedPassword = await bcrypt.hash('admin123', 12);
        await pool.query('UPDATE users SET password = ? WHERE email = ?', [hashedPassword, 'admin@canteen.edu']);
        console.log('Admin password successfully updated to admin123');
    } catch (err) {
        console.error('Error:', err);
    } finally {
        process.exit();
    }
}

updateAdminPassword();
