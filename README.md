# Aspire Cards Dashboard

Cards management UI inspired by Aspire, built with Next.js (App Router), Tailwind CSS, and TypeScript. Implements the CSS + code challenge: pixel-perfect layout, reusable components, add-card modal with generated card data, freeze/unfreeze interactions, and localStorage persistence.

## Features
- Responsive, pixel-fidelity recreation of the provided design
- Card carousel with show/hide number, pagination, and arrows
- Add new card modal that auto-generates card number, CVV, and expiry
- Freeze/Unfreeze toggle with visual state
- Card details with masked number and weekly limit progress
- Recent transactions list scoped to the selected card
- Comment side-panel with grouped threads (static data)
- State persisted to `localStorage` so cards survive reloads

## Tech stack
- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS with custom theme tokens for Aspire colors and shadows
- Lightweight context store for card state; placeholder data for transactions/comments

## Getting started
1. Install dependencies
   ```bash
   npm install
   ```
2. Run the dev server
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000
3. Build for production
   ```bash
   npm run build
   npm start
   ```

## Project structure
- `app/` – App Router pages, layout, and global styles
- `components/` – Reusable UI (cards, sidebar, comments, transactions, modal, buttons)
- `context/` – CardProvider for shared state + localStorage persistence
- `lib/` – Seed data and utilities (formatting, card generator)
- `types/` – TypeScript interfaces

## Notes & assumptions
- Transactions are filtered per selected card; new cards start with no transactions and a random balance.
- Non-critical actions (set spend limit, add to GPay, replace/cancel) are present as UI affordances without server effects per requirements.
- Design tuned for desktop first, with graceful stacking on smaller screens.
