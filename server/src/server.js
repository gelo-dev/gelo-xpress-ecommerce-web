require('dotenv').config({ quiet: true });
const app = require('./app');
const database = require('./config/database');

async function start() {
    if (!process.env.DB_NAME || !process.env.DB_USER || !process.env.DB_PASSWORD) {
        throw new Error('Configure DB_NAME, DB_USER and DB_PASSWORD.');
    }
    if (Buffer.byteLength(process.env.JWT_SECRET || '') < 32) {
        throw new Error('JWT_SECRET must be at least 32 bytes.');
    }
    await database.authenticate();
    const port = Number(process.env.PORT || 5000);
    app.listen(port, () => console.log(`GeloXpress API listening on port ${port}`));
}

start().catch(async (error) => {
    console.error('API startup failed:', error.name === 'Error' ? error.message : error.name);
    await database.close();
    process.exitCode = 1;
});
