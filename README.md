<div align="center">

<a href="https://github.com/MahdiHbb1/DDweb">
  <img src="docs/assets/banner.svg" alt="D'pur D'jadjan: Frozen Food and Pre-Order Culinary Storefront" width="100%" />
</a>

<br />

<p>
  <strong>Production React 19 + Vite 6 e-commerce storefront for Frozen Food &amp; Pre-Order catering, with a verified WCAG 2.1 AA/AAA design system and zero-backend multi-item WhatsApp checkout.</strong>
</p>

<p>
  <a href="https://github.com/MahdiHbb1/DDweb/actions/workflows/ci.yml">
    <img src="https://github.com/MahdiHbb1/DDweb/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
  <img src="https://img.shields.io/badge/React-19-160F0D?style=flat&logo=react&logoColor=E5A93B" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6-160F0D?style=flat&logo=vite&logoColor=E5A93B" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Contrast-WCAG%20AA%2FAAA-0F524B?style=flat" alt="WCAG AA/AAA Contrast Verified" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-6B1422?style=flat" alt="MIT License" />
  </a>
</p>

<p>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FMahdiHbb1%2FDDweb">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" />
  </a>
</p>

<p>
  <a href="#preview">Preview</a> &middot;
  <a href="#features">Features</a> &middot;
  <a href="#architecture">Architecture</a> &middot;
  <a href="#design-system">Design System</a> &middot;
  <a href="#quick-start">Quick Start</a> &middot;
  <a href="#documentation">Docs</a>
</p>

</div>

---

## Preview

<p align="center">
  <img src="docs/screenshots/desktop-hero.png" alt="D'pur D'jadjan desktop hero featuring matte espresso stage, three primary dishes, and four-step burgundy ordering strip" width="100%" />
</p>

<table>
  <tr>
    <th width="68%">Menu Showcase &amp; Occasion Filters (Desktop 1440px)</th>
    <th width="32%">Responsive Layout (Mobile 390px)</th>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/desktop-catalog.png" alt="D'pur D'jadjan catalog showcase with Frost Teal active tab, occasion filters, search input, and studio frozen food cards" width="100%" />
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/mobile-view.png" alt="D'pur D'jadjan mobile storefront at 390x844 with labeled menu button and zero horizontal overflow" width="100%" />
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/desktop-bundles.png" alt="D'pur D'jadjan curated habit bundles section for weekly freezer stock, events, and hampers" width="100%" />
</p>

---

## Features

| Capability | What It Ships |
| --- | --- |
| **Frozen-First Merchandising** | Hero stage, 4-step ordering strip, and main catalog prioritize Frozen Food and Pre-Order dishes; Bonus Cakes sit cleanly in a subordinated add-on band. |
| **Curated Habit Bundles** | Three 1-click presets (`CuratedBundles`) tailored to weekly freezer restocks, arisan/pengajian gatherings, and hampers gifting, built strictly from real catalog items. |
| **Multi-Item WhatsApp Checkout** | Persistent slide-over `OrderDrawer` stored in `localStorage` (`dd_order_list_v2`) with quantity controls, notes, `Bagikan ke Grup` group-share copy, and URI-encoded `wa.me` summaries. |
| **Filterable Catalog & Dual-View Modal** | Accessible ARIA `role="tablist"` (`ArrowLeft`/`ArrowRight`/`Home`/`End`), occasion filters (`Stok Freezer Harian`, `Acara & Pengajian`, `Hantaran & Syukuran`), live search, and `QuickViewModal` switching between **Foto Studio** and **Foto Asli Dapur**. |
| **Provisioner Studio Design System** | Three-layer CSS custom properties (`primitive -> semantic -> component`) with zero CSS framework CDN overhead, verified WCAG AA/AAA contrast pairings, concentric radii, and neutral `1px` image outlines. |
| **Contact & Validation Flow** | Category dropdown, per-field inline validation errors, confirmation panel with direct WhatsApp launch, and clipboard copy fallback. |
| **Automated Quality Gate** | Zero-dependency `scripts/verify-repo.mjs` validates `vercel.json`, all `/images/` asset references across `src/`, dead `href="#"` links, and copy rules in GitHub Actions CI. |

---

## Architecture

```mermaid
flowchart LR
  Data["src/data/products.js<br/>(Catalog & Brand Config)"] --> App["src/App.jsx"]
  Tokens["src/styles/tokens.css<br/>(3-Layer Design Tokens)"] --> App
  App --> State["OrderContext.jsx<br/>(localStorage Cart)"]
  App --> Showcase["Hero & MenuShowcase<br/>(ARIA Tabs + Search)"]
  App --> Overlays["OrderDrawer, QuickViewModal<br/>& ContactSection"]
  State --> Overlays
  Overlays --> WA["WhatsApp Deep Link<br/>(encodeURIComponent)"]
```

### Directory Structure

```text
DDweb/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Structured bug & feature forms
│   ├── workflows/ci.yml       # Automated check + build workflow
│   ├── dependabot.yml         # Weekly npm & GitHub Actions updates
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── assets/banner.svg      # Vector repository banner
│   ├── decisions/
│   │   └── 0001-react-vite-whatsapp-architecture.md
│   ├── screenshots/           # Desktop hero, catalog, and mobile captures
│   ├── CUSTOMIZATION.md       # Updating products, photos, brand, and tokens
│   └── DEPLOYMENT.md          # Vercel, Netlify, and Cloudflare Pages guides
├── public/images/             # Authentic product photography bundled by Vite
├── scripts/verify-repo.mjs    # Zero-dependency integrity gate
├── src/
│   ├── components/            # 13 focused UI modules (Header, Hero, MenuShowcase, ...)
│   ├── context/OrderContext.jsx
│   ├── data/products.js       # Single source of truth for brand & catalog
│   ├── styles/                # tokens.css (3-layer) + global.css
│   ├── App.jsx
│   └── main.jsx
├── DESIGN.md                  # Full color, typography, contrast, and motion spec
├── PRODUCT.md                 # Confirmed product truth & brand constraints
└── vercel.json                # Vite SPA build & rewrite config
```

---

## Design System

The interface follows the **Provisioner Studio** direction documented in [DESIGN.md](./DESIGN.md). Key verified tokens from [src/styles/tokens.css](./src/styles/tokens.css):

| Surface / Token | Hex | Role | Verified Contrast |
| --- | --- | --- | --- |
| `--bg-dark` | `#160F0D` | Matte espresso hero & services ledger | `18.95:1` with `#FFFFFF` (AAA) |
| `--bg-burgundy` | `#6B1422` | 4-step ordering strip & primary catalog CTAs | `12.01:1` with `#FFFFFF` (AAA) |
| `--action-primary` | `#E5A93B` | Saffron gold hero actions & order badges | `9.09:1` with `#160F0D` (AAA) |
| `--bg-frost` | `#0F524B` | Exclusive Frozen Food tags & active tab | `9.02:1` with `#FFFFFF` (AAA) |
| `--action-whatsapp` | `#126332` | Direct WhatsApp checkout actions | `7.35:1` with `#FFFFFF` (AAA) |
| `--bg-canvas` / `--bg-subtle` | `#FFFFFF` / `#F4F1ED` | Catalog surface & quiet add-on bands | `10.35:1` / `9.19:1` with `#4C3D37` (AAA) |

Typography pairs **Bricolage Grotesque** (display headings) with **Karla** (body prose, forms, and tabular counters). Every control preserves visible `:focus-visible` outlines, `44px` minimum tap targets, and `prefers-reduced-motion` support.

---

## Quick Start

Requires **Node.js `>=18.18.0`**.

```bash
git clone https://github.com/MahdiHbb1/DDweb.git
cd DDweb
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite development server |
| `npm run check` | Validate `vercel.json`, product images, dead links, and copy rules |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the compiled `dist/` bundle locally |

---

## Documentation

| Document | Purpose |
| --- | --- |
| [DESIGN.md](./DESIGN.md) | Visual identity, 3-layer tokens, WCAG contrast matrix, and motion rules |
| [PRODUCT.md](./PRODUCT.md) | Brand hierarchy, audience, and content boundaries |
| [docs/BRAND-STRATEGY.md](./docs/BRAND-STRATEGY.md) | 5-pillar market strategy (habits, trends, target market, positioning, influence) |
| [docs/CUSTOMIZATION.md](./docs/CUSTOMIZATION.md) | Step-by-step guide to editing products, photos, contact details, and tokens |
| [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) | Vercel auto-redeploy setup, legacy static migration tips, and alternative hosts |
| [docs/decisions/0001-react-vite-whatsapp-architecture.md](./docs/decisions/0001-react-vite-whatsapp-architecture.md) | ADR explaining the React 19 + Vite 6 + WhatsApp architecture |
| [CHANGELOG.md](./CHANGELOG.md) | Version history grounded in repository commits |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contribution workflow, commit style, and verification checklist |
| [SECURITY.md](./SECURITY.md) | Security posture and private vulnerability reporting |

---

## License

Released under the [MIT License](./LICENSE).
