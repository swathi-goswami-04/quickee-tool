# Thought process (rewrite in your own words before submitting)

**Direction.** A store for salvaged space junk. Hazard-tape header, hard offset shadows, bold type, electric blue + signal orange. Chosen to avoid the generic rounded-card dashboard look.

**Key decisions.**
- One pure `computeTotals()` feeds every screen so numbers always agree.
- Reducer-based store with localStorage, so the bag survives refresh.
- Payment validation lives in `utils/payment.js`, separate from UI; Pay stays disabled until valid and a ref blocks double taps.
- Emoji tiles instead of photos: no image licensing or loading issues.

**Trade-offs.** No router (five screens, state is enough, but the back button doesn't navigate). Free-delivery threshold is judged before the coupon. Short data keys in `products.js` trade readability for brevity.

**With more time.** Router + URL per screen, wishlist, saved cards, delivery slots, receipt download, real photos with image swipe, unit tests for pricing and payment rules.
