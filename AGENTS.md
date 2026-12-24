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
- **2026-12-24, Arnab's instructions:** The header's "Request a Quote" button opens the Contact page. The navigation is Home, About, Products, and it marks the current page and the link being pointed at. The home page's "Supply Chain Solutions" section shows the same map component as the About page. The home page's "Who We Are" section is replaced by a band with two highlights and a link to the About page.
- **2026-12-24, change:** Added `NavLink` (red line for the current page, gold line on hover) and `ContactLink` in `src/components/`. "Request a Quote" on product cards and "Start a conversation" still open the popup. Moved the map, its projection and its styles from `about/` to `src/components/network-map/`. `NetworkMap` has a `cream` and a `red` tone and sizes itself by its container, so edit pins there once for both pages. It replaces the numbered trade routes on the home page. Added `highlights.tsx`, whose text is shortened from the "Who We Are" copy, and gave `ShowMoreLink` a `label`. `AboutSection` is now used only on `/about` and lives in that folder. Header tests are in `tests/header.spec.ts` and map tests in `tests/network-map.spec.ts`.
- **2026-12-24, Arnab's instruction:** Remove the highlights band from the home page. The hero links to the About page instead, with its buttons in this order: About Us, Our Products, Talk to Us. The About Us button is brand gold.
- **2026-12-24, change:** Deleted `highlights.tsx` and the `label` of `ShowMoreLink`, which only the band used. "Talk to Us" replaces "Talk to Supply Chain" and still goes to the contact section of the home page. The gold button has dark text because white on brand gold is hard to read.
- **2026-12-24, Arnab's instruction:** The company stamp on the About page stays at least 95% inside its box.
- **2026-12-24, change:** The stamp now sits inside its own cell in `company-record.tsx`, slightly smaller, and hangs over the bottom edge by under 5%. A test in `tests/about.spec.ts` checks this at six widths.
- **2026-12-24, Arnab's instruction:** Turn the home page's contact section into a minimalist call to action, and build a proper corporate footer.
- **2026-12-24, change:** `ContactCta` in `src/app/(site)/contact-cta.tsx` replaces `ContactSection`: the same headline and "Start a conversation" button, without the card. It keeps `id="contact"`, which the hero and machinery buttons point to. The footer is dark, uses the full logo, and lists page links, product categories (taken from `src/lib/products.ts`) and the contact details on every public page. Split `storefront.tsx` into `header.tsx` and `footer.tsx`, and moved `OfficeDetails` to the `contact/` folder, the only place that uses it. Footer tests are in `tests/footer.spec.ts`. The footer has no legal links, license number or social links because the client has not supplied any.
- **2026-12-24, Arnab's instructions:** Do not make the footer black. Make it red.
- **2026-12-24, change:** The footer is brand red with white text and an all-white logo, because the logo's red and gold are hard to see on red. Keep its text at 90% white or more, so that it stays readable.
- **2026-12-24, Arnab's instruction:** Put a call to action on the About page with two buttons: See all products and Start a conversation.
- **2026-12-24, change:** The About page ends with the home page's `ContactCta`, now in `src/components/contact-cta.tsx`. Its `withProducts` option adds the outlined "See all products" button. The home page keeps one button.
- **2026-12-24, Arnab's instruction:** The "Request a Quote" popup needs a second button that opens the full Contact page.
- **2026-12-24, change:** Added an outlined "Open full contact page" button below the form. The popup is one shared component, so "Start a conversation" shows it too. Text typed in the popup does not carry over. The outlined style is `outlineButton` in `contact-link.tsx`, also used by `ContactCta`.
- **2026-12-24, Arnab's instruction:** Turn the map on the About page into the backdrop of its hero.
- **2026-12-24, change:** `about-hero.tsx` replaces the plain title block and the "Our Network" section. The title, quote and gold line are kept and sit over South America and the ocean, where the map has no pins. On phones they follow the map. A test in `tests/network-map.spec.ts` checks at seven widths that no map label touches the title or the quote, so run it after moving a pin or changing the title. `NetworkMap` has a `drawOnLoad` option because this map is in view before any scrolling. "Our Network" is now the list's name for screen readers. The pins are in `network-map/locations.ts`.
- **2026-12-24, Arnab's instruction:** The map in the About hero takes 70% of the width, on the right. The title "About Shaheb Bazaar L.L.C-FZ" stands in the gap on the left.
- **2026-12-24, change:** Did this from 768px up. The quote stays under the title, and the gold line closes the hero. The map stops growing at 84rem (70% of a 1920px screen), so that the title keeps its room on wider screens. Phones still show the map first and the title below it.
- **2026-12-24, Arnab's instruction:** Leave a reasonable gap between the map in the About hero and the gold line below it. The first version (56px) was too much, so it was halved.
- **2026-12-24, change:** The map has 28px of space above and below it on desktop and 20px on tablets. On phones it has 12px above it.
