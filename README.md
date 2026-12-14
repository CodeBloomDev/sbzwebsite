# shaheb-bazaar

Shaheb Bazaar L.L.C-FZ website — Next.js 16 (App Router, TypeScript), Tailwind CSS v4, shadcn/ui.
Migrated from the original Lovable export (Vite + TanStack Start). Content, images and styles are unchanged.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run start
npm run lint
```

No environment variables are required.

## Structure

- `src/app/layout.tsx` — root layout + site metadata (was `src/routes/__root.tsx`)
- `src/app/page.tsx` — `/` (was `src/routes/index.tsx`)
- `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx` — 404 / error pages
- `src/app/providers.tsx` — React Query provider
- `src/lib/api/example.functions.ts` — example Server Action (was a TanStack `createServerFn`)
- `src/styles.css` — Tailwind entry + design tokens (unchanged)
- `docs/` — company profile PDFs

## Logo note

The header/footer logo URL comes from `src/assets/sb-logo.png.asset.json`
(`/__l5e/assets-v1/bd93f047-3b06-46df-912e-88b52ef77bf1/sb-logo.png`). That file lives on
Lovable's asset CDN and was not included in the code export, so it 404s outside Lovable hosting
(in the original app too). To serve it here, download `sb-logo.png` from the Lovable project and save it,
unchanged, at `public/__l5e/assets-v1/bd93f047-3b06-46df-912e-88b52ef77bf1/sb-logo.png`.
