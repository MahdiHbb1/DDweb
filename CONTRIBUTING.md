# Contributing to D'pur D'jadjan Web

Thank you for helping improve the D'pur D'jadjan storefront. This guide explains how to run the project locally, follow the design and content rules, and submit clean pull requests.

## Local Setup

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/MahdiHbb1/DDweb.git
   cd DDweb
   ```
2. Install dependencies (Node.js `>=18.18.0`):
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

## Quality Checks

Run both checks before opening a pull request:

```bash
npm run check
npm run build
```

- `npm run check` validates `vercel.json`, verifies every image path in `src/data/products.js` exists in `public/images/`, and checks `src/` plus `index.html` for dead `href="#"` links and em dash characters (`U+2014`).
- `npm run build` confirms the React 19 + Vite 6 production bundle emits cleanly to `dist/`.

## Design & Content Rules

Before editing UI, copy, or product data, read [DESIGN.md](./DESIGN.md) and [PRODUCT.md](./PRODUCT.md):

- **Brand Hierarchy:** Frozen Food and Pre-Order Culinary dishes remain the primary hero and catalog focus. Cakes and pastries remain secondary optional add-ons.
- **Contrast & Accessibility:** All foreground/background pairs must meet WCAG 2.1 AA (`>=4.5:1` normal text, `>=3:1` UI boundaries). Preserve `:focus-visible` outlines, keyboard navigation (`Tab`, `ArrowLeft`/`ArrowRight`, `Escape`), and `44px` minimum touch targets.
- **Honesty Policy:** Never introduce fabricated prices, ratings, customer counts, reviews, or unverified claims.
- **Location Policy:** Do not add city names or street addresses anywhere in UI copy, metadata, or docs.
- **Copy Style:** Write natural Bahasa Indonesia for customer-facing UI and avoid em dashes (`U+2014`). Use commas, periods, colons, or parentheses instead.

## Commit Style

Keep commits small, focused, and written with Conventional Commits prefixes:

- `feat:` new user-facing capability
- `fix:` bug or visual defect fix
- `style:` CSS tokens, layout, or visual refinements
- `docs:` documentation updates
- `chore:` tooling, config, or asset maintenance
- `ci:` workflow or automation updates

## Pull Request Checklist

- Branch from `main` with a descriptive branch name.
- Keep diffs focused on one logical change.
- Attach desktop (`1440px`) and mobile (`390px`) screenshots for visual changes.
- Confirm `npm run check` and `npm run build` both pass.
