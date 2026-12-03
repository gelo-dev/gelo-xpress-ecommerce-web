require('dotenv').config({ quiet: true });
const { readFileSync } = require('node:fs');
const { Sequelize } = require('sequelize');

module.exports = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    logging: false,
    dialectOptions: process.env.DB_SSL_CA
        ? { ssl: { ca: readFileSync(process.env.DB_SSL_CA) } }
        : {},
});
