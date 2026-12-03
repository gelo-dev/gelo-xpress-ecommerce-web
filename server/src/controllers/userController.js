const User = require('../models/usersModel');

const attributes = { exclude: ['password'] };

exports.getAllUsers = async (_req, res) => {
    res.json(await User.findAll({ attributes, order: [['id', 'ASC']] }));
};

exports.getUserById = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) {
        return res.status(400).json({ message: 'Invalid user ID.' });
    }
    if (req.user.role !== 'admin' && req.user.id !== id) {
        return res.status(403).json({ message: 'Access denied.' });
    }
    const user = await User.findByPk(id, { attributes });
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json(user);
};
