# Launch checklist

## Implemented in the app

- Public property browsing, detail pages, search and filters, contact forms, responsive layouts, and API-backed listings and enquiries.
- Admin sign-in with no public registration, bcrypt password hashes, MongoDB-backed sessions, session rotation, eight-hour expiry, admin role checks, CSRF protection, login rate limits and temporary account lockout.
- Admin dashboard for property CRUD, enquiry status review and password changes.
- API startup requires MongoDB; property and enquiry data are not silently stored in process memory.

## Required before a public launch

- Replace and verify all sample listings, prices, availability, property photos, and marketing copy. Confirm rights to every image.
- Verify the agency's public name, address, phone, email, service area, opening hours and social links. Current content is example content and must not be presented as verified business information.
- Publish owner-approved privacy and cookie notices that explain enquiry data use, retention, contact details and user rights. Set an operational process for lead access, retention and deletion.
- Provision production hosting, DNS and HTTPS, a managed MongoDB database with backups, and a deployment secret manager.
- Configure `NODE_ENV=production`, `MONGODB_URI`, a unique `SESSION_SECRET` of at least 32 characters, the exact HTTPS `CLIENT_ORIGIN`, and the frontend `VITE_API_BASE_URL`. Set `TRUST_PROXY=true` only when the app is behind the trusted TLS-terminating proxy. Use `SESSION_COOKIE_SAME_SITE=none` only if frontend and API are cross-site; HTTPS is required in that case.
- Create the first admin on the production database with temporary `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD` values, run `npm run admin:create` from `server`, then remove the bootstrap password from the deployment environment. Use a unique passphrase and do not share it in chat or source control.
- Verify the production domain, CORS, secure cookies, login/logout, denied unauthenticated admin access, CSRF rejection, property changes, enquiry delivery/review, database restore, monitoring and error alerts.

## Local run

Frontend: `cd client && npm run dev` (normally `http://localhost:5173`).

API: start MongoDB, configure `server/.env`, seed example listings with `cd server && npm run seed`, then run `npm run dev` (normally `http://localhost:5000`). Create an admin with the one-time bootstrap procedure before visiting `/admin/login`.

The local seed dataset is demonstration content. A successful local build or smoke check does not validate production hosting, real agency information, legal notices, backup recovery or third-party image rights.
