# D'pur D'jadjan — Design System Specification

**Direction:** Provisioner Studio (Full-Bleed Matte Espresso, Deep Burgundy, Saffron Gold & Deep Frost Teal)
**Stack:** React 19 + Vite 6 (component architecture inspired by `Adrinlol/landy-react-template`)
**Ordering UX:** Inspired by `virgincakenbakery.id/product-and-service` and `virgincakenbakery.id/pemesanan`
**Token Source of Truth:** [`src/styles/tokens.css`](src/styles/tokens.css)
**Product Truth:** [`PRODUCT.md`](PRODUCT.md)

---

## 1. Brand Positioning & Visual Hierarchy

- **Primary Focus (Hero & Top Catalog):** Frozen Food siap olah (Kebab Daging Sapi, Tahu Bakso Spesial, Pastel Sambosa berlabel PIRT, Sambosa Daging Sapi, Roti Canai, Kue Lumpur) dan Masakan Pre-Order (Tampahan Biryani, Tampahan Kebuli Kambing, Tumpeng Ayam, Nasi Box Kebuli Ayam, Hampers Nasi Ayam Goreng, Paket Aqiqah Kambing Bumbu, Nasi Kuning Ayam Goreng, Bento Telur Dadar).
- **Secondary / Tertiary Focus (Subordinated Band):** Bonus Kue & Pastry (Banana Strudel, Chiffon Cake, Fruit Cake Premium, Black Forest Cake, Strawberry Cake, Rainbow Cake) positioned strictly as optional add-ons below the main catalog and services ledger.
- **Geographic Rule:** Never reference a specific city or street address in UI copy, metadata, structured data, or documentation.

---

## 2. Three-Layer Color System (WCAG 2.1 AA/AAA Verified)

All foreground/background pairings below were measured with `contrast-check.py` (WCAG 2.x relative luminance formula). No pairing falls below `4.5:1` for normal text or `3:1` for UI boundaries.

### Primitive & Semantic Palette

| Role | Token | Hex | Purpose |
| --- | --- | --- | --- |
| Primary Dark Surface | `--bg-dark` | `#160F0D` | Full-bleed matte espresso Hero & Services ledger |
| Elevated Dark Surface | `--bg-dark-elevated` | `#261A17` | Hero stage product cards |
| Deepest Footer Surface | `--bg-dark-deep` | `#120B09` | Site footer base |
| Brand Burgundy | `--bg-burgundy` | `#6B1422` | 4-step ordering strip, primary catalog buttons, crest accent |
| Brand Burgundy Hover | `--bg-burgundy-hover` | `#520E19` | Pressed/hover burgundy actions |
| Action Saffron Gold | `--action-primary` | `#E5A93B` | Hero CTA, cart badge, step numbers, add-to-order stage controls |
| Frost Teal (Functional) | `--bg-frost` | `#0F524B` | Exclusive Frozen Food category tags and active Frozen tab |
| Frost Tint | `--tag-frost-bg` | `#E7F3F1` | Light Frozen Food tag surface |
| Ochre Tint | `--tag-ochre-bg` | `#FBF0DA` | Light Pre-Order tag surface |
| Ochre Ink | `--tag-ochre-ink` | `#8A560E` | High-contrast Pre-Order label ink |
| WhatsApp Action | `--action-whatsapp` | `#126332` | Direct WhatsApp order buttons (replaces low-contrast `#25D366`) |
| Pure White Canvas | `--bg-canvas` | `#FFFFFF` | Header, main product catalog, contact section |
| Cool Stone Surface | `--bg-subtle` | `#F4F1ED` | Story split, bonus cakes band, contact form surface |
| Primary Ink | `--ink-primary` | `#160F0D` | Headings and primary body on light grounds |
| Secondary Ink | `--ink-secondary` | `#4C3D37` | Descriptions, metadata, subtitles on light grounds |
| Input Border | `--border-strong` | `#6E5B52` | Form fields and outline controls |
| Error Ink / Bg | `--ink-error` / `--p-red-100` | `#9E1C28` / `#FFF0F0` | Validation errors (always paired with icon + text) |
| Success Ink / Bg | `--ink-success` / `--p-green-100` | `#0F5132` / `#E8F7EE` | Form confirmation feedback |

### Verified Contrast Matrix

| Foreground | Background | Ratio | Normal Text (4.5:1) |
| --- | --- | --- | --- |
| `#FFFFFF` | `#160F0D` (Matte Espresso) | `18.95:1` | PASS (AAA) |
| `#E6DCD5` | `#160F0D` (Matte Espresso) | `14.04:1` | PASS (AAA) |
| `#E5A93B` | `#160F0D` (Matte Espresso) | `9.09:1` | PASS (AAA) |
| `#160F0D` | `#E5A93B` (Saffron Gold) | `9.09:1` | PASS (AAA) |
| `#FFFFFF` | `#6B1422` (Deep Burgundy) | `12.01:1` | PASS (AAA) |
| `#F7E8D0` | `#6B1422` (Deep Burgundy) | `9.96:1` | PASS (AAA) |
| `#FFFFFF` | `#0F524B` (Deep Frost Teal) | `9.02:1` | PASS (AAA) |
| `#0F524B` | `#E7F3F1` (Frost Tint) | `7.94:1` | PASS (AAA) |
| `#FFFFFF` | `#126332` (WhatsApp Green) | `7.35:1` | PASS (AAA) |
| `#160F0D` | `#FFFFFF` (Pure White) | `18.95:1` | PASS (AAA) |
| `#4C3D37` | `#FFFFFF` (Pure White) | `10.35:1` | PASS (AAA) |
| `#4C3D37` | `#F4F1ED` (Cool Stone) | `9.19:1` | PASS (AAA) |
| `#6E5B52` | `#FFFFFF` (Input Border) | `6.40:1` | PASS (AA+ non-text 3:1) |
| `#8A560E` | `#FBF0DA` (Ochre Tint) | `5.44:1` | PASS (AA) |
| `#9E1C28` | `#FFF0F0` (Error State) | `7.16:1` | PASS (AAA) |
| `#0F5132` | `#E8F7EE` (Success State) | `8.46:1` | PASS (AAA) |

---

## 3. Typography System

- **Display / Headings:** `Bricolage Grotesque` (600, 700, 800) — tight tracking (`-0.02em` to `-0.03em`), confident modern grotesque voice without generic AI-serif clichés.
- **Body / UI:** `Karla` (400, 500, 600, 700) — crisp humanist sans-serif for Indonesian prose, buttons, forms, and tabular numeric counters (`font-variant-numeric: tabular-nums`).
- **Fluid Scale:**
  - `h1` Hero: `clamp(2.35rem, 4.8vw, 4.15rem)`, line-height `1.03`
  - `h2` Section: `clamp(1.85rem, 3.2vw, 2.7rem)`, line-height `1.12`
  - `h2` Bonus Cakes: `clamp(1.45rem, 2.3vw, 1.95rem)` (intentionally smaller than main sections)
  - `h3` Primary Card Title: `1.28rem` / Secondary Card Title: `1.12rem`
  - Body: `1rem` (`16px`), line-height `1.6`

---

## 4. Spacing, Radii, Elevation & Motion

- **Spacing Scale (`4px` base):** `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`24px`), `--space-6` (`32px`), `--space-7` (`48px`), `--space-8` (`72px`), `--space-9` (`96px`).
- **Corner Radii Hierarchy:** `--radius-xs: 4px` (tags, count badges), `--radius-sm: 6px` (buttons, inputs, tab buttons), `--radius-md: 10px` (product cards, modals), `--radius-lg: 14px` (story media frame).
- **Elevation Discipline:** Flat bordered surfaces at rest; shadows reserved strictly for scrolled sticky header, hovered primary product cards, modals, drawers, and toasts. Zero glassmorphism blur spam, zero decorative glows.
- **Motion Grammar:**
  - Exact property transitions only (never `transition: all`).
  - Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`.
  - Tactile press feedback: `transform: scale(0.97)` on `:active`.
  - Hover image zooms and card lifts gated behind `@media (hover: hover) and (pointer: fine)`.
  - Full `@media (prefers-reduced-motion: reduce)` override.

---

## 5. Browser Surfaces & Accessibility Floor

- **Themed Chrome:** `::selection` (Saffron Gold / Espresso Ink), `caret-color` (Deep Burgundy), custom slim scrollbar styled from Stone/Espresso tokens.
- **Focus States:** `3px solid` high-contrast `:focus-visible` outline (`#6B1422` on light surfaces, `#E5A93B` on dark surfaces) with `2px` offset.
- **Touch Targets:** Minimum `44px x 44px` on all buttons, nav links, tab controls, inputs, and drawer quantity controls.
- **Keyboard Patterns:** Skip link, ARIA `role="tablist"` supporting `ArrowLeft`/`ArrowRight`/`Home`/`End`, `Escape` closing mobile menu, Quick View modal, and Order Drawer.
- **States:** Explicit Empty states (search zero results, empty Order Drawer), Error states (per-field inline validation + summary banner), and Success state (confirmation box with WhatsApp launch + copy fallback).

---

## 6. Component Architecture (`src/`)

| File | Responsibility |
| --- | --- |
| `src/styles/tokens.css` | Three-layer CSS custom properties (`primitive -> semantic -> component`) |
| `src/styles/global.css` | Layout system, typography, components, responsive breakpoints (`1024px`, `820px`, `720px`) |
| `src/data/products.js` | Centralized products (6 Frozen, 8 Pre-Order, 6 Bonus Cakes), services, steps, contact info |
| `src/context/OrderContext.jsx` | Persistent multi-item `localStorage` cart (`dd_order_list_v2`), drawer, modal, toast state |
| `src/components/Icons.jsx` | Unified inline SVG icon set (`1.85px` stroke, zero emojis) |
| `src/components/Header.jsx` | Sticky header with `DD` crest mark, category jump links, live order badge, mobile drawer |
| `src/components/Hero.jsx` | Full-bleed matte espresso hero, 3-dish interactive stage, and unbroken 4-step burgundy ordering strip |
| `src/components/MenuShowcase.jsx` | Accessible ARIA category tabs, live search input, empty state, and product grid |
| `src/components/ProductCard.jsx` | Dual-variant card (`primary` full-weight vs `secondary` compact quiet add-on) with per-photo `objectPosition` |
| `src/components/StorySplit.jsx` | Asymmetric kitchen illustration split with 4 horizontal-rule operational pillars |
| `src/components/ServicesLedger.jsx` | Full-bleed matte espresso service ledger with direct drawer & WhatsApp triggers |
| `src/components/BonusCakesBand.jsx` | Subordinated cool-stone section positioning cakes explicitly as optional add-ons |
| `src/components/ContactSection.jsx` | Verified contact channels + accessible consultation form with category select & inline errors |
| `src/components/OrderDrawer.jsx` | Accessible slide-over multi-item WhatsApp order builder with qty controls, notes, copy fallback |
| `src/components/QuickViewModal.jsx` | Enlarged product preview modal with prep notes and direct add/WhatsApp actions |
| `src/components/Footer.jsx` | Asymmetric 3-column deepest espresso footer with real links only |
| `src/components/Toast.jsx` | Polite live-region status notification |

---

## 7. Copy & Asset Governance

- Natural Bahasa Indonesia copy only; zero em dashes, zero buzzwords, zero emojis in UI controls.
- Zero fabricated prices, discounts, review stars, customer testimonials, or SKU counts.
- Product catalog uses authentic photography from `public/images/` (mirrored from `images/`) with explicit `width`, `height`, and per-photo `objectPosition`. Hero primary image (`kebab.jpeg`) uses `fetchPriority="high"` and eager loading; below-fold images use `loading="lazy"`.
