const express = require('express');
const { rateLimit } = require('express-rate-limit');
const upload = require('../middlewares/multer');
const users = require('../controllers/userController');
const auth = require('../controllers/userAuthController');
const catalog = require('../controllers/catalogController');
const inventory = require('../controllers/adminController');
const { verifyTokens } = require('../middlewares/UserAuth.middleware');
const { isAdmin } = require('../middlewares/adminAuth.middleware');

const router = express.Router();
const admin = [verifyTokens, isAdmin];
const authLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many account attempts. Try again later.' } });

router.param('id', (req, res, next, id) => {
    if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) {
        return res.status(400).json({ message: 'Invalid ID.' });
    }
    next();
});

router.get('/', (_req, res) => res.json({ service: 'GeloXpress API' }));
router.get('/users', admin, users.getAllUsers);
router.get('/users/:id', verifyTokens, users.getUserById);
router.get('/profile', verifyTokens, auth.authUser);
router.post('/create-admin', admin, auth.createAdmin);
router.post('/register', authLimit, auth.register);
router.post('/login', authLimit, auth.login);

router.get('/categories', catalog.listCategories);
router.post('/categories', admin, inventory.createCategory);
router.get('/products', catalog.listProducts);
router.get('/products/:id', catalog.getProduct);
router.post('/upload-product', admin, upload.single('image'), inventory.uploadProduct);
router.put('/products/:id', admin, inventory.updateProduct);
router.delete('/products/:id', admin, inventory.deleteProduct);

module.exports = router;
