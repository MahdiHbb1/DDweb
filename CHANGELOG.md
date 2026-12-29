# Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), grounded in repository history.

## [2.2.0] - 2026-12-29

### Added
- Remaining 10 editorial studio photographs under `public/images/studio/`, completing **21/21 studio assets** (all 20 catalog products at `1152x864` 4:3 plus the `kitchen-spread-studio.jpg` story scene at `864x1152` 3:4):
  - Frozen Food & Pre-Order: `kue-lumpur-studio.jpg`, `nasi-kuning-studio.jpg`, `nasi-bento-studio.jpg`.
  - Bonus Kue & Pastry: `banana-strudel-studio.jpg`, `chiffon-cake-studio.jpg`, `fruit-cake-studio.jpg`, `black-forest-studio.jpg`, `strawberry-cake-studio.jpg`, `rainbow-cake-studio.jpg`.
  - Brand Story editorial scene: `kitchen-spread-studio.jpg`.

### Changed
- Wired dual-view `gallery` switchers (`Foto Studio` and `Foto Asli Dapur`) for all 20/20 products in `src/data/products.js` with exact measured dimensions.
- Updated `src/components/StorySplit.jsx` to display `kitchen-spread-studio.jpg` (`864x1152`).
- Refreshed showcase screenshots (`desktop-hero.png`, `desktop-catalog.png`, `desktop-bundles.png`, `mobile-view.png`).

## [2.1.0] - 2026-12-26

### Added
- 11 editorial studio product photographs (`1152x864`, 4:3) under `public/images/studio/` covering all 3 Hero Stage dishes, 5 of 6 Frozen Food items, and all 6 Tampahan & Hampers items.
- Five-pillar brand and market positioning strategy in `docs/BRAND-STRATEGY.md` covering Analisis Kebiasaan, Tren, Target Market, Posisi Pasar, and Lingkungan Pengaruh.
- `CuratedBundles` section (`src/components/CuratedBundles.jsx`) with 3 one-click order presets built strictly from existing product IDs.
- Occasion quick-filter bar (`Stok Freezer Harian`, `Acara & Pengajian`, `Hantaran & Syukuran`) in `MenuShowcase`.
- Dual-view photo switcher (`Foto Studio` vs `Foto Asli Dapur`) inside `QuickViewModal` for studio appeal with authentic packaging transparency (including the PIRT label on Pastel Sambosa).
- `Bagikan ke Grup` group-share checklist action inside `OrderDrawer` powered by `formatGroupShareMessage` in `OrderContext`.
- `share` inline SVG icon in `src/components/Icons.jsx`.

### Changed
- Humanized Indonesian product descriptions, hero copy, and positioning copy in `src/data/products.js`, `src/components/Hero.jsx`, and `src/components/StorySplit.jsx`.
- Applied interface micro-polish in `src/styles/global.css`: font smoothing, `text-wrap: balance` and `text-wrap: pretty`, neutral `1px` inset image edge rings, concentric `.tab-bar` radius, and tactile `scale(0.96)` `:active` press feedback.
- Expanded `scripts/verify-repo.mjs` to verify every `/images/` asset reference across all files in `src/` and `index.html` (32 assets checked).
- Refreshed showcase screenshots (`desktop-hero.png`, `desktop-catalog.png`, `desktop-bundles.png`, `mobile-view.png`) and updated `README.md`.

### Notes
- Remaining 9 items (`kue-lumpur`, `nasi-kuning`, `nasi-bento`, and 6 secondary `Bonus Kue` items) continue using authentic existing photography until image generation quota resets (`HTTP 429`).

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
