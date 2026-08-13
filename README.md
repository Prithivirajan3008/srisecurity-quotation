# SRI Security System — Quotation Tool

A print-ready quotation generator for the shop. Fill in customer + items,
totals calculate automatically, then use **Print / Save as PDF**.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output goes to `dist/`.

## Deploy (Netlify — recommended)

**Option A: connect your GitHub repo (best for updates later)**
1. Push this folder to a new GitHub repo.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Pick the repo. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy. Netlify gives you a free `.netlify.app` URL immediately; add a
   custom domain later under **Domain settings**.

**Option B: drag-and-drop (fastest, no GitHub needed)**
1. Run `npm install && npm run build` on your computer.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the `dist` folder onto the page. Live in seconds.
   (To update later, rebuild and drag `dist` again.)

## Deploy (Vercel — alternative)

1. Push this folder to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
3. Framework preset: **Vite**. Leave build settings as default.
4. Deploy. Add a custom domain later under project **Settings → Domains**.

## Notes

- This is marked `noindex` in `index.html` since it's an internal shop
  tool, not something you want showing up in Google search.
- The logo is embedded directly in `src/App.jsx` as base64, so there's
  nothing extra to configure — it just works after deploy.
- Nothing is saved on a server; each quotation exists only in the browser
  tab until you print/save it as a PDF.
