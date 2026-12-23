# Repository Governance

## Every-Turn Execution Protocol

Run this gate on **every single prompt**. Complete steps 1–3 before creating or editing any file. Complete step 4 after changes and before replying. Apply steps 1–3 to read-only turns as well and report the audit as inapplicable if there are no changes.

1. **Rule acknowledgment and scope check.** State the affected layers from `public UI`, `admin CMS`, `API`, `repository`, `storage`, and `db`, or state that the prompt affects repository governance only. Confirm that existing public UI layout, CSS, and copy will be preserved.
2. **Inspect first.** Read the current contents of every existing file before changing it. Inspect callers and affected public components before wiring them. Only wire a public CMS slot explicitly requested by the user. Preserve 100% of existing JSX structure, Tailwind/CSS classes, layout, animations, and static copy. Use the exact existing static value when CMS data is missing, null, empty, or invalid. Keep backend changes additive within `src/lib/`, `src/app/api/`, `src/app/admin/`, and `sql/`. Limit root configuration edits to the requested task.
3. **Architecture and security gate.**
   - **SQL.** Keep all runtime SQL in server-only `src/lib/repositories/*.ts`. Use `mysql2/promise` with parameterized `?` placeholders. Map dynamic identifiers to fixed allowlisted SQL. Keep schema DDL in `sql/`. UI components receive data through server-side repository calls or props and contain no SQL. Keep route handlers and Server Actions thin. Validate inputs, verify authorization, call the repository, and return `{ success, data, error }`. Use appropriate HTTP statuses for route handlers and keep internal errors out of responses.
   - **Auth.** Store session tokens in `httpOnly`, `secure`, `sameSite: 'lax'` cookies. Re-verify the session and admin role inside every protected `/api/admin/**` handler and CMS Server Action. Middleware may provide an early check. Enforce authorization again at the operation boundary before database or storage access. Place sign-in outside the protected admin API namespace and validate credentials before issuing a session.
   - **Storage.** Read `UPLOAD_DIR` and `UPLOAD_BASE_URL` at runtime from `process.env` in `src/lib/storage.ts`. Configure `./public/uploads` locally and the external cPanel document-root uploads directory in production. Validate the file signature, declared MIME type, and extension against the CMS allowlist `jpg`, `jpeg`, `png`, `webp`, `pdf`. Enforce a maximum file size, sanitize original names with `path.basename`, and generate disk filenames with `crypto.randomUUID()`. Validate generated filenames before deletion. Store only URLs and metadata in MySQL.
   - **cPanel parity.** Use one lazy `globalThis` MySQL pool per process in `src/lib/db.ts`. Retain `images: { unoptimized: true }` in `next.config.ts` and a Passenger-compatible `server.js` that honors `process.env.PORT`. Keep environment-specific paths, URLs, and credentials in server runtime config. Never use `NEXT_PUBLIC_` for server paths or credentials.
4. **Post-change self-audit.** Inspect the diff, run checks relevant to the changed layers, and explicitly report each item. Verify that (a) existing public UI and copy are untouched, (b) all runtime SQL is parameterized, (c) protected endpoints and actions check authorization, and (d) application code contains no hardcoded local or cPanel paths. Report inapplicable or unverified items explicitly.

Read [the knowledge base](docs/KNOWLEDGE_BASE.md) before changes to deployment, database, storage, authentication, or CMS slots. Read the relevant installed Next.js guide before writing code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Temporary measures

Remove each item when its condition is met, then delete its entry here.

- **`/admin` is hidden on hosts without a database** (added 2026-12-16 on Arnab's instruction).
  - **What:** `src/proxy.ts` answers `/admin` and everything below it with "page not found" when a production build runs without `DB_HOST`. Development and hosts with `DB_HOST` set are not affected.
  - **Why:** The admin panel is unfinished, and `/admin/login` and `/admin/setup` returned error 500 without a database. This is not a security control: the panel's own session and role checks still apply.
  - **Remove when:** The admin panel goes live with its database.
  - **How:** Delete `src/proxy.ts` and `tests/admin-block.spec.ts`, the note in `README.md`, and the row in `docs/KNOWLEDGE_BASE.md`. If `src/proxy.ts` has gained other code by then, remove only this check.

## Instruction and change log

- **2026-12-16, Arnab's instructions:** The home page shows the first three catalog products with the same `ProductCard` as `/products`, plus a round "Show more" arrow to the right. The popup contact form is one reusable component (`ContactFormButton` in `src/components/contact-form.tsx`), and the name of the button that opens it is the popup header.
- **2026-12-16, change:** Implemented both. "Start a conversation" now opens the popup instead of an email link. The form is still a preview and sends nothing.
- **2026-12-16, Arnab's instruction:** Make an About page and a dedicated Contact page.
- **2026-12-16, change:** Added `/about` and replaced the `/contact` redirect with a page. Both share `AboutSection` and `ContactSection` with the home page, and the header links point to them. Tightened the contact card's spacing on phones to stop sideways scrolling.
- **2026-12-16, Arnab's instruction:** Clean up the repository: remove unused code and packages, keep one lockfile, correct the README, and run checks before each deploy.
- **2026-12-16, change:** Removed unused UI components, Lovable and React Query leftovers, and 33 packages. Restore a removed UI component with `npx shadcn add <name>`.
- **2026-12-16, Arnab's instructions:** The popup form stays a client preview for now. Product data, markets and silica copy wait for client input. Do not touch the admin panel, the `zod` version or the `boom` script: they belong to a teammate's work and setup.
- **2026-12-16, change:** Product menu and menu card links use `Link`. Restored `pnpm-lock.yaml` because a teammate uses pnpm. Update both lockfiles when packages change.
- **2026-12-16, Arnab's instruction:** The site is published on Vercel, not GitHub Pages. Remove the GitHub Pages setup.
- **2026-12-16, change:** Removed the GitHub Pages workflow. It was the only automated lint and test run, so run `npm run lint`, `npm run typecheck` and `npm test` before pushing.
- **2026-12-16, Arnab's instructions:** Make the gap between the S and the B in the logo even. Hide `/admin` until it is ready and record how to undo it. Optimize images automatically at upload when the CMS is built, and leave the current photos alone until then. Use the logo on cream as the share picture. Apply the approved audit fixes below.
- **2026-12-16, change:** Corrected the logo SVGs, the tab icon and the PNG exports (16-unit gap). `src/app/icon.svg` is a copy of `shaheb-bazaar_mark.svg`, so change both together. Added the `/admin` block and the share picture. Moved the public pages into `src/app/(site)/` with one shared header and footer, and the product and company data into `src/lib/`. Added `ShowMoreLink`. Fonts now come from the site itself through `next/font`. Card photos load only when needed. Closing a card's popup returns focus to its button. Corrected two Contact texts, simplified card links to `/products#id`, made the browser tests wait for React before clicking, which stopped random failures, and deleted three unused files.
- **2026-12-16, Arnab's instruction:** Split the files that are longer than 110 lines.
- **2026-12-16, change:** Split the home page, product catalog, Products menu and browser tests by job. Nothing visible changed. Tests import `test` and `expect` from `tests/fixtures.ts`, which waits until a page is ready. Left long on purpose: `src/lib/repositories/users.ts` and `src/app/admin/_actions/users.ts` (a teammate's admin panel) and `src/components/ui/select.tsx` (standard shadcn file).
- **2026-12-20, Arnab's instruction:** Fonts: paragraph and master text Tinos Regular 400; hero and headings Tinos Bold 700.
- **2026-12-20, change:** Replaced Cormorant Garamond and Inter with Tinos (400, 700) in `src/app/layout.tsx`. Both `--font-display` and `--font-sans` in `src/styles.css` point to it, and `h1`–`h4` are bold.
- **2026-12-24, Arnab's instructions:** Redesign the About page. Keep the original hero (title, quote and gold line). Show "Our Network" on a normal world map with north at the top and no circles around Dubai.
- **2026-12-24, change:** Rebuilt `/about` below the hero. `network.tsx` places the pins by latitude and longitude through `projection.ts`, which must match `src/assets/world-map.svg` (Natural Earth 110m, Miller projection). To move a pin, change its coordinates. Routes draw on scroll with CSS only, and stay still when the visitor prefers reduced motion. `supply.tsx` shows photos that link to the catalog, and `company-record.tsx` lays out the company facts like a shipping document. The first `AboutSection` paragraph is larger on `/about` only. Moved the About tests to `tests/about.spec.ts`.
