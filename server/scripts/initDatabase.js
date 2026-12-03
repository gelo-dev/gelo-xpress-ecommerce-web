const database = require('../src/config/database');
const Category = require('../src/models/productCategory');
const Product = require('../src/models/productsModel');
const User = require('../src/models/usersModel');

async function initialize() {
    // Create missing tables without altering or dropping existing tables.
    await Category.sync();
    await Product.sync();
    await User.sync();
    console.log('Database tables are ready.');
}

initialize().catch((error) => {
    console.error('Database setup failed:', error.name);
    process.exitCode = 1;
}).finally(() => database.close());
