# Dachs & Selma

Landing page for **Dachs & Selma**, a bookstore and stationery shop opening in August 2026. Built as a marketing site to drive pre-opening awareness and allow customers to reserve school textbooks ahead of the new academic year.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (React 19 + file-based routing)
- **Build**: Vite 7
- **Styling**: Tailwind CSS 4 + CSS custom properties (inline styles for component isolation)
- **Deployment**: Netlify

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000` (or `http://localhost:8888` via Netlify CLI).

### With Netlify CLI (recommended)

```bash
netlify dev
```

## Key Pages

- `/` — Main landing page with hero, reservations CTA, about section, services, and footer

## Placeholder Values to Update

Before going live, replace the following placeholders in `src/routes/index.tsx`:

- `https://forms.gle/tuformulario` → real Google Form URL
- `34XXXXXXXXX` → real WhatsApp phone number
- `hola@dachsyselma.com` → real email address
- `Calle [Tu Calle], nº [Número]` → real address
- `[Tu Localidad], [Provincia]` → real location
- Instagram / Facebook / TikTok links → real social media URLs
