# FreshLeaf (Client)

FreshLeaf is an online grocery marketplace and delivery platform. Customers browse stores and products, add items to a cart, pay by Cash on Delivery or card (Stripe) and track orders. Store managers manage their own products and orders, and admins monitor the whole platform.

**Live site:** LIVE_URL
**Server repository:** SERVER_REPO

## Key features

- Role based access: Customer, Store Manager and Admin dashboards connected to real data
- Hero with synced category sidebar, featured products, special offers and animated sections
- Shop page with search, category, price, stock, offer and store filters, sorting and pagination
- Product details with login guard and redirect back after login
- Cart with quantity controls, flying add to cart animation and wishlist
- Checkout with delivery address, Cash on Delivery and Stripe payment, success, fail and cancel pages
- My Orders with order cancellation, manager order status updates, admin transactions with filters
- Dashboard analytics and charts powered by MongoDB aggregation
- AI Grocery Assistant powered by Google Gemini
- Email and password login, Google login, forgot and reset password
- Skeleton loaders, empty states, custom 404 and error pages, fully responsive design

## npm packages used

next, react, react-dom, tailwindcss, @tailwindcss/postcss, framer-motion, axios, react-hot-toast, react-icons, recharts, @react-oauth/google, typescript, eslint

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run dev` and open http://localhost:3000

## Environment variables

- `API_URL`: address of the FreshLeaf server
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: Google OAuth web client id