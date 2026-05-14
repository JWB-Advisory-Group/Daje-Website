# Daje Medfield Website

Production website for Daje Medfield, a Roman-style bakery in Medfield, MA.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Checks

Run these before handing the site to the client or deploying to Vercel:

```bash
npm run lint
npm run build
npm audit --omit=dev --audit-level=moderate
```

## Content Updates

Most client-editable content lives in `src/lib/daje-data.ts`:

- Phone, text number, address, and hours
- Menu items, prices, photos, bundles, and holiday banner
- Curated reviews, FAQs, nearby towns, and owner story

Images used by the site live in `public/photos/`.

## Vercel Deployment

No environment variables are required for the current build.

Recommended Vercel settings:

- Framework preset: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave default

The app uses `next.config.ts` for security headers and Vercel-compatible production defaults.
