const cloudinary = require('../config/cloudinaryConfig');
const Product = require('../models/productsModel');
const Category = require('../models/productCategory');

async function readProductFields(body) {
    const { name, description = '', price, stock = '0', category_id } = body || {};
    const validNumber = (value, pattern) => ['string', 'number'].includes(typeof value)
        && pattern.test(String(value));
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 150
        || typeof description !== 'string' || description.length > 5000
        || !validNumber(price, /^\d{1,8}(\.\d{1,2})?$/)
        || !validNumber(stock, /^\d{1,10}$/) || Number(stock) > 2147483647) {
        return null;
    }
    let categoryId = null;
    if (category_id !== undefined && category_id !== null && category_id !== '') {
        if (!validNumber(category_id, /^[1-9]\d{0,9}$/)) return null;
        categoryId = Number(category_id);
        if (!await Category.findByPk(categoryId)) return null;
    }
    return { name: name.trim(), description: description.trim(), price, stock: Number(stock), category_id: categoryId };
}

function imageType(buffer) {
    if (buffer.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'image/png';
    if (buffer.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'))) return 'image/jpeg';
    if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
    return null;
}

exports.uploadProduct = async (req, res) => {
    const values = await readProductFields(req.body);
    const type = req.file && imageType(req.file.buffer);
    if (!values || !type) {
        return res.status(400).json({ message: 'Provide valid product details and a PNG, JPEG, or WebP image.' });
    }

    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        return res.status(503).json({ message: 'Image uploads are unavailable.' });
    }

    const upload = await cloudinary.uploader.upload(
        `data:${type};base64,${req.file.buffer.toString('base64')}`,
        { folder: 'products', resource_type: 'image' },
    );
    try {
        const product = await Product.create({ ...values, image: upload.secure_url, public_id: upload.public_id });
        return res.status(201).json({ message: 'Product created successfully', product });
    } catch (error) {
        await cloudinary.uploader.destroy(upload.public_id).catch(() => {
            console.error('Product image cleanup failed for asset', upload.public_id);
        });
        throw error;
    }
};

exports.updateProduct = async (req, res) => {
    const values = await readProductFields(req.body);
    if (!values) return res.status(400).json({ message: 'Provide valid product details.' });
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    await product.update(values);
    res.json(product);
};

exports.deleteProduct = async (req, res) => {
    const removed = await Product.destroy({ where: { id: req.params.id } });
    if (!removed) return res.status(404).json({ message: 'Product not found.' });
    res.status(204).end();
};

exports.createCategory = async (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 100) return res.status(400).json({ message: 'Enter a category name of up to 100 characters.' });
    const category = await Category.create({ name });
    res.status(201).json(category);
};
