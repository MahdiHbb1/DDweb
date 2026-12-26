# Deployment Guide

The D'pur D'jadjan storefront is a React 19 + Vite 6 Single Page Application (SPA). Building the app outputs static production assets to `dist/`.

## Vercel (Recommended)

This repository includes [vercel.json](../vercel.json) pre-configured for Vite:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/((?!images/|assets/|favicon).*)",
      "destination": "/index.html"
    }
  ]
}
```

### Automatic Redeploys

1. Connect the GitHub repository `MahdiHbb1/DDweb` to your Vercel project.
2. Set the Production Branch to `main`.
3. Every push to `main` triggers an automatic production build and deploy.

### Migrating from an Older Static HTML Vercel Project

If your Vercel project was created before version `2.0.0` (when the repo used static HTML), check **Project Settings > Build & Development Settings** if a redeploy fails or serves stale files:

- **Framework Preset:** `Vite` (do not override with `Other`)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm ci` (or leave default)

## Netlify

Use these build settings when importing `MahdiHbb1/DDweb`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Add a `_redirects` rule or `netlify.toml` SPA fallback (`/* /index.html 200`) if you later add client-side sub-routes.

## Cloudflare Pages

- **Framework preset:** `Vite`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `22` (recommended to match CI)

## Local Production Verification

Test the exact compiled output locally before deploying:

```bash
npm run check
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/` to verify assets, images, and WhatsApp order formatting.
