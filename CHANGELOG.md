# Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), grounded in repository history.

## [2.0.0] - 2026-12-26

### Added
- React 19 + Vite 6 storefront architecture replacing superseded static HTML pages.
- Provisioner Studio design system documented in `DESIGN.md`, `PRODUCT.md`, and `.impeccable/`.
- Three-layer CSS token system (`src/styles/tokens.css`) and responsive styles (`src/styles/global.css`) with 21 verified WCAG AA/AAA contrast pairings.
- Interactive 3-dish hero stage showcasing `Tahu Bakso Spesial`, `Pastel Sambosa`, and `Tampahan Nasi Biryani`.
- Filterable menu showcase with ARIA `role="tablist"` keyboard navigation, live search, empty states, and `QuickViewModal`.
- Persistent multi-item `OrderDrawer` stored in `localStorage` (`dd_order_list_v2`) with formatted WhatsApp checkout links.
- Secondary `BonusCakesBand` positioning cakes strictly as optional add-ons.
- Contact section with inline validation, confirmation box, WhatsApp launch, and copy-message fallback.
- `scripts/verify-repo.mjs` integrity check, `.github/workflows/ci.yml`, `.github/dependabot.yml`, issue/PR templates, MIT `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, and structured `docs/` with ADR `0001`.
- Brand SVG banner and storefront screenshots for repository documentation.

### Changed
- Moved product image assets from root `images/` to `public/images/` for Vite bundling.
- Updated `vercel.json` with `"framework": "vite"`, `"buildCommand": "npm run build"`, and `"outputDirectory": "dist"`.
- Added `dist/` to `.gitignore`.
- Replaced legacy root static guides with `docs/DEPLOYMENT.md` and `docs/CUSTOMIZATION.md`.

### Removed
- Superseded static runtime files (`bakery.html`, `culinary.html`, `creative.html`, `frozenfood.html`, `script.js`, `styles.css`, `styles.css.backup`, `content-data.js`, `content-data.js.backup`, `products-loader.js`, `content-en.json`, `content-id.json`).

## [1.2.0] - 2026-03-03

### Changed
- Consolidated content to Indonesian-only copy.
- Refined product category structure, expanded culinary products, and connected category pages to a centralized data source.

## [1.1.0] - 2026-02-15

### Added
- Dedicated product category pages with imagery and updated header/footer styling.
- Initial repositioning toward frozen food specialization.

## [1.0.0] - 2026-01-04

### Added
- Initial static HTML storefront with shopping cart and WhatsApp order integration.
