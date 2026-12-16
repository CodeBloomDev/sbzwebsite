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

See `docs/KNOWLEDGE_BASE.md` for the database setup and the production settings.

## Structure

- `src/app/layout.tsx` — root layout + site metadata (was `src/routes/__root.tsx`)
- `src/app/page.tsx` — `/` (was `src/routes/index.tsx`)
- `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/products/page.tsx` — public pages
- `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx` — 404 / error pages
- `src/styles.css` — Tailwind entry + design tokens (unchanged)
- `docs/` — company profile PDFs
