import type { ReactNode } from "react";

import { requirePageUser } from "@/lib/auth/session";

import { CmsNav } from "../../_components/cms-nav";

export default async function ContentLayout({ children }: { children: ReactNode }) {
  await requirePageUser();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Content management</h1>
        <p className="text-sm text-muted-foreground">
          Choose a page, then pick a section to manage its content.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-[200px_1fr]">
        <aside className="md:sticky md:top-6 md:self-start">
          <CmsNav />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
