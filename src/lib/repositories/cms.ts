import "server-only";

import type { RowDataPacket } from "mysql2/promise";

import { getDb } from "@/lib/db";

type ContentRow = RowDataPacket & { content: unknown };

// MySQL returns JSON columns parsed; MariaDB stores JSON as LONGTEXT and returns a string.
export async function getSectionContent(pageSlug: string, sectionKey: string) {
  const [rows] = await getDb().execute<ContentRow[]>(
    `SELECT s.content FROM cms_sections s
     JOIN cms_pages p ON p.id = s.page_id
     WHERE p.slug = ? AND s.section_key = ?`,
    [pageSlug, sectionKey],
  );
  const content = rows[0]?.content;
  if (content === undefined) return null;
  return typeof content === "string" ? (JSON.parse(content) as unknown) : content;
}

export async function upsertSectionContent(pageSlug: string, sectionKey: string, content: object) {
  const db = getDb();
  await db.execute(
    "INSERT INTO cms_pages (slug) VALUES (?) ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP",
    [pageSlug],
  );
  await db.execute(
    `INSERT INTO cms_sections (page_id, section_key, content)
     SELECT id, ?, ? FROM cms_pages WHERE slug = ?
     ON DUPLICATE KEY UPDATE content = VALUES(content)`,
    [sectionKey, JSON.stringify(content), pageSlug],
  );
}
