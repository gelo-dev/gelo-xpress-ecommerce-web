const bcrypt = require('bcrypt');
const User = require('../src/models/usersModel');

async function createAdmin() {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD || '';
    const full_name = process.env.ADMIN_NAME?.trim() || 'Administrator';
    if (!email || email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        || password.length < 8 || Buffer.byteLength(password) > 72 || full_name.length > 100) {
        throw new Error('Set valid ADMIN_EMAIL, ADMIN_PASSWORD and optional ADMIN_NAME.');
    }

    await User.create({ full_name, email, password: await bcrypt.hash(password, 10), role: 'admin' });
    console.log('Admin created.');
}

createAdmin().catch((error) => {
    console.error(error.name === 'Error' ? error.message : `Admin setup failed: ${error.name}`);
    process.exitCode = 1;
}).finally(() => User.sequelize.close());
