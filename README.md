# MAZAJNUTS — Independent Qatar e-commerce website

A fresh Next.js App Router project for a bilingual (English / Arabic) nuts, dates and snacks store in Qatar. It is independent from MATIGR and does not call the MATIGR API. Currency is QAR.

## Included
- Responsive storefront with English/Arabic language toggle and RTL layout
- Product categories, search, product cards, add-to-basket and quantity controls
- Single-item and weight-based product data model (`piece`, `100g`, `250g`, `500g`, `1kg`, `pack`)
- Checkout form for Qatar delivery address and optional browser GPS latitude/longitude
- MongoDB models and REST endpoints for products and order creation
- Admin sign-in and protected product/order management endpoints using an HTTP-only signed cookie
- Optional Cloudinary environment settings for future image upload integration

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- MongoDB Atlas database

## Run locally
1. Extract the ZIP and open the `MAZAJNUTS` folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and a long random `AUTH_SECRET`.
5. Run `npm run dev` and open http://localhost:3000.

## Deploy (Vercel)
1. Push this folder to a new GitHub repository.
2. Import that repository into Vercel as a new project (do not reuse the MATIGR project unless you intentionally want to).
3. Add the same environment variables from `.env.local` in Vercel Project Settings → Environment Variables.
4. Deploy. Add your MAZAJNUTS domain in Vercel → Settings → Domains and configure the DNS records Vercel displays.

## API overview
- `GET /api/products` — reads active products from MongoDB; returns an empty list if DB is not configured/unavailable (the storefront then displays demo products).
- `POST /api/orders` — creates an order using product IDs, quantities, customer details, address and optional `latitude`/`longitude`. Delivery fee defaults to QAR 10.
- `POST /api/admin/login` — checks `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then sets `mz_admin` HTTP-only cookie.
- `POST /api/admin/logout` — clears the admin cookie.
- `/api/admin/products` — authenticated GET/POST/PATCH/DELETE product management.
- `/api/admin/orders` — authenticated GET and PATCH order status management.

## Important production notes
This ZIP is a runnable starter storefront and API foundation, not a fully finished production marketplace. The admin page includes sign-in, product create/edit/delete, and order listing/status updates. CSV bulk import and direct Cloudinary upload UI are not included in this version; product image URLs can be entered in the admin form. Seed initial products through the admin page after connecting MongoDB. The current storefront has demo products until records are inserted in MongoDB. Configure delivery fees, phone/contact details, policies, Qatar delivery coverage and tax/accounting requirements before launch.

GPS is requested only after a customer taps “Use my current location”; the browser must grant permission. Customers can still enter their address manually. Do not treat GPS coordinates as a replacement for a written address.

## Product document fields
`nameEn`, `nameAr`, `descriptionEn`, `descriptionAr`, `category`, `image`, `price` (QAR), `compareAtPrice`, `unit`, `saleType` (`single` or `weight`), `stock`, `featured`, `active`.

## Security
Use a unique strong admin password and `AUTH_SECRET`. Restrict MongoDB network access, create a least-privilege database user, and never commit `.env.local`.
