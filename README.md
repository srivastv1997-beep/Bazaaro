# Bazaaro — Small Business E-Commerce Platform

> A production-ready, full-stack e-commerce platform that empowers India's independent makers, artisans, and small businesses to sell online with dignity.

---

## 🧭 Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started (Local Setup)](#getting-started)
5. [Environment Variables](#environment-variables)
6. [API Reference](#api-reference)
7. [Deployment Guide (Vercel + Railway)](#deployment)
8. [What You Learned](#what-you-learned)
9. [Roadmap](#roadmap)

---

## ✨ Features

### Frontend
- **Home Page** — Hero section, category grid, featured products, impact stats, maker highlights, testimonials
- **Product Listing** — Real-time search, category chips, price slider, rating filter, sort (featured / newest / price / rating / popular), pagination
- **Product Detail** — Image gallery with zoom, tabbed description/specs/reviews, quantity control, add-to-cart with loading state
- **Cart Page** — Live quantity editing, free-shipping progress bar, coupon code, order summary, seller attribution
- **Business Showcase** — Maker profiles, stories, stats, category filter, sell-with-us CTA
- **Dark Mode** — System-preference aware, persisted to localStorage
- **Wishlist** — Toggle with count badge, persisted to localStorage
- **Responsive** — Mobile-first design, works on all screen sizes
- **Animations** — Framer Motion page transitions, scroll-triggered reveals, micro-interactions
- **Loading Skeletons** — Shimmer placeholders during data fetch

### Backend (Phase 2)
- RESTful API with Express + MVC architecture
- MongoDB with Mongoose (models: User, Product, Cart)
- JWT authentication with bcrypt password hashing
- Role-based access control (user / seller / admin)
- Product CRUD with full-text search via MongoDB text indexes
- Rate limiting, CORS, helmet security headers
- Database seed script with sample data

---

## 🛠 Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | React 19, React Router v7, Tailwind CSS v3 |
| Animations | Framer Motion |
| Icons      | Lucide React |
| HTTP Client| Axios |
| Notifications | react-hot-toast |
| Backend    | Node.js, Express.js |
| Database   | MongoDB Atlas + Mongoose |
| Auth       | JSON Web Tokens (JWT) + bcryptjs |
| Security   | helmet, cors, express-rate-limit |
| Deployment | Vercel (frontend), Railway (backend) |

---

## 📁 Project Structure

```
bazaaro/
├── smallbiz-store/              ← React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/          ← Navbar, Footer
│   │   │   └── ui/              ← ProductCard, Skeleton, Badge, Pagination…
│   │   ├── context/
│   │   │   └── AppContext.jsx   ← Global state (cart, wishlist, darkMode)
│   │   ├── data/
│   │   │   └── products.js      ← Dummy data (replaced by API in Phase 2)
│   │   ├── hooks/
│   │   │   └── useProducts.js   ← Filter/sort/paginate logic
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductListingPage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   └── BusinessShowcasePage.jsx
│   │   ├── services/
│   │   │   └── api.js           ← All Axios calls centralised here
│   │   ├── App.js               ← Routes + page transitions
│   │   └── index.css            ← Tailwind + custom utilities
│   ├── .env.example
│   ├── tailwind.config.js
│   └── vercel.json
│
└── bazaaro-backend/             ← Express backend
    ├── scripts/
    │   └── seed.js              ← Populates MongoDB with sample data
    ├── src/
    │   ├── config/
    │   │   └── db.js            ← MongoDB connection
    │   ├── controllers/         ← Business logic (MVC Controller layer)
    │   │   ├── auth.controller.js
    │   │   ├── product.controller.js
    │   │   └── cart.controller.js
    │   ├── middleware/
    │   │   └── auth.middleware.js  ← JWT protect + authorize + optionalAuth
    │   ├── models/              ← Mongoose schemas (MVC Model layer)
    │   │   ├── User.model.js
    │   │   ├── Product.model.js
    │   │   └── Cart.model.js
    │   ├── routes/              ← Express routers (MVC View/Router layer)
    │   │   ├── auth.routes.js
    │   │   ├── product.routes.js
    │   │   ├── cart.routes.js
    │   │   ├── user.routes.js
    │   │   └── wishlist.routes.js
    │   ├── app.js               ← Express app, middleware, error handling
    │   └── server.js            ← Entry point, starts HTTP server
    ├── .env.example
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account (free tier works)
- Git

### 1. Clone and install

```bash
git clone https://github.com/yourusername/bazaaro.git
cd bazaaro

# Install frontend dependencies
cd smallbiz-store
npm install

# Install backend dependencies
cd ../bazaaro-backend
npm install
```

### 2. Configure environment variables

**Frontend:**
```bash
cd smallbiz-store
cp .env.example .env.local
# Edit .env.local — no changes needed for Phase 1 (dummy data)
```

**Backend:**
```bash
cd bazaaro-backend
cp .env.example .env
# Edit .env and fill in:
#   MONGODB_URI  → your MongoDB Atlas connection string
#   JWT_SECRET   → any long random string
```

### 3. Seed the database

```bash
cd bazaaro-backend
npm run seed
# Creates 3 users and sample products in your MongoDB
```

### 4. Run both servers

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd bazaaro-backend
npm run dev

# Terminal 2 — Frontend (http://localhost:3000)
cd smallbiz-store
npm start
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔐 Environment Variables

### Frontend (`smallbiz-store/.env.local`)

| Variable | Example | Purpose |
|----------|---------|---------|
| `REACT_APP_API_URL` | `http://localhost:5000/api` | Backend base URL |
| `REACT_APP_SITE_NAME` | `Bazaaro` | Site name for meta tags |

### Backend (`bazaaro-backend/.env`)

| Variable | Example | Purpose |
|----------|---------|---------|
| `MONGODB_URI` | `mongodb+srv://...` | MongoDB Atlas connection |
| `JWT_SECRET` | `your-secret-here` | Signs/verifies JWT tokens |
| `JWT_EXPIRES_IN` | `7d` | Token lifetime |
| `PORT` | `5000` | HTTP server port |
| `CLIENT_URL` | `http://localhost:3000` | CORS whitelist |

---

## 📡 API Reference

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | ❌ | Create account |
| POST | `/api/auth/login` | ❌ | Login, receive JWT |
| GET | `/api/auth/me` | ✅ | Get current user |
| POST | `/api/auth/logout` | ✅ | Logout |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | Optional | List with filters |
| GET | `/api/products/:id` | Optional | Single product |
| POST | `/api/products` | Seller/Admin | Create product |
| PUT | `/api/products/:id` | Seller/Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Soft-delete |
| POST | `/api/products/:id/reviews` | User | Add review |

**Query params for GET /api/products:**
```
?category=handmade
&search=ceramic
&sort=price-asc        (featured|newest|price-asc|price-desc|rating|popular)
&minPrice=500
&maxPrice=5000
&minRating=4
&featured=true
&page=1
&limit=12
```

### Cart
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/cart` | ✅ | Get user's cart |
| POST | `/api/cart/add` | ✅ | Add item |
| PATCH | `/api/cart/:itemId` | ✅ | Update quantity |
| DELETE | `/api/cart/:itemId` | ✅ | Remove item |
| DELETE | `/api/cart` | ✅ | Clear cart |

### Wishlist
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/wishlist` | ✅ | Get wishlist |
| POST | `/api/wishlist/:productId` | ✅ | Toggle (add/remove) |

---

## 🌐 Deployment Guide

### Step 1 — Deploy Backend to Railway

1. Create a free account at [railway.app](https://railway.app)
2. Click **New Project → Deploy from GitHub**
3. Select your `bazaaro-backend` folder (or repo)
4. Add environment variables in the Railway dashboard:
   - `MONGODB_URI` → your Atlas URI
   - `JWT_SECRET` → strong random string
   - `CLIENT_URL` → your Vercel URL (set this after step 2)
   - `NODE_ENV` → `production`
5. Railway auto-detects Node.js and runs `npm start`
6. Copy your Railway URL: `https://bazaaro-backend.up.railway.app`

### Step 2 — Deploy Frontend to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project → Import from GitHub**
3. Select the `smallbiz-store` folder
4. In **Environment Variables**, add:
   - `REACT_APP_API_URL` → `https://bazaaro-backend.up.railway.app/api`
5. Click **Deploy**
6. Vercel builds and deploys automatically

### Step 3 — Connect everything

1. Copy your Vercel URL: `https://bazaaro.vercel.app`
2. Go back to Railway → update `CLIENT_URL` to your Vercel URL
3. Redeploy the backend (or it'll pick it up automatically)

### Step 4 — Verify

```bash
# Test your live API:
curl https://bazaaro-backend.up.railway.app/api/health
# Should return: {"status":"ok","environment":"production",...}

curl https://bazaaro-backend.up.railway.app/api/products?limit=3
# Should return product data from your MongoDB
```

---

## 🧠 What You Learned (Concepts Explained)

### Why Node.js + Express over Spring Boot?
Express is **dramatically simpler** for a JavaScript developer. Since your frontend is already React (JavaScript), using Node.js means one language for the entire stack. Spring Boot is powerful but requires Java knowledge and significantly more boilerplate for the same functionality.

### Why MongoDB over MySQL?
MongoDB's **flexible schema** is ideal for products which have wildly different attributes (a honey has "origin" and "shelf life", a clothing item has "size" and "fit"). In SQL, you'd need complex joins or JSON columns. In MongoDB, it's just a Map field. MongoDB Atlas also has a generous free tier perfect for projects.

### What is JWT?
A **JSON Web Token** is a signed string that proves who you are without the server needing to look up a session in a database. Think of it like a tamper-proof ID badge: it contains your user ID, is signed with a secret key, and expires after 7 days.

### What is bcrypt?
Passwords are **never stored as plain text**. bcrypt runs your password through a one-way hash function 2^12 (4096) times. Even if someone steals your database, they can't reverse the hashes to find the original passwords.

### What is the MVC pattern?
- **Model** → `User.model.js` — defines data structure and database logic
- **Controller** → `auth.controller.js` — handles request logic, calls the model
- **Router** (View in REST APIs) → `auth.routes.js` — maps URLs to controllers

This separation means each file has one job, making code easy to test and maintain.

### Why a custom Axios instance (`services/api.js`)?
Instead of repeating `axios.get('http://localhost:5000/api/...', { headers: { Authorization: ... } })` in every component, we create one configured instance. All API calls go through `api.js`. When your backend URL changes, you update it in one place.

---

## 🗺 Roadmap

- [ ] **Phase 2**: Connect React to real backend API (replace dummy data in `data/products.js`)
- [ ] **Auth UI**: Login/Signup modal or page
- [ ] **Order system**: Checkout flow, order history
- [ ] **Image uploads**: Cloudinary integration for product images
- [ ] **Email notifications**: Order confirmation, welcome emails
- [ ] **Admin dashboard**: Product management, order management
- [ ] **Payment gateway**: Razorpay integration
- [ ] **Seller dashboard**: Analytics, inventory management
- [ ] **PWA**: Offline support, push notifications
- [ ] **Testing**: Jest unit tests, Cypress e2e tests

---

## 🏆 Resume Points

This project demonstrates:

- **Full-stack JavaScript** (React + Node.js)
- **REST API design** with proper HTTP methods and status codes
- **Database modeling** with real-world relationships (User → Cart → Products)
- **Security best practices** (JWT, bcrypt, helmet, rate limiting, CORS)
- **React patterns**: Context API, custom hooks, code splitting
- **Modern CSS**: Tailwind utility-first, dark mode, responsive design
- **Animation**: Framer Motion scroll-triggered reveals, page transitions
- **Deployment**: CI/CD with Vercel, cloud backend with Railway
- **Code quality**: MVC architecture, separation of concerns, DRY principles

---

## 📄 License

MIT © 2025 Bazaaro. Free to use for learning and portfolio projects.
