# TP PET PARADISE — A World of Pets & Aquatics

A clean, minimal HTML5, CSS3, and Vanilla JavaScript storefront for **TP PET PARADISE**, engineered with clean extensionless URLs for Vercel static hosting, `localStorage` shopping cart persistence, and direct WhatsApp click-to-chat ordering (`https://wa.me/...`) without any backend or external APIs.

## Project Structure

```
TP-PET-PARADISE/
  index.html
  products.html
  product.html
  about.html
  contact.html
  style.css
  script.js
  vercel.json
  assets/
    icons/
      favicon.svg
      logo.svg
    images/
      ...
  README.md
```

## Clean URLs (`vercel.json`)

- `/` → `index.html`
- `/products` → `products.html`
- `/products/<category>` → `products.html` (via Vercel rewrite)
- `/product/<product-slug>` → `product.html` (via Vercel rewrite)
- `/about` → `about.html`
- `/contact` → `contact.html`

`cleanUrls: true` and `trailingSlash: false` ensure direct visits, browser refresh, and back/forward navigation work without exposing `.html` extensions.

## Configuration (`script.js`)

### 1. WhatsApp Number & Store Details
Edit `TP_CONFIG.whatsappNumber` at the top of `script.js` using international digits only (no `+` or spaces):

```js
whatsappNumber: "919876543210",
```

### 2. Product Catalogue & Optional Pricing
All 39 listings and varieties live in `TP_PRODUCTS` inside `script.js`. By default, `price` is `null` (**Price on Request**). Set `price: 450` (or `varietyPrices: { ... }`) on any product to display prices and automatic cart totals.

## Vercel Deployment

1. Import this repository into Vercel.
2. Framework Preset: **Other** (Static).
3. Build Command: *(blank)*.
4. Output Directory: `.` (project root).
