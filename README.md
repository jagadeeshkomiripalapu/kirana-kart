# 🛒 Kirana Kart

**Kirana Kart** is a feature-rich, hyper-local grocery delivery web application built for the Kaikaluru region. It connects customers with local kirana (grocery) shops, vegetable markets, and dairy hubs — offering a seamless end-to-end shopping and delivery experience with real-time geo-fenced delivery fee calculation, role-based portals, and full admin/partner management.

---

## 🚀 Live Features

### 👤 Customer (User) Panel
- Browse three product categories: **Dairy Products**, **Groceries**, and **Vegetables**
- View local shops and markets per category
- View individual product details with **brand variants**, **unit selection** (gm/kg/ml/lit), and **quantity control**
- Real-time price matrix — per brand per unit pricing
- **Shopping Cart ("Craft")** with item management
- Geo-fenced delivery checkout:
  - Auto-fetches live GPS coordinates
  - Validates if delivery is inside the Kaikaluru service boundary (polygon)
  - Applies **distance-based extra fee** (₹5/km) if outside boundary
  - Base delivery fee tiered by order value (₹0 – ₹20)
- Order placement with address, city, pincode, and phone
- **Order tracking page** with live status and assigned delivery partner details
- **Profile page** with account info and logout
- Authentication: register/login via **InsForge** (email verification flow supported)

### 🛡️ Admin Portal
- Separate login (hardcoded admin credentials in `constants.tsx`)
- **Home tab**: Live preview of customer-facing homepage
- **Customization tab**:
  - Add/edit/delete **Shops** (name, category, image URL, pickup address)
  - Add/edit/delete **Products** with full **brand variants**, **brand-specific images**, and a **pricing matrix** (all units × all brands)
  - Toggle unit availability per product with checkbox UI
- **Orders tab**:
  - Full order table with S.No, Order ID, Customer info, Pickup Points, Item details, Delivery location, Bill breakdown, Status, and Partner assignment
  - **Assign/Reassign delivery partners** inline via dropdown
  - One-click **Google Maps navigation** to delivery address or GPS coordinates
  - **CSV download** of all orders with pickup points included
- **Partners tab**:
  - Onboard new delivery partners (name, phone, email, password)
  - View all partners with completed delivery counts
  - **Export partners report** as CSV
  - Remove partners

### 🚚 Partner (Delivery) Portal
- Separate login with partner email/password (set by admin)
- **Active Tasks tab**: View assigned orders with:
  - Customer phone (click-to-call)
  - Pickup locations with direct **Google Maps navigation** links per shop
  - Delivery destination with GPS-aware navigation link
  - Items list summary
  - **Swipe-style status slider**: `Assigned → Picked Up → Reached Destination → Delivered`
- **History tab**: View all delivered orders with downloadable CSV report

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Routing | React Router DOM v7 (HashRouter) |
| Styling | Tailwind CSS (CDN via `index.html`) |
| Icons | Lucide React |
| Fonts | Google Fonts — Inter |
| Auth (Users) | InsForge SDK (`@insforge/sdk`) |
| State Management | React Context API + localStorage persistence |
| Backend Framework | Express.js (Node.js) |
| Database | MongoDB (via Mongoose) |
| Auth Strategy | JWT (JSON Web Tokens) |
| Security | Helmet, xss-clean, hpp, CORS |
| Logging | Morgan |
| Env Config | dotenv |
| Firebase (Optional) | Firebase Admin SDK for order sync (backend utils) |

---

## 📁 Project Structure

```
kirana-kart/
│
├── index.html                  # App entry HTML — loads Tailwind CDN, Inter font, ESM import map
├── index.tsx                   # React DOM root mount
├── App.tsx                     # Main app: HashRouter, route definitions, Header, Footer, PrivateRoute
├── AppContext.tsx              # Global React context: state, localStorage sync, all business logic
├── types.ts                    # TypeScript interfaces & enums (Product, Shop, Order, User, Partner, etc.)
├── constants.tsx               # Seed data (shops, products, partners) + admin credentials + unit list
├── insforgeAuth.ts             # InsForge SDK auth functions: registerUserBackend, loginUserBackend
├── insforgeClient.ts           # InsForge SDK client initialization (uses env vars)
├── vite.config.ts              # Vite config: port 3000, host 0.0.0.0, Gemini API key injection
├── package.json                # Frontend dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration
├── .env.local                  # Frontend environment variables (InsForge keys) — NOT committed
├── .gitignore                  # Files excluded from git
├── metadata.json               # Project metadata
│
├── pages/                      # All page-level React components
│   ├── HomePage.tsx            # Landing: 3 category cards (Dairy, Grocery, Vegetables) → links
│   ├── CategoryPage.tsx        # Category view: dairy shows products; grocery/vegetables show shops
│   ├── ShopItemsPage.tsx       # Products grid for a specific shop with starting price
│   ├── ProductDetailsPage.tsx  # Product detail: brand selector, unit selector, qty, add to cart
│   ├── CraftPage.tsx           # Cart/Checkout: item list + geo-fenced delivery fee + order form
│   ├── OrdersPage.tsx          # User's order history with status and assigned partner info
│   ├── ProfilePage.tsx         # User profile: email, phone, total orders, logout
│   ├── LoginPage.tsx           # Auth page: User/Admin/Partner login + User signup via InsForge
│   ├── AdminDashboard.tsx      # Admin panel: shops, products, orders, partner management
│   ├── PartnerDashboard.tsx    # Partner panel: active deliveries, status updates, history
│   └── .env.local              # (copy of root .env.local, placed here by dev tooling)
│
├── backend/                    # Express.js REST API backend
│   ├── server.js               # Entry: express app, CORS, security middleware, route mounts
│   ├── package.json            # Backend dependencies
│   ├── .env.example            # Environment variable template for backend
│   │
│   ├── config/
│   │   └── db.js               # MongoDB connection via Mongoose (connectDB function)
│   │
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js             # User model (name, email, phone, password hash, role, city, pincode)
│   │   ├── Product.js          # Product model (name, category, shopId, brands, units, unitPrices)
│   │   ├── Shop.js             # Shop model (name, category, image, address)
│   │   └── Order.js            # Order model (userId, items, address, status, assignedPartnerId, etc.)
│   │
│   ├── controllers/            # Route handler logic
│   │   ├── authController.js   # Register, login, get profile (via JWT)
│   │   ├── productController.js# CRUD for products
│   │   ├── shopController.js   # CRUD for shops
│   │   ├── orderController.js  # Place order, get orders, update status
│   │   └── adminController.js  # Admin-only: manage all orders, assign partners, stats
│   │
│   ├── routes/                 # Express route definitions
│   │   ├── authRoutes.js       # POST /api/auth/register, POST /api/auth/login, GET /api/auth/me
│   │   ├── productRoutes.js    # GET/POST/PUT/DELETE /api/products
│   │   ├── shopRoutes.js       # GET/POST/PUT/DELETE /api/shops
│   │   ├── orderRoutes.js      # GET/POST /api/orders, PUT /api/orders/:id/status
│   │   └── adminRoutes.js      # Admin-protected routes for order management and partner assignment
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT verification middleware (protect routes)
│   │   └── errorMiddleware.js  # Global 404 (notFound) and error handler middleware
│   │
│   └── utils/
│       ├── generateToken.js    # JWT token generator utility
│       └── firebase.js         # Firebase Admin SDK initialization (for optional order sync)
│
└── dist/                       # Production build output (generated by `npm run build`)
    ├── index.html              # Compiled HTML entry
    └── assets/                 # Bundled JS/CSS/image assets
```

---

## ⚙️ Environment Variables

### Frontend — `.env.local` (in project root)

```env
VITE_INSFORGE_BASE_URL=https://your-project.region.insforge.app
VITE_INSFORGE_ANON_KEY=your_anon_key_here
GEMINI_API_KEY=your_gemini_api_key_here   # optional, injected into vite.config.ts
```

### Backend — `backend/.env` (copy from `backend/.env.example`)

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=kirana_kart

# JWT
JWT_SECRET=supersecretjwtkey_change_me
JWT_EXPIRES_IN=7d

# Frontend URL for CORS
CLIENT_URL=http://localhost:5173

# Firebase (optional - for order sync)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_DATABASE_URL=
```

---

## 🏃 Run Commands

### Prerequisites
- **Node.js** v18+ and **npm** installed
- **MongoDB** running locally (or a cloud URI in `MONGO_URI`)
- Clone the project and enter the directory

---

### 🖥️ Frontend (Vite + React)

```bash
# 1. Install dependencies
npm install

# 2. Create/update the environment file
# Copy .env.local and fill in your InsForge credentials

# 3. Start development server (runs on http://localhost:3000)
npm run dev

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

The Vite dev server is configured to:
- Run on **port 3000** and be accessible on all network interfaces (`0.0.0.0`) — useful for mobile testing on the same LAN
- Hot Module Replacement (HMR) enabled in development

---

### 🗄️ Backend (Express.js)

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install backend dependencies
npm install

# 3. Create environment file from template
copy .env.example .env
# Then edit backend/.env to fill in MONGO_URI, JWT_SECRET, etc.

# 4. Start backend server (runs on http://localhost:5000)
npm start

# 5. (If nodemon is installed) Start with auto-reload
npm run dev
```

Backend API health check: `GET http://localhost:5000/health`

---

## 🔐 Default Login Credentials (Development)

> ⚠️ **These are hardcoded seed credentials for local development only.** Change before deploying.

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `jagadeeshkomiripalepus@gmail.com` | `jaga44555` |
| **Partner 1** | `ravi@kiranakart.com` | `p1` |
| **Partner 2** | `suresh@kiranakart.com` | `p2` |
| **User** | Register via Sign Up | — |

---

## 🗺️ App Routes

| Route | Component | Access |
|-------|-----------|--------|
| `/` | `HomePage` | Public |
| `/category/:type` | `CategoryPage` | Public |
| `/shop/:shopId` | `ShopItemsPage` | Public |
| `/product/:productId` | `ProductDetailsPage` | Public |
| `/login` | `LoginPage` | Public |
| `/craft` | `CraftPage` | User (logged in) |
| `/orders` | `OrdersPage` | User (logged in) |
| `/profile` | `ProfilePage` | User (logged in) |
| `/admin` | `AdminDashboard` | Admin only |
| `/partner` | `PartnerDashboard` | Partner only |

---

## 🌐 Backend REST API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/register` | Register a new user | — |
| `POST` | `/api/auth/login` | Login (returns JWT) | — |
| `GET` | `/api/auth/me` | Get logged-in user profile | JWT |
| `GET` | `/api/products` | List all products | — |
| `POST` | `/api/products` | Create a product | Admin JWT |
| `PUT` | `/api/products/:id` | Update a product | Admin JWT |
| `DELETE` | `/api/products/:id` | Delete a product | Admin JWT |
| `GET` | `/api/shops` | List all shops | — |
| `POST` | `/api/shops` | Create a shop | Admin JWT |
| `PUT` | `/api/shops/:id` | Update a shop | Admin JWT |
| `DELETE` | `/api/shops/:id` | Delete a shop | Admin JWT |
| `GET` | `/api/orders` | Get user's orders | JWT |
| `POST` | `/api/orders` | Place a new order | JWT |
| `PUT` | `/api/orders/:id/status` | Update order status | Partner/Admin JWT |
| `GET` | `/api/admin/orders` | Get all orders (admin) | Admin JWT |
| `PUT` | `/api/admin/orders/:id/assign` | Assign partner to order | Admin JWT |
| `GET` | `/health` | Server health check | — |

---

## 📦 Key Dependencies

### Frontend (`package.json`)
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.2.4 | UI library |
| `react-dom` | ^19.2.4 | DOM rendering |
| `react-router-dom` | ^7.13.0 | Client-side routing (HashRouter) |
| `@insforge/sdk` | ^1.1.5 | User authentication (signup/login/profile) |
| `lucide-react` | ^0.563.0 | SVG icon components |
| `vite` | ^6.2.0 | Build tool & dev server |
| `@vitejs/plugin-react` | ^5.0.0 | React fast refresh plugin |
| `typescript` | ~5.8.2 | Type safety |

### Backend (`backend/package.json`)
| Package | Purpose |
|---------|---------|
| `express` | Web server framework |
| `mongoose` | MongoDB ODM |
| `jsonwebtoken` | JWT auth tokens |
| `bcryptjs` | Password hashing |
| `dotenv` | Environment variable loading |
| `cors` | Cross-origin request handling |
| `helmet` | HTTP security headers |
| `xss-clean` | XSS attack prevention |
| `hpp` | HTTP parameter pollution protection |
| `morgan` | HTTP request logger |
| `firebase-admin` | Optional Firebase integration |

---

## 🔑 Core Concepts

### State Management (`AppContext.tsx`)
All app state is managed via a single React Context (`AppContext`) with **localStorage persistence** using keys prefixed with `kk_`:
- `kk_products_v3` — product catalog
- `kk_shops_v3` — shop directory
- `kk_orders_v3` — all placed orders
- `kk_users_v3` — registered users
- `kk_partners_v3` — delivery partners
- `kk_currentUser` — active session
- `kk_cart` — current cart

Context exposes: `addToCart`, `removeFromCart`, `placeOrder`, `login`, `logout`, `updateProducts`, `updateShops`, `addPartner`, `removePartner`, `assignOrder`, `updateOrderStatus`, `showNotification`.

### Geo-Fenced Delivery Fee (`CraftPage.tsx`)
- A precise **polygon boundary** of the Kaikaluru town is hardcoded
- Uses a **ray-casting algorithm** (`isPointInPolygon`) to test if a customer's GPS location is inside the service area
- If **inside**: only a base fee applies (₹5 for orders < ₹100, ₹10 for < ₹400, ₹20 for < ₹1500, ₹0 for ≥ ₹1500)
- If **outside**: an extra fee of ₹5 per km (from town center) is added using the Haversine formula

### Product Pricing Model (`types.ts`)
Products use a 2D pricing matrix:
```ts
unitPrices: Record<brandId, Record<unit, price>>
// e.g. unitPrices["jersey"]["1 lit"] = 68
```
This allows different brands to have different prices for different units independently.

### Role-Based Access
Three user roles defined in `UserRole` enum:
- `USER` — standard customer, can shop and track orders
- `ADMIN` — full store management, order assignment, CSV exports
- `PARTNER` — delivery personnel, see assigned tasks and update delivery status

---

## 📸 App Screens Summary

| Screen | Path | Description |
|--------|------|-------------|
| Home | `/` | 3 category cards with images |
| Category | `/category/:type` | Shop list or product list depending on category |
| Shop Items | `/shop/:shopId` | Grid of products in a specific shop |
| Product Detail | `/product/:productId` | Brand + unit + qty selector with live price |
| Craft (Cart) | `/craft` | Checkout with geo-fenced delivery fee |
| Orders | `/orders` | Order history with tracking status |
| Profile | `/profile` | User info and logout |
| Login | `/login` | Unified login for User / Admin / Partner |
| Admin Panel | `/admin` | Full store operations hub |
| Partner Panel | `/partner` | Delivery task management & history |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is private and proprietary. All rights reserved.

---

*Built with ❤️ for local Kirana shops by Jagadeesh Komiripalepus*
