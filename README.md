# HireLoop (RentalHub) - Equipment Rental Platform (Client)

## 🏗️ Project Overview & Purpose
**HireLoop** is a modern, high-performance web platform built to connect equipment owners and verified renters. It allows equipment owners to monetize idle construction machinery, cinema gear, agricultural tractors, and commercial vehicles, while enabling contractors and creative professionals to discover, filter, and reserve certified equipment with insured Stripe payment checkout.

## 🌐 Live Website & Links
- **Live Website:** https://hireloop-client-brown.vercel.app
- **Server API:** https://hireloop-server-xi-black.vercel.app
- **Client Repository:** https://github.com/ridwanoorrahmanrafi/hireloop-client
- **Server Repository:** https://github.com/ridwanoorrahmanrafi/hireloop-server

## 🔑 Administrative & Demo Credentials
- **Platform Admin:** `admin@rentalhub.com` | Password: `Admin123`
- **Equipment Owner:** `owner@rentalhub.com` | Password: `Owner123`
- **Verified Customer:** `customer@rentalhub.com` | Password: `Customer123`
*(Quick one-click assessment buttons are available on the `/login` page for examiner convenience.)*

---

## 🌟 Key Platform Features

### 1. Public Experience & Dynamic Navigation
- **Responsive Navigation Bar:** Brand identity, navigation links (Home, All Equipment, About Us, Contact Us, How It Works), Theme switcher, Search drawer, and Demo quick-switch buttons.
- **Hero Banner:** Framer Motion animation, high-resolution imagery, platform trust badges, and direct call-to-actions.
- **Featured Equipment:** Top 6 handpicked machinery items fetched directly using MongoDB `.limit(6)`, with automatic login redirects for unauthenticated users.
- **Browse by Category:** 6 dedicated sectors (Construction, Photography, Vehicles & Transportation, Agriculture, Electronics, Event Equipment).
- **Customer Reviews & Testimonials:** Real client reviews and 5-star ratings.
- **How It Works & CTA Banners:** Guided 4-step workflow from discovery to jobsite delivery.

### 2. All Equipment Catalog (Challenge 1)
- **3-Column Responsive Grid:** Equipment cards displaying image, title, category, rental rate, rental term (Daily/Weekly/Monthly), location, and real-time stock availability.
- **Server-Side Search:** Search by equipment title, brand, or geographic location.
- **Server-Side Multi-Filters:** Filter by category, rental type, in-stock availability, and interactive price cap slider.
- **Server-Side Sorting:** Price low-to-high, high-to-low, and recently added.
- **Pagination:** Smooth paginated navigation for large equipment catalogs.

### 3. Equipment Details & Stripe Checkout
- **Specification Overview:** High-resolution photography, physical condition, brand, model, stock levels, and owner credentials.
- **Add to Favorites:** Real-time bookmarking persisted in the database.
- **Booking Modal & Instant Calculator:** Automated rental day calculation based on calendar date pickers and quantity inputs.
- **Stripe Checkout Integration:** Redirects to secure Stripe session, automatically confirming bookings and recording transactions in the `payments` collection.

### 4. Role-Based Dashboards & Analytics (Challenge 2 & 3)
- **Customer Dashboard:**
  - *My Rentals:* Full tabular history of equipment reservations, durations, amounts, and Stripe payment status.
  - *Favorites:* Management table to inspect or remove bookmarked machinery.
  - *Profile:* Editable user coordinates, phone, address, and profile photo.
- **Equipment Owner Dashboard:**
  - *Owner Analytics:* Total listed equipment, active rentals, completed orders, total earnings, and monthly financial velocity charts.
  - *Add Equipment:* Comprehensive listing form with ImgBB image uploading, category dropdowns, condition selectors, and terms.
  - *My Equipment:* Inventory table with live update modal and delete actions.
  - *Customer Orders:* Tabular review of incoming rental orders placed on owner's machinery with booking status controls.
- **Admin Dashboard:**
  - *Global Platform Analytics:* System-wide oversight metrics (Total users, equipment, bookings, revenue) and interactive Recharts monthly booking statistics.
  - *All Users Directory:* Tabular user list with dynamic role changer (Customer, Owner, Admin) and account deletion.
  - *Equipment Approval Queue:* Table to approve, reject, or delete newly listed machinery.
  - *All Rentals Table:* Global monitoring of all customer-owner transactions.

### 5. UI/UX Excellence & Invariants
- **Dark / Light Theme Toggle:** Persisted via `localStorage` across page reloads.
- **Reliable Authentication State:** Zero unwanted redirects to login on reloading private routes.
- **Responsive Layout:** Optimized for mobile, tablet, and desktop viewports.
- **X Brand Icon:** Features modern X social logo adhering to rubric guidelines.

---

## 📦 NPM Packages Used
- `next` (v15+ App Router): Framework for server and client components.
- `react` & `react-dom`: Modern component lifecycle architecture.
- `tailwindcss`: Utility-first design system with customized warm industrial palette.
- `framer-motion`: Smooth declarative hero, category, and catalog animations.
- `recharts`: Data visualization library powering Admin and Owner analytics velocity charts.
- `firebase`: Official Firebase Authentication SDK for Google Social Sign-In.
- `lucide-react`: Modern vector icon library.
- `sweetalert2`: Beautiful alerts for registration, login, and status feedback.
- `react-hot-toast`: Lightweight toast notifications.
- `canvas-confetti`: Celebratory confetti animations on Stripe payment confirmation.

---

## ⚙️ Environment Variables
Create `.env.local` in `client/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

## 🚀 Running the Client
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
