# City Silo Team Merch

Internal catalogue of City Silo Table + Pantry merchandise at **cost price** for team members. It's a plain static site (HTML/CSS/JS, no build step), ready for GitHub Pages.

## Run it
Open `index.html` in a browser. To deploy, push to a **private** GitHub repo and turn on Pages (Settings → Pages → deploy from `main`, root). Note: on most plans, Pages sites are public even when the repo is private, so the URL itself is the only barrier unless you're on GitHub Enterprise with private Pages.

## Add or update a product
1. Put a square image (about 1200×1200, white or linen background) in `assets/products/`.
2. Add an entry to `assets/products.js`. Set `cost` to a number (e.g. `14.95`) when pricing is final, and change `status` from `"coming-soon"` to `"available"`.
3. To add a category, add it to `window.CATEGORIES`.

## Layout
- `index.html`, `assets/`: the catalogue
- `brand/`: brand guide (`BRAND.md`), design tokens, logos, fonts, reference photos
- `docs/vendor-quotes.md`: vendor tier pricing (internal reference, not shown on the site)
