# Implementation Plan: Backend + Frontend Changes

## Overview
1. Refactor admin product editor from 5 tabs → 3-step wizard
2. Build a microservice-backend (`server/`) with Supabase
3. Wire all admin + public frontend pages to fetch from the backend API

---

## Part 1: Frontend — Product Editor (3-Step Wizard)

**File:** `src/pages/admin/AdminProductEditor.tsx`

Replace the 5-tab `<Tabs>` component with a 3-step wizard (stepper UI). Each step is a "page" of the form.

### Step 1: Product Details (was "Basics")
- Product name, SKU, Brand, Category, Description
- Price, Discount %, Sale price
- Product tags
- _No changes to fields — just re-labeled as Step 1_

### Step 2: Media & Variants (was "Media" + "Variants")
- Top section: Drag-and-drop upload, gallery grid, video button (from Media tab)
- Bottom section: Colours swatches, Sizes chips, variant combinations count (from Variants tab)
- Combines both tabs into one scrollable step

### Step 3: Inventory, Shipping & Publishing (was "Inventory" + "SEO")
- Top section: Track inventory toggle, units in stock, weight, warehouse, shipping class, backorders (from Inventory tab)
- Bottom section: SEO title, meta description, status, featured toggle, schedule publishing (from SEO tab)

### UX Details
- Stepper bar at top showing: `1 Product Details → 2 Media & Variants → 3 Inventory & Publishing`
- Next/Back buttons at bottom of each step
- "Publish" button only on Step 3
- Sidebar preview stays visible on all steps
- Cancel/Save Draft actions remain in the header

---

## Part 2: Backend — `server/` Directory (Microservice Architecture)

### Architecture
```
server/
├── package.json
├── tsconfig.json
├── .env.example
├── src/
│   ├── index.ts                    # Entry: creates Express app, mounts gateway
│   ├── gateway/
│   │   └── index.ts                # API Gateway: mounts all routers, CORS, rate-limit
│   ├── config/
│   │   └── database.ts             # Supabase client singleton
│   ├── middleware/
│   │   ├── errorHandler.ts         # Global error handler (isolates failures)
│   │   └── asyncHandler.ts         # Async route wrapper
│   ├── services/
│   │   ├── products/
│   │   │   └── routes.ts           # CRUD for products + variants
│   │   ├── categories/
│   │   │   └── routes.ts           # CRUD for categories
│   │   ├── orders/
│   │   │   └── routes.ts           # CRUD for orders
│   │   ├── customers/
│   │   │   └── routes.ts           # Read customers
│   │   ├── reviews/
│   │   │   └── routes.ts           # CRUD for reviews (moderation)
│   │   ├── discounts/
│   │   │   └── routes.ts           # CRUD for discounts
│   │   ├── inventory/
│   │   │   └── routes.ts           # Stock levels, warehouses, history
│   │   ├── media/
│   │   │   └── routes.ts           # Media library
│   │   ├── content/
│   │   │   └── routes.ts           # Banners, pages, blogs, announcements
│   │   └── analytics/
│   │       └── routes.ts           # Dashboard stats, charts data
│   └── utils/
│       └── logger.ts               # Simple console logger
```

### Database: Supabase Schema

**Tables:**

```sql
-- Categories
categories (id uuid PK, name text, slug text unique, blurb text, icon text, accent text, image text, featured boolean, visible boolean, parent_id uuid refs categories, sort_order int, created_at timestamptz)

-- Products
products (id uuid PK, name text, slug text unique, tagline text, description text, brand text, category_id uuid refs categories, sku text unique, price int, old_price int, rating numeric, review_count int, stock int, reserved int, incoming int, weight text, tags text[], featured boolean, status text, has_video boolean, sold int, created_at timestamptz, updated_at timestamptz)

-- Product Variants
product_variants (id uuid PK, product_id uuid refs products, type text, label text, value text, swatch text, stock int)

-- Orders
orders (id uuid PK, customer_id uuid refs customers, date date, total int, stage text, payment text, payment_status text, tracking text, eta text, address text, created_at timestamptz)

-- Order Items
order_items (id uuid PK, order_id uuid refs orders, product_id uuid refs products, name text, qty int, price int, image text)

-- Customers
customers (id uuid PK, name text, email text unique, phone text, initials text, orders_count int, spent int, loyalty int, joined date, city text, tier text, created_at timestamptz)

-- Reviews
reviews (id uuid PK, product_id uuid refs products, author text, avatar_initials text, rating int, title text, body text, date date, status text, pinned boolean, reply text, created_at timestamptz)

-- Discounts
discounts (id uuid PK, code text unique, type text, value text, used int, "limit" int, expires date, status text, scope text, created_at timestamptz)

-- Inventory History
inventory_history (id uuid PK, product_id uuid refs products, date date, change int, reason text, by_user text, created_at timestamptz)

-- Warehouses
warehouses (id uuid PK, name text, units int, capacity int, status text)

-- Media
media (id uuid PK, name text, type text, size text, folder text, status text, url text, created_at timestamptz)

-- Notifications
notifications (id uuid PK, title text, body text, time text, kind text, unread boolean, created_at timestamptz)

-- Banners
banners (id uuid PK, title text, placement text, status text, image text, clicks text, created_at timestamptz)

-- Store Settings
store_settings (id uuid PK key, data jsonb)
```

### API Endpoints

**Products (products service)**
- `GET    /api/products`         — List (supports ?status, ?search, ?category, ?page, ?limit)
- `GET    /api/products/:id`     — Get by ID
- `POST   /api/products`         — Create (with variants)
- `PUT    /api/products/:id`     — Update
- `DELETE /api/products/:id`     — Delete (hard delete)
- `POST   /api/products/:id/duplicate` — Duplicate

**Categories**
- `GET    /api/categories`
- `POST   /api/categories`
- `PUT    /api/categories/:id`
- `DELETE /api/categories/:id`

**Orders**
- `GET    /api/orders`           — List (?status, ?search)
- `GET    /api/orders/:id`
- `PUT    /api/orders/:id`       — Update stage, tracking
- `POST   /api/orders/:id/cancel`

**Customers**
- `GET    /api/customers`
- `GET    /api/customers/:id`

**Reviews**
- `GET    /api/reviews`          — List (?status, ?product)
- `PUT    /api/reviews/:id`      — Update status, reply, pin
- `DELETE /api/reviews/:id`

**Discounts**
- `GET    /api/discounts`
- `POST   /api/discounts`
- `PUT    /api/discounts/:id`
- `DELETE /api/discounts/:id`

**Inventory**
- `GET    /api/inventory`        — Stock levels per product
- `GET    /api/inventory/history`
- `PUT    /api/inventory/:productId` — Update stock
- `GET    /api/warehouses`

**Media**
- `GET    /api/media`
- `POST   /api/media`            — Upload (multer + Supabase Storage)
- `DELETE /api/media/:id`

**Content**
- `GET    /api/banners` / `POST` / `PUT` / `DELETE`
- `GET    /api/pages` / `POST` / `PUT` / `DELETE`
- `GET    /api/blogs` / `POST` / `PUT` / `DELETE`
- `GET/PUT /api/announcements`
- `GET/PUT /api/footer`

**Analytics**
- `GET    /api/analytics/dashboard` — KPIs
- `GET    /api/analytics/revenue`   — Monthly revenue
- `GET    /api/analytics/traffic`   — Weekly traffic
- `GET    /api/analytics/top-products`

**Public (no auth)**
- `GET    /api/public/products`      — Only active products
- `GET    /api/public/products/:slug` — By slug
- `GET    /api/public/categories`    — Only visible
- `GET    /api/public/featured`
- `GET    /api/public/deals`
- `GET    /api/public/new-arrivals`
- `GET    /api/public/reviews/:productId`

### Error Isolation
Each service router is wrapped in a try/catch via `asyncHandler`. If one service crashes, the gateway returns a 503 for that route but other routes keep working. No shared state between services.

---

## Part 3: Frontend — API Client + Data Hooks

### New Files

**`src/lib/api.ts`** — HTTP client wrapper
```ts
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function api<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
    ...opts,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}
```

**`src/lib/hooks.ts`** — Data-fetching hooks
```ts
// useProducts, useProduct, useCategories, useOrders, useCustomers,
// useReviews, useDiscounts, useInventory, useMedia, useAnalytics,
// useDashboard
```

Each hook calls `api()` on mount via `useEffect` + `useState`, returns `{ data, loading, error, refetch }`.

### Pages to Update (replace hardcoded imports with hooks)

| Page | Current Data Source | New Hook |
|------|-------------------|----------|
| `AdminDashboard` | `analytics.ts`, `commerce.ts` | `useDashboard()` |
| `AdminProducts` | `data/products.ts` | `useProducts({ status, search })` |
| `AdminProductEditor` | local state | POST/PUT to `/api/products` |
| `AdminCategories` | `data/categories.ts` | `useCategories()` |
| `AdminInventory` | `data/products.ts`, `analytics.ts` | `useInventory()` |
| `AdminOrders` | `data/commerce.ts` | `useOrders({ status, search })` |
| `AdminCustomers` | `data/commerce.ts` | `useCustomers()` |
| `AdminReviews` | `data/commerce.ts` | `useReviews({ status })` |
| `AdminDiscounts` | `data/commerce.ts` | `useDiscounts()` |
| `AdminMedia` | `data/analytics.ts` | `useMedia()` |
| `AdminContent` | local constants | `useBanners()`, `usePages()`, `useBlogs()` |
| `AdminNotifications` | `data/commerce.ts` | `useNotifications()` |
| `AdminReports` | `data/analytics.ts`, `commerce.ts` | `useReports()` |
| `Home` | `data/products.ts`, `categories.ts` | `useFeatured()`, `useDeals()`, `useNewArrivals()`, `useCategories()` |
| `Shop` | `data/products.ts` | `useProducts({ category, sort })` |
| `ProductDetails` | `data/products.ts` | `useProduct(slug)`, `useReviews(productId)` |
| `CategoriesPage` | `data/categories.ts` | `useCategories()` |
| `NewArrivalsPage` | `data/products.ts` | `useNewArrivals()` |
| `DealsPage` | `data/products.ts` | `useDeals()` |

---

## Execution Order

1. **Backend first** — Create `server/` with all files, install deps, run Supabase migrations
2. **API client** — Create `src/lib/api.ts` and `src/lib/hooks.ts`
3. **Product editor** — Refactor to 3-step wizard with API integration
4. **Admin pages** — Update each admin page to use hooks (one by one)
5. **Public pages** — Update Home, Shop, ProductDetails, etc. to use hooks
6. **Wire product creation** — Ensure admin products appear on public storefront
7. **Test** — Verify all pages load data from API
