const jwt = require('jsonwebtoken');
const User = require('../models/usersModel');

exports.verifyTokens = async (req, res, next) => {
    const match = /^Bearer ([^\s]+)$/i.exec(req.get('authorization') || '');
    if (!match) return res.status(401).json({ message: 'Sign in to continue.' });

    let decoded;
    try {
        decoded = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ['HS256'] });
    } catch {
        return res.status(401).json({ message: 'Your session has expired or is invalid.' });
    }

    if (!Number.isSafeInteger(decoded?.id) || decoded.id < 1) {
        return res.status(401).json({ message: 'Your session is invalid.' });
    }

    const user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } });
    if (!user) return res.status(401).json({ message: 'Your session is invalid.' });
    req.user = user;
    next();
};
