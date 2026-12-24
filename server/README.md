# Heritage Realty API

## Run locally

1. Set `MONGODB_URI` to a local MongoDB service or MongoDB Atlas database. For local development, keep settings in an untracked `server/.env` file.
2. Generate a unique session secret with `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"` and set it as `SESSION_SECRET`.
3. Install packages with `npm install`.
4. Load the demonstration listings with `npm run seed`.
5. Set `BOOTSTRAP_ADMIN_EMAIL` and a unique 15-64 character `BOOTSTRAP_ADMIN_PASSWORD` in the server environment, then run `npm run admin:create`. Remove the bootstrap password from the environment after account creation.
6. Start the API with `npm run dev`.

MongoDB is required in every environment so enquiries, listings, admin accounts, and sessions persist. The API listens on `http://localhost:5000` by default. Set `CLIENT_ORIGIN` to the frontend origin; multiple allowed origins can be comma-separated.

## Routes

- `GET /api/health` - service and storage status.
- `GET /api/properties` - property listings with optional `q`, `location`, `propertyType`, `listingType`, `minPrice`, `maxPrice`, `bedrooms`, `sort`, and `featured` filters.
- `GET /api/properties/:slug` - property detail.
- `GET /api/locations` - distinct locations in the listings.
- `POST /api/enquiries` - validate and store a contact or property enquiry.
- `GET /api/auth/csrf`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`, `PUT /api/auth/password` - session-based admin authentication.
- `/api/admin/*` - admin-only property management and enquiry review/status routes.

Admin sessions are stored in MongoDB, use HttpOnly cookies, rotate at login, expire after eight hours, and require a CSRF token for state changes. Login attempts are rate limited and repeated failures temporarily lock the account. Admin users can only be created with the one-time bootstrap command; there is no public registration endpoint.

For production, use HTTPS, a strong secret from your deployment secret manager, the exact production frontend origin in `CLIENT_ORIGIN`, and `TRUST_PROXY=true` only when TLS is terminated by a trusted reverse proxy. The seeded listings are sample data; the admin dashboard reads and writes property records in MongoDB.
