# Backend and CMS Knowledge Base

## Project layout

| Path | Responsibility |
| --- | --- |
| `src/app/` | App Router. Preserve existing public routes, JSX, layout, CSS, and copy. |
| `src/app/(site)/` | Public pages and their shared header and footer. The folder name is not part of the URL. |
| `src/lib/products.ts`, `src/lib/company.ts` | Static product list and company contact details. |
| `src/proxy.ts` | Temporary `/admin` block. See "Temporary measures" in `AGENTS.md`. |
| `src/components/`, `src/assets/`, `src/styles.css`, `public/` | Existing UI and bundled assets. Reserve `public/uploads/` for local CMS uploads. |
| `src/app/admin/` | Planned admin CMS routes and CMS Server Actions. |
| `src/app/api/` | Planned route handlers. Protected admin handlers live below `api/admin/`. |
| `src/lib/repositories/` | Planned server-only database queries and transactions. |
| `src/lib/db.ts`, `src/lib/storage.ts` | Existing MySQL pool and filesystem adapter. |
| `sql/schema.sql` | Baseline schema. Keep subsequent schema changes versioned in `sql/`. |
| `server.js`, `next.config.ts` | Passenger entry point and Next.js configuration. |

Resolve `@/` imports from `src/`. Use the Node.js runtime for modules that access MySQL or the filesystem.

## Local and cPanel environments

| Setting | Local development | cPanel Passenger |
| --- | --- | --- |
| Runtime | `npm run dev` from the project root | `NODE_ENV=production` with `server.js` as the startup file |
| Env source | Create `.env.local` with the variables below | Set application env vars in cPanel or create `.env.production` with the variables below |
| `DB_HOST`, `DB_PORT` | Local MySQL host and port | Host and port supplied by the provider |
| `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Local app credentials and schema | Assigned database and user, including account prefixes if required |
| `DB_CONNECTION_LIMIT` | Defaults to 3 per process | Budget across all Passenger workers and other clients against the host limit |
| `UPLOAD_DIR` | `./public/uploads` | Absolute path outside the release, such as `/home/username/public_html/uploads` |
| `UPLOAD_BASE_URL` | `/uploads` | `/uploads`, served by Apache from the configured uploads directory |
| `ADMIN_SETUP_TOKEN` | Random value, 24+ characters | Same. Enables `/admin/setup` only while `users` is empty. Remove it after creating the first admin |

Use a supported Node.js LTS version accepted by the installed Next.js package. Install from the tracked npm lockfile with `npm ci` and build with `npm run build`. Keep the app root and its secrets outside the public document root. Configure `server.js` as the startup file. It reads `process.env.PORT` for direct invocation and Passenger manages socket binding for deployed requests. Keep `images.unoptimized` enabled and deploy the same code in both environments. [cPanel Node.js setup](https://docs.cpanel.net/knowledge-base/web-services/how-to-install-a-node.js-application/) · [Passenger port binding](https://www.phusionpassenger.com/docs/advanced_guides/in_depth/node/reverse_port_binding.html)

Apply `sql/schema.sql` and then each numbered migration in `sql/` in order to the selected database with a deployment account. Give the runtime database account only the privileges its queries need. Keep credentials out of Git and logs. Serve production over HTTPS. Use HTTPS-enabled local testing for secure session cookies.

Create the production upload directory with app write access and Apache read access. Keep uploads out of release cleanup. Disable script execution and directory listing there. Verify a file written by the app is returned over HTTPS at its stored URL. Back up the database and upload directory together.

## Database conventions

- Use InnoDB, `utf8mb4`, snake_case names, unsigned integer primary keys, and explicit foreign keys. Follow the timestamp defaults in the baseline schema.
- `users` stores unique email addresses, password hashes, and roles. Store passwords using a password hashing algorithm such as Argon2id. `src/lib/auth/password.ts` uses built-in `scrypt` so no native module is needed on cPanel. Roles are `admin` and `member` (`sql/002_auth.sql` migrates the former `editor` role). Admins can do everything. Members can use every admin module except user and role management, which `canManageUsers` in `src/lib/auth/roles.ts` gates.
- `sessions` stores the SHA-256 of each session token, its user, and its expiry. The raw token exists only in the `sb_session` cookie, scoped to `/admin`. Deleting a user cascades to their sessions. Password resets sign the user out everywhere.
- `media` stores the generated filename, relative URL, MIME type, byte length, optional alt text, and uploader ID. Never place file bytes in a database column.
- `cms_pages` has a unique slug. `cms_sections` has a unique `(page_id, section_key)`, typed application-level JSON content, and an optional media reference. The foreign key blocks deletion of media still referenced by a section.
- Validate JSON shapes on writes and reads. Use prepared queries with bound values. Acquire and release one pool connection for a transaction and roll it back on failure.
- Treat database writes and file writes as separate failure domains. If a newly uploaded file cannot be recorded, remove it and surface cleanup failures. Coordinate media deletion with reference checks and retain the generated filename for a retry if filesystem cleanup fails.

## CMS fallback patterns

1. Read the target public file and identify the exact existing slot and fallback literal or asset. Wire only the requested slot.
2. Fetch and validate the section server-side. Use stable keys based on existing section IDs where appropriate, such as `top`, `about`, `products`, `reach`, `machinery`, and `contact`.
3. Resolve each field independently. For text, use the exact static copy when the CMS value is missing, null, empty, whitespace-only, or the wrong type. For media, use the existing static asset when the reference or URL is missing or invalid. Treat an empty collection as the existing static collection and preserve valid values such as `0` and `false`.
4. Pass resolved values into the existing JSX without changing its element structure, classes, layout, or animations. Render CMS text as text. If a public CMS read fails, log the internal error server-side and render the existing fallback.
5. Inspect the route's existing caching before wiring data. Verify the public page with empty CMS data and with a valid override. Test that both render correctly and that a CMS edit becomes visible through the chosen revalidation path.

## CMS upload policy

The CMS allowlist is `jpg`, `jpeg`, `png`, `webp`, and `pdf`. Require agreement between extension, declared MIME type, and content signature. Normalize JPEG storage to `.jpg` if desired. Keep the existing 10 MiB cap unless the feature explicitly changes it and coordinate request limits with Apache. Store uploads under UUID names. Check the generated filename before deletion and serve allowed file types with accurate content types and `X-Content-Type-Options: nosniff`. Serve uploaded PDFs as downloads.

The foundation's current storage helper accepts GIF and lacks PDF support and original-extension checks. Align it with this policy before exposing CMS upload endpoints. CMS content routes are future wiring. Authentication, sessions, and user management live under `src/app/admin/` with repositories in `src/lib/repositories/`.

### Planned: optimize uploaded images

Not built yet. Build it together with the CMS upload feature.

- When a user uploads a JPG, PNG, or WebP, validate it, resize it to a sensible maximum width, convert it to WebP, and store only the optimized file. Leave PDFs unchanged.
- Put this in `src/lib/storage.ts`, so every upload passes through it.
- Vercel does not keep files written to its disk. Uploads there need external storage.
- The six current product and hero photos stay as they are until then. Resizing them and converting them to WebP reduced the total from 1,026 KB to 390 KB in a test.
