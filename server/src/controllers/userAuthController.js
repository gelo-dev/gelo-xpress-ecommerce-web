const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { UniqueConstraintError } = require('sequelize');
const User = require('../models/usersModel');

function credentials(body = {}) {
    return {
        email: typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '',
        password: typeof body?.password === 'string' ? body.password : '',
        full_name: typeof body?.full_name === 'string' ? body.full_name.trim() : '',
    };
}

function validCredentials({ email, password }) {
    return email.length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        && password.length > 0 && Buffer.byteLength(password) <= 72;
}

function publicUser({ id, full_name, email, role }) {
    return { id, full_name, email, role };
}

async function createAccount(req, res, role) {
    const data = credentials(req.body);
    if (!validCredentials(data) || data.full_name.length < 1 || data.full_name.length > 100 || data.password.length < 8) {
        return res.status(400).json({ message: 'Enter a valid name and email, and a password of at least 8 characters and at most 72 bytes.' });
    }

    try {
        const password = await bcrypt.hash(data.password, 10);
        const user = await User.create({ ...data, password, role });
        return res.status(201).json({
            message: role === 'admin' ? 'Admin Created' : 'User registered successfully',
            ...(role === 'admin' ? { adminId: user.id } : { user: publicUser(user) }),
        });
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).json({ message: 'Email is already registered.' });
        }
        throw error;
    }
}

exports.register = (req, res) => createAccount(req, res, 'user');
exports.createAdmin = (req, res) => createAccount(req, res, 'admin');

exports.login = async (req, res) => {
    const data = credentials(req.body);
    if (!validCredentials(data)) {
        return res.status(400).json({ message: 'Enter a valid email and password.' });
    }

    const user = await User.findOne({ where: { email: data.email } });
    // Perform a bcrypt comparison for unknown accounts as well.
    const fallbackHash = '$2b$10$O4sXtEURXt/LpwwBcL/riOakWm4jOgZ8DXhlcaW.HqS8okJ8DKaky';
    const matches = await bcrypt.compare(data.password, user?.password || fallbackHash);
    if (!user || !matches) {
        return res.status(401).json({ message: 'Email or password is incorrect.' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn: process.env.JWT_EXPIRES_IN || '2h',
    });
    return res.json({ message: 'Signed in.', token, user: publicUser(user) });
};

exports.authUser = (req, res) => res.json(req.user);
