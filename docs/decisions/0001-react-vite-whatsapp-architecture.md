# ADR-0001: React 19, Vite 6, and Client-Side WhatsApp Checkout

## Status

Accepted

## Date

2026-12-26

## Context

D'pur D'jadjan serves families looking for weekly Frozen Food stock and scheduled Pre-Order catering dishes, with cakes offered as optional add-ons. Customers already place orders and confirm delivery schedules via WhatsApp.

The storefront needed to meet four practical constraints:

- Clear visual hierarchy keeping Frozen Food and Pre-Order dishes dominant over secondary cake items.
- Fast static delivery and zero backend operational overhead (no database, auth, or payment gateway maintenance).
- Reliable multi-item ordering that persists across refreshes and formats clean WhatsApp messages.
- Accessible contrast, keyboard navigation, and mobile usability verified across breakpoints.

## Decision

Rebuild the storefront as a **React 19 + Vite 6** Single Page Application (SPA) with:

- Modular UI components under `src/components/` separating layout, catalog filtering, quick view, and ordering overlays.
- Native **three-layer CSS custom properties** (`src/styles/tokens.css`) and a dedicated stylesheet (`src/styles/global.css`) with zero runtime CSS-in-JS or utility CDN dependencies.
- Client-side **OrderContext** (`src/context/OrderContext.jsx`) backed by `localStorage` (`dd_order_list_v2`) generating URI-encoded WhatsApp order summaries.
- Zero-dependency integrity verification (`scripts/verify-repo.mjs`) enforced via GitHub Actions CI.

## Alternatives Considered

### Static Multi-Page HTML (v1.x)

- Pros: No build step required.
- Cons: Duplicated header/footer markup, drift between data files and HTML pages, harder to maintain a shared persistent cart drawer and keyboard-accessible modals.
- Rejected: Maintenance friction grew faster than value as the catalog expanded.

### Next.js (SSR) + Tailwind CSS

- Pros: Built-in routing and server rendering.
- Cons: Unnecessary server complexity for a single-storefront catalog without dynamic backend data or per-user authentication; Tailwind utility layers were unnecessary once a tight three-layer token sheet was defined.
- Rejected: Higher dependency and config surface without meaningful benefit for this scope.

### Hosted E-Commerce SaaS (Shopify / WooCommerce)

- Pros: Built-in inventory, payment gateways, and admin dashboard.
- Cons: Ongoing subscription cost, rigid themes, and checkout flows that bypass the business's preferred direct WhatsApp consultation for Pre-Order scheduling.
- Rejected: Overkill for a WhatsApp-first culinary ordering workflow.

## Consequences

- **Positive:** Fast Vite builds, tiny dependency footprint (`react` and `react-dom` only at runtime), clean separation of catalog data from UI, predictable static hosting on Vercel/Netlify/Cloudflare Pages, and full control over WCAG contrast and keyboard interactions.
- **Trade-off:** Catalog updates require editing `src/data/products.js` and pushing to `main` (triggering auto-redeploy), rather than using an online CMS.
- **Future path:** If real-time stock tracking or online payment becomes necessary later, `src/data/products.js` and `OrderContext.jsx` provide clean module boundaries to swap in an API backend without rewriting UI components.
