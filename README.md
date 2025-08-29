# APB - CodeSandbox Import Project
This is a ready-to-import React (Vite) project scaffold for **APB** — a premium/minimal clothing & lifestyle e-commerce site.

## How to run
1. Upload this project to CodeSandbox (Import ZIP).
2. In CodeSandbox, run `npm install` (it may auto-install).
3. Start the dev server (`npm run dev`).

## Notes
- Product images are placeholder images (picsum). Replace image URLs in `src/data/products.json` with real image URLs from Shopee/TikTok/Instagram if you want live product photos.
- Admin credentials (hardcoded for demo):
  - Username: `ANDRI_AAN`
  - Password: `Anakmamah12`  (SuperAdmin)
- Admin dashboard allows CRUD on products saved to `localStorage`.
- Theme switching available in Admin Dashboard (persisted to localStorage).
- Checkout page simulates Indonesian payment options and shipping.
- The project is intentionally frontend-only so it can be imported to CodeSandbox without backend. You can connect a backend or APIs later.

## Files added
- src/: React app source
- public/: index.html
- package.json, vite config

Enjoy — replace images and tweak styles inside `/src/styles.css`.
