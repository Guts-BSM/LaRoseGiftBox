# La Rose Giftbox

Responsive React + Vite storefront for La Rose Giftbox.

## Development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## GitHub Pages
The workflow in `.github/workflows/deploy-pages.yml` builds the site with the `/LaRoseGiftBox/` base path and deploys it automatically after pushes to `main`.

## Brand assets
- Official logo: `public/images/logo.webp`
- Product photography expected in `public/images/`:
  - `product-grey-gold.webp`
  - `product-red-white.webp`
  - `product-charcoal-black.webp`
  - `product-vintage-green.webp`
  - `product-pink-blush.webp`

## Ordering
This storefront is configured for wholesale enquiries. Checkout sends the selected items and customer details to La Rose on WhatsApp; it does not process online payments.

<!-- Trigger a fresh GitHub Pages deployment after switching Pages source to GitHub Actions. -->
