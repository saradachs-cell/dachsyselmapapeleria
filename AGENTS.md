# AGENTS.md

Project overview for AI agents and developers working on this codebase.

## Project Overview

**Dachs & Selma** is a pre-launch landing page for a bookstore and stationery shop opening August 2026. It is a marketing site with no e-commerce functionality.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom properties + inline styles |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx       # Root layout: Google Fonts, lang="es", page title/meta
    index.tsx        # Main landing page (all sections as co-located components)
  styles.css         # Tailwind import + CSS custom properties (color tokens)
public/              # Static assets (favicon, placeholder image)
netlify.toml         # Netlify build config
vite.config.ts       # Vite + TanStack Start + Tailwind plugins
tsconfig.json        # TypeScript: ES2022, strict, @/* alias for src/*
```

## Architecture Decisions

### Single-page layout
All sections (Header, Hero, Reservations, About, Services, Footer) live in `src/routes/index.tsx` as co-located components. There is no separate component directory because the entire site is one page with no shared UI between routes.

### Styling approach
CSS custom properties (`--green-dark`, `--blue-dark`, etc.) are declared in `styles.css` and consumed via inline styles in components. Tailwind utilities are used for responsive helpers (`hidden md:flex`). This keeps design tokens centralised while avoiding class name collisions.

### No product catalog
The original template's `src/data/products.ts` and `src/routes/products/` are unused by this site but left in place. They can be safely removed.

## Coding Conventions

- **Components**: PascalCase, co-located in the route file if page-specific
- **Hover interactions**: Managed via `onMouseEnter`/`onMouseLeave` on inline styles
- **Spanish language**: All user-visible text is in Spanish; `lang="es"` is set on `<html>`
- **TypeScript**: Strict mode, `@/` path alias for `src/*`

## Placeholder Values to Update Before Launch

All in `src/routes/index.tsx`:

- Google Form URL: `https://forms.gle/tuformulario`
- WhatsApp number: `34XXXXXXXXX`
- Email: `hola@dachsyselma.com`
- Physical address fields: `[Tu Calle]`, `[Número]`, `[Tu Localidad]`, `[Provincia]`
- Social media links (Instagram, Facebook, TikTok)

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
netlify dev      # Dev server with Netlify feature emulation (port 8888)
```

## File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` — Root layout wrapping all pages
- `index.tsx` — Route for `/`
- `api.*.ts` — Server API endpoints
