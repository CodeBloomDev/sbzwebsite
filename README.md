# shaheb-bazaar

Shaheb Bazaar L.L.C-FZ website — Next.js 16 (App Router, TypeScript), Tailwind CSS v4, shadcn/ui.
Migrated from the original Lovable export (Vite + TanStack Start). Content, images and styles are unchanged.

## Run

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build && npm run start
npm run lint
npm test        # browser tests; set CHROMIUM_PATH or run: npx playwright install chromium
```

The public pages need no environment variables. The admin panel (`/admin`) needs a MySQL database and these
variables in `.env.local`:

- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (optional: `DB_PORT`, `DB_CONNECTION_LIMIT`)
- `ADMIN_SETUP_TOKEN`, only to create the first admin at `/admin/setup`

A production build without `DB_HOST` answers every `/admin` address with "page not found". This is temporary: see
"Temporary measures" in `AGENTS.md`.

See `docs/KNOWLEDGE_BASE.md` for the database setup and the production settings.

## Structure

- `src/app/layout.tsx` — root layout + site metadata (was `src/routes/__root.tsx`)
- `src/app/(site)/layout.tsx` — header and footer shared by the public pages
- `src/app/(site)/page.tsx` — `/` (was `src/routes/index.tsx`)
- `src/app/(site)/about/page.tsx`, `src/app/(site)/contact/page.tsx`, `src/app/(site)/products/page.tsx` — public pages
- `src/components/header.tsx`, `src/components/footer.tsx` — shared header and footer
- `src/components/network-map/` — world map shared by the home and About pages
- `src/app/opengraph-image.png` — picture shown when a link to the site is shared
- `src/lib/products.ts`, `src/lib/company.ts` — product list and company contact details
- `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx` — 404 / error pages
- `src/styles.css` — Tailwind entry + design tokens (unchanged)
- `docs/` — company profile PDFs
