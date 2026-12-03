# GeloXpress

GeloXpress is a responsive storefront with a live product catalog, promotional collections, customer accounts, and configurable support contact details. A React 19, Vite, and Tailwind client consumes an Express 5 API backed by Sequelize and MySQL. Product image uploads use Cloudinary.

## Local development

Use Node.js 22.12+ and MySQL 8. Create an empty development database and a database user with permissions for that database.

```sh
npm ci --prefix server
npm ci --prefix client
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Fill in the database settings in `server/.env` and generate a JWT secret with `openssl rand -hex 32`. Configure `DB_SSL_CA` with a trusted PEM CA file if MySQL requires TLS. The client variables are public and compiled into the frontend.

```sh
npm run db:init --prefix server
npm run dev --prefix server
```

In a second terminal run `npm run dev --prefix client` and use the URL Vite prints. Vite proxies `/api` to port 5000. For a different API host or port, set `VITE_API_URL` to the complete API base URL including `/api`, and allow the frontend origin in `CORS_ORIGINS`. The database initializer creates missing tables and leaves existing schema and rows intact.

| Setting | Purpose |
| --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_SSL_CA` | MySQL connection and optional CA file |
| `JWT_SECRET`, `JWT_EXPIRES_IN` | Signing secret of at least 32 bytes and token lifetime |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Required for new product image uploads |
| `PORT`, `SERVE_CLIENT`, `CORS_ORIGINS`, `TRUST_PROXY_HOPS` | HTTP serving, exact allowed origins, and known reverse-proxy hop count |
| `VITE_API_URL`, `VITE_STORE_CURRENCY` | Optional API base URL and verified ISO 4217 storefront currency |
| `VITE_SUPPORT_EMAIL`, `VITE_SUPPORT_PHONE`, `VITE_SHOW_SAMPLE_CONTENT` | Support contact and opt-in demonstration charts and reviews |

The storefront can run without an API for layout and content development. Catalog and account areas show service errors until the API becomes available. Set `VITE_SHOW_SAMPLE_CONTENT=true` to show the clearly labeled sample graphs and reviews.

## Catalog and accounts

The catalog supports browsing, search, category filtering, pagination, stock status, and product descriptions. Customers can register, sign in, restore a server-verified session, and sign out. The support form opens an email draft if a support address is configured.

For the first admin, supply `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optional `ADMIN_NAME` as local environment variables and run `npm run admin:create --prefix server`. Admin operations accept an admin bearer token.

| API | Access and purpose |
| --- | --- |
| `GET /api/categories` | List categories |
| `GET /api/products?q=&category=&page=1` | Search or filter products, 24 per page |
| `GET /api/products/:id` | Read a product |
| `POST /api/register`, `POST /api/login` | Register or obtain a bearer token using JSON |
| `GET /api/profile` | Read the current authenticated profile |
| `GET /api/users/:id`, `GET /api/users` | Self or admin lookup, and admin-only user list |
| `POST /api/create-admin` | Admin-only account creation with name, email, and password |
| `POST /api/categories` | Admin-only category creation with JSON `name` |
| `POST /api/upload-product` | Admin-only multipart upload with `image`, `name`, `price`, optional `description`, `stock`, and `category_id` |
| `PUT /api/products/:id` | Admin-only replacement of product fields using the same field names, with the original image retained |
| `DELETE /api/products/:id` | Admin-only product record deletion. Cloudinary assets are retained for manual review. |

## Project layout

- `client/src/pages` and `client/src/components` contain the storefront sections and account dialog.
- `client/src/api` contains the Axios client.
- `server/src/controllers`, `routes`, and `middlewares` implement the API.
- `server/src/models` and `config` contain database models and service configuration.
- `server/scripts` contains database initialization and administrator bootstrap.

## Tests

Run `npm run lint --prefix client` for the frontend. The API integration test requires an isolated MySQL database whose name ends in `_test` or `_qa`. Set the database environment variables to that database, run `npm run db:init --prefix server`, then run `RUN_DB_TESTS=1 npm test --prefix server`. The test creates identifiable fixture records and leaves them in the isolated database.

## Build and serve

```sh
npm run lint --prefix client
npm run build --prefix client
NODE_ENV=production SERVE_CLIENT=true npm start --prefix server
```

Serve HTTPS at the reverse proxy, keep MySQL private, and pass `/api` through to Express. Express can serve the client build on the same origin and returns a 404 for unknown page paths. For independent frontend hosting, configure the equivalent 404 handling and a build-time API URL. Set a fixed trusted proxy hop count only when it matches the deployment topology. For multiple API replicas, configure shared rate-limit enforcement at the gateway. Keep a backup and use reviewed migrations for changes to an existing production schema.

## Known limitations

Product management uses the admin API. Checkout, orders, payment, shipping, tax, transactional email, and password recovery require confirmed business rules and service configuration. Contact availability and displayed prices depend on verified support and currency settings. No production systems are contacted by local development.
