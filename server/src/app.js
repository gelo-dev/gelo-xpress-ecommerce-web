const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('node:path');
const multer = require('multer');
const routes = require('./routes');

const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY_HOPS) app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS));
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            imgSrc: ["'self'", 'https:', 'data:'],
            connectSrc: ["'self'"],
            upgradeInsecureRequests: process.env.NODE_ENV === 'production' ? [] : null,
        },
    },
}));
const origins = (process.env.CORS_ORIGINS || '').split(',').map((value) => value.trim()).filter(Boolean);
if (origins.length) app.use('/api', cors({ origin: origins }));
app.use('/api', express.json({ limit: '32kb' }), routes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'API endpoint not found.' }));

if (process.env.SERVE_CLIENT === 'true') {
    const client = path.resolve(__dirname, '../../client/dist');
    app.use(express.static(client, { index: false }));
    app.get('/', (_req, res) => res.sendFile(path.join(client, 'index.html')));
    app.get(/^[^.]*$/, (_req, res) => res.status(404).sendFile(path.join(client, 'index.html')));
}

app.use((_req, res) => res.status(404).json({ message: 'Page not found.' }));
app.use((error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (error instanceof multer.MulterError) {
        return res.status(error.code === 'LIMIT_FILE_SIZE' ? 413 : 400).json({ message: 'Invalid upload. Send one image of up to 5 MB.' });
    }
    if (error.status === 400 || error.status === 413) {
        return res.status(error.status).json({ message: error.status === 413 ? 'Request is too large.' : 'Invalid request body.' });
    }
    console.error('Request failed:', error.name);
    return res.status(500).json({ message: 'Something went wrong. Try again later.' });
});

module.exports = app;
