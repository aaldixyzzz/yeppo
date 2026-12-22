# YEPPO Beauty Store

React + Vite starter for a mobile-first cosmetics storefront with Soft Luxury styling, glassmorphism and GSAP scroll/entrance animations.

## Run locally
1. Install Node.js 18+ on a computer or use a browser IDE such as StackBlitz.
2. Open this folder as a Vite project.
3. Run `npm install`
4. Run `npm run dev`

## Included
- Responsive storefront and product catalog
- Category filters and product search
- Wishlist toggle
- Shopping cart with quantity controls
- Checkout form with selectable payment method (demo only)
- Basic admin dashboard UI (demo data)
- GSAP entrance and scroll reveal animations

## Important before production
- Product images currently use remote Unsplash URLs. Replace them with licensed product photos.
- Checkout is a front-end demo. It does NOT collect or verify real payments.
- Connect a backend/database (e.g. Supabase) for products, inventory, customer accounts and orders.
- Integrate a payment gateway (e.g. Midtrans/Xendit) using a secure server-side flow. Never expose secret keys in frontend code.
- Add shipping calculation, order notifications, privacy policy, terms and return policy.
- Verify product legality, BPOM details and expiry/batch information before listing cosmetics.
