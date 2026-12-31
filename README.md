#  FreshLeaf – Online Grocery Marketplace

FreshLeaf is a full-stack grocery marketplace where customers can explore products, shop online, and place orders conveniently. It includes dedicated dashboards for Customers, Store Managers, and Admins to manage shopping, products, orders, and transactions.

###  Live Demo & Repositories
- **Live Client:** https://freshleaf-client.vercel.app
- **Live Server:** https://freshleaf-server.vercel.app
- **Client Repository:** https://github.com/maria-dev4/freshleaf-client
- **Server Repository:** https://github.com/maria-dev4/freshleaf-server

### ✨ Key Features
- Authentication with Better Auth.
- Role-based dashboards for Customers, Store Managers, and Admins.
- Dynamic hero carousel, category navigation, and featured products.
- Product search, filters, sorting, and pagination.
- Shopping cart, wishlist, and product details.
- Checkout with Cash on Delivery and Stripe payment.
- Order tracking, cancellation, and management.
- Dashboard analytics with interactive charts.
- AI Grocery Assistant powered by Google Gemini.
- Email/password and Google authentication.
- Responsive UI with smooth animations and loading states.

### 🛠️ Tech Stack
**Frontend:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Axios, Recharts, better-auth.

**Backend:** Node.js, Express.js, MongoDB.

**Integrations:** Stripe, Google OAuth, Google Gemini.

**Deployment:** Vercel.

### 🚀 Run Locally

```bash
git clone https://github.com/maria-dev4/freshleaf-client.git
cd freshleaf-client
npm install
```

Create a `.env.local` file:

```env
API_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` to view the application.

---

**Developed by Maria** | Junior Full-Stack Developer