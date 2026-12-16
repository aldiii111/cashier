# Cashier POS Application

Dokumentasi kerja dan handoff dimulai dari [riwayat dan indeks project](docs/HISTORY.md).

A web-based Point of Sale (POS) application that I am actively developing as a follow-up portfolio project, following my work on **Food Ordering**, **MyRecipe**, and **DevSocial**.

The main goal of this project is to build a cashier interface that is fast, responsive, and comfortable for daily operations across both tablet and desktop screens.

---

## Technical Challenges & Approach

Unlike standard web applications, a cashier POS interface has very specific interaction requirements:

1. **Single-Viewport Layout (Zero Window Scroll)**
   Cashiers need an interface that stays locked within a single screen (`100vh`). Scrolling must strictly occur inside dedicated containers (the product catalog and order cart), ensuring top headers and side panels remain permanently accessible.
2. **Composition with Minimal Prop-Drilling**
   Wrapper components like `CardList` and `HistoryList` act as pure layout containers that only handle overall structure and empty states. Data mapping and click handlers remain directly at the page level via `children`.
3. **Layout Precision & Custom Scrollbars**
   By pairing negative margins with internal right-padding on scroll containers, custom scrollbars stay neatly pinned against container edges without overlaying price labels or card borders.

---

## Current Features

### 1. Product Catalog (`/product`)
* **Product Grid:** Dish cards featuring image thumbnails, real-time stock badges (*Available* / *Sold out*), price tags, and quick-action *Add to Cart* buttons.
* **Category Filters:** Pill-style category buttons with subtle micro-borders matching the input theme, engineered without layout shifts when switching active states.
* **Modular SearchBar:** An isolated, reusable search input component supporting instant clearing (`X`) and accepting both native `onChange` events and direct string callbacks via `onValueChange`.

### 2. Transaction Panel (`CartSidebar`)
* Positioned on the right side of the cashier screen for monitoring ongoing orders.
* Customer details form (customer name, dining type *Dine in* / *Take away*, and table assignment).
* Independent scrollable cart list with quantity modifiers (`+` / `-`), order notes, and price totals.

### 3. Transaction History (`/history`)
* A minimal card-styled order history table.
* **Sticky Column Headers:** Column labels (*Invoice, Date & Time, Customer, Payment, Total*) remain pinned to the top while transaction rows scroll underneath.
* Clear visual status indicators (green dot for *Completed*, red dot for *Refunded*).
* Prepared with pagination footer controls at the bottom of the table.

---

## Tech Stack

* **Framework:** Next.js (App Router), React 19
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **UI Components:** Base UI / Shadcn UI
* **Icons:** Lucide Icons

---

## Next Steps (Roadmap)

- [ ] Global state management integration (Zustand) to bridge the *Add to Cart* catalog action directly with `CartSidebar`.
- [ ] Read-only order receipt panel on the right side of the `/history` page.
- [ ] Backend API and database integration.

---

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Run local development server
pnpm dev
```

Open [http://localhost:3000/product](http://localhost:3000/product) in your browser to view the application.
