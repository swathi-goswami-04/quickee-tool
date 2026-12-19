# Quickeee – orbital salvage store

A five-screen mocked shopping flow: product listing → bag → coupons → checkout → success. No backend; payments are fully mocked.

**Live:** _add your Vercel/Netlify link_  ·  **Video:** _add link_

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Stack
React 18 + Vite, plain CSS (design tokens as CSS variables, light and dark). No UI library, no router: the flow is five screens held in one `view` state.

## Structure
```
src/
  data/        products.js, coupons.js, banks.js      (mock data only)
  utils/       pricing.js  – every total, coupon rule, delivery fee (pure functions)
               payment.js  – card brand detection and per-method validation
               format.js   – Indian money and date formatting
  store/       StoreContext.jsx – bag + coupon reducer, localStorage persistence, toasts
  components/  ProductList, VariantSheet, Bag, Coupons, Checkout, Success, Header, Toast
```
All screens read totals from `computeTotals()`, so bag, coupon and checkout can't disagree.

## Rules implemented
- Free delivery when the items total (after product discounts, before coupon) is above ₹999, else ₹49.
- One coupon at a time. A coupon that stops qualifying (e.g. after removing an item) is dropped with a message.
- COD only under ₹5,000. Try UPI ID `fail@upi` for the mock failure + retry path.
- Bag and coupon persist in `localStorage`.

## Not done / next
Wishlist, saved cards, delivery slots, receipt download, product image swipe. See `docs/THOUGHT_PROCESS.md`.
