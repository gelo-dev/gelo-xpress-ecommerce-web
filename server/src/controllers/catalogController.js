const { Op } = require('sequelize');
const Product = require('../models/productsModel');
const Category = require('../models/productCategory');

const attributes = { exclude: ['public_id'] };

exports.listCategories = async (_req, res) => {
    res.json(await Category.findAll({ order: [['name', 'ASC']], attributes: ['id', 'name'] }));
};

exports.listProducts = async (req, res) => {
    const { q = '', category, page = '1' } = req.query;
    if (typeof page !== 'string' || !/^\d{1,5}$/.test(page) || Number(page) < 1
        || typeof q !== 'string' || q.length > 100
        || (category !== undefined && (typeof category !== 'string' || !/^[1-9]\d{0,9}$/.test(category)))) {
        return res.status(400).json({ message: 'Invalid catalog filters.' });
    }
    const where = {};
    if (category) where.category_id = Number(category);
    const search = q.trim();
    if (search) where.name = { [Op.like]: `%${search.replace(/[\\%_]/g, '\\$&')}%` };

    const limit = 24;
    const { rows, count } = await Product.findAndCountAll({
        attributes, where, limit, offset: (Number(page) - 1) * limit,
        order: [['id', 'DESC']],
    });
    res.json({ products: rows, page: Number(page), totalPages: Math.ceil(count / limit), total: count });
};

exports.getProduct = async (req, res) => {
    const product = await Product.findByPk(req.params.id, { attributes });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
};
