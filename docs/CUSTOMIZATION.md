# Customization Guide

All brand details, menu items, and design tokens are centralized so routine updates rarely require touching component logic.

## 1. Brand Contact & Business Hours

Edit the `BRAND` object in [src/data/products.js](../src/data/products.js):

```js
export const BRAND = {
  name: "D'pur D'jadjan",
  tagline: "Frozen Food & Masakan Pre-Order",
  whatsappNumber: "6287764230333",
  whatsappDisplay: "+62 877-6423-0333",
  email: "order@dpurdjadjan.com",
  instagramHandle: "@dpurdjadjan",
  instagramUrl: "https://instagram.com/dpurdjadjan",
  hoursWeekday: "Senin - Sabtu: 08:00 - 20:00 WIB",
  hoursWeekend: "Minggu: 09:00 - 18:00 WIB",
  defaultWaMessage:
    "Halo D'pur D'jadjan, saya ingin memesan produk frozen food dan masakan pre-order."
};
```

Note: `whatsappNumber` must use international digits only (no `+`, spaces, or dashes) so `https://wa.me/` links resolve properly.

## 2. Products & Categories

Menu categories (`CATEGORIES`) and items (`PRODUCTS`) live in [src/data/products.js](../src/data/products.js):

- **Images:** Place product photos in `public/images/` and reference them with root-relative paths such as `"/images/tahu-bakso.jpeg"`.
- **Dimensions:** Set real `width` and `height` values on each product object to prevent layout shift (CLS).
- **Cropping:** Adjust `objectPosition` (for example `"center center"` or `"center 35%"`) per photo so the main dish stays centered inside uniform cards.
- **Tier:** Use `tier: "primary"` for Frozen Food, Pre-Order, and Tampahan/Hampers items; reserve `tier: "secondary"` strictly for optional Bonus Kue add-ons.

## 3. Hero Stage Dishes

To change the 3 featured dishes in the matte espresso hero stage, update the featured selection in [src/components/Hero.jsx](../src/components/Hero.jsx). Keep the lead photo crisp with `fetchPriority="high"` and no lazy loading.

## 4. Theme Tokens & Palette

Design colors, spacing, typography, radii, and elevation live in [src/styles/tokens.css](../src/styles/tokens.css), following a three-layer architecture (`primitive -> semantic -> component`).

Before changing any color token:

1. Review the verified WCAG AA/AAA contrast table in [DESIGN.md](../DESIGN.md).
2. Ensure normal text remains at least `4.5:1` and interactive input borders remain at least `3:1`.
3. Keep Frost Teal (`#0F524B`) dedicated to Frozen Food tags and tabs so product hierarchy stays scannable.

## 5. Verify Changes

Run the automated integrity check and production build after any edit:

```bash
npm run check
npm run build
```

`npm run check` confirms `vercel.json` is valid, every image path in `src/data/products.js` exists in `public/images/`, and source files contain zero `href="#"` placeholders or em dashes (`U+2014`).
