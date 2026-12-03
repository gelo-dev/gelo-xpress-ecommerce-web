const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { randomUUID } = require('node:crypto');

test('storefront API with an isolated MySQL database', {
    skip: process.env.RUN_DB_TESTS !== '1' && 'Set RUN_DB_TESTS=1 with an isolated MySQL database',
}, async (t) => {
    assert.match(process.env.DB_NAME || '', /(?:_test|_qa)$/);
    const app = require('../src/app');
    const User = require('../src/models/usersModel');
    const Product = require('../src/models/productsModel');
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(async () => {
        await new Promise((resolve) => server.close(resolve));
        await User.sequelize.close();
    });

    const base = `http://127.0.0.1:${server.address().port}/api`;
    const password = 'isolated-test-password';
    const identity = randomUUID();
    const account = { full_name: 'Store Tester', email: `${identity}@example.test`, password };
    const headers = (token) => ({ Authorization: `Bearer ${token}` });
    function request(path, status, options) {
        return fetch(base + path, options).then(async (response) => {
            const output = await response.text();
            assert.equal(response.status, status, `${path}: ${output}`);
            return output ? JSON.parse(output) : undefined;
        });
    }
    function json(method, body, token) {
        return { method, headers: { 'Content-Type': 'application/json', ...(token ? headers(token) : {}) }, body: JSON.stringify(body) };
    }

    await request('/register', 400, json('POST', { ...account, password: 'short' }));
    const registration = await request('/register', 201, json('POST', account));
    assert.equal(registration.user.password, undefined);
    await request('/register', 409, json('POST', account));
    await request('/login', 401, json('POST', { ...account, password: 'incorrect' }));
    const { token, user } = await request('/login', 200, json('POST', account));
    assert.equal(user.role, 'user');
    await request('/profile', 401, { headers: headers('invalid') });
    const profile = await request('/profile', 200, { headers: headers(token) });
    assert.equal(profile.email, account.email);
    assert.equal(profile.password, undefined);
    await request(`/users/${user.id}`, 401);
    await request(`/users/${user.id}`, 200, { headers: headers(token) });
    await request(`/users/${user.id + 1}`, 403, { headers: headers(token) });
    await request('/users', 403, { headers: headers(token) });
    await request('/upload-product', 403, { method: 'POST', headers: headers(token) });
    await request('/create-admin', 403, json('POST', account, token));

    await User.update({ role: 'admin' }, { where: { id: user.id } });
    const [first] = await request('/users', 200, { headers: headers(token) });
    assert.equal(first.password, undefined);
    const category = await request('/categories', 201, json('POST', { name: `QA ${identity}` }, token));
    const product = await Product.create({ name: `QA product ${identity}`, price: '12.30', stock: 2, category_id: category.id });
    const filters = new URLSearchParams({ q: identity, category: category.id });
    const result = await request(`/products?${filters}`, 200);
    assert.equal(result.total, 1);
    assert.equal(result.products[0].id, product.id);
    assert.equal(result.products[0].public_id, undefined);
    await request(`/products/${product.id}`, 200);
    await request('/products?page=0', 400);
    await request('/products?q=x&q=y', 400);
    await request('/products/invalid', 400);
    await request('/products/2147483647', 404);
    await request('/products/2147483647', 404, { method: 'DELETE', headers: headers(token) });
    await request(`/products/${product.id}`, 400, json('PUT', { name: '', price: 0 }, token));
    const updated = await request(`/products/${product.id}`, 200, json('PUT', {
        name: product.name, price: '14.00', stock: 0, category_id: category.id,
    }, token));
    assert.equal(updated.stock, 0);
    await request('/upload-product', 400, { method: 'POST', headers: headers(token) });
    const invalidFile = new FormData();
    invalidFile.set('name', 'QA invalid upload');
    invalidFile.set('price', '1.00');
    invalidFile.set('image', new Blob(['not an image'], { type: 'image/png' }), 'invalid.png');
    await request('/upload-product', 400, { method: 'POST', headers: headers(token), body: invalidFile });
    await request('/missing', 404);

    await User.update({ role: 'user' }, { where: { id: user.id } });
    await request('/users', 403, { headers: headers(token) });
});
