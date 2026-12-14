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
