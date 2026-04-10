# TechStore — Udacity Angular E-Commerce Project

A fully-featured single-page e-commerce application built with Angular 21. Browse products, view detailed product pages, manage a shopping cart, and complete a checkout flow — all without a page reload.

## Features

- **Product List** — Browse 6 products with images, prices, and quantity selection
- **Product Details** — Detailed view with photo, description, stock info, and add-to-cart
- **Shopping Cart** — View items, update quantities, remove items, see total cost
- **Checkout Form** — Validated form collecting personal info, shipping address, and payment
- **Order Confirmation** — Success page with order number after checkout

## Installation

Requires [Node.js](https://nodejs.org/) (v18+) and npm.

```bash
npm install
```

## Running the App

```bash
npx ng serve
```

(If you have Angular CLI installed globally, `ng serve` works too.)

Open `http://localhost:4200/` in your browser. The app hot-reloads on file changes.

## Building for Production

```bash
ng build
```

Output is placed in the `dist/` directory.

## Running Tests

```bash
ng test
```

## Project Structure

```
src/app/
  models/
    product.model.ts       # Product interface
    cart-item.model.ts     # CartItem interface
  services/
    product.service.ts     # Fetches products via HttpClient
    cart.service.ts        # Shared cart state (BehaviorSubject)
  components/
    product-list/          # Home page — product grid
    product-item/          # Individual product card (child of product-list)
    product-detail/        # Single product detail page
    cart/                  # Shopping cart page
    checkout/              # Checkout form
    confirmation/          # Order success page
public/
  data.json                # Product data served as a static asset
```

## Angular Concepts Demonstrated

- Standalone components (Angular 17+)
- `HttpClient` + `provideHttpClient()` for data fetching
- `@Input` / `@Output` + `EventEmitter` for parent-child communication
- `CartService` with `BehaviorSubject` for sharing state between siblings
- Template-driven forms with `ngModel` / `ngModelChange` and validation
- Angular Router with `<router-outlet>`, `routerLink`, `routerLinkActive`
- `@for` / `@if` control flow (Angular 17+ syntax)
- `CurrencyPipe` and `SlicePipe` for data formatting
