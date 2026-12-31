# MAZAJNUTS Qatar — Responsive Next.js Storefront

A standalone, responsive English/Arabic storefront UI for Qatar. It includes desktop and mobile layouts, RTL support, QAR pricing, product categories, search, product filtering, quantity controls, and a cart drawer.

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm start
```

## Deploy to Render
1. Extract this ZIP and push the project to a GitHub repository.
2. Create a Render **Web Service** connected to that repository.
3. Build Command: `npm install && npm run build`
4. Start Command: `npm start`
5. Runtime: Node 20 or 22.

## Included in this package
- Responsive desktop and mobile storefront
- English / Arabic language toggle with RTL layout
- Qatar / QAR presentation
- Category navigation and product filters
- Product search
- Add-to-cart and quantity increase/decrease
- Cart drawer with subtotal
- Responsive mobile bottom navigation

## Important integration notes
This is a frontend storefront starter/demo. Product data is currently stored in `app/page.tsx` for demonstration. The checkout button intentionally prompts for backend/payment integration. Before accepting real orders, connect:
- A secure backend API and database
- Admin authentication and product management
- Order creation and order status APIs
- Qatar delivery address and GPS capture (with customer permission)
- A payment provider licensed for your business
- Email/SMS/WhatsApp order notifications

Do not put database credentials, admin secrets, or payment secrets in `NEXT_PUBLIC_*` variables.
