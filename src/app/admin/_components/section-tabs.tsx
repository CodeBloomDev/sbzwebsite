"use client";

import { ExternalLink } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { HomeSection } from "@/lib/cms/home-sections";

export function SectionTabs({
  sections,
  active,
  panels = {},
}: {
  sections: readonly HomeSection[];
  active: HomeSection["key"];
  panels?: Partial<Record<HomeSection["key"], ReactNode>>;
}) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Tabs
      defaultValue={active}
      onValueChange={(value) => router.replace(`${pathname}?section=${value}`, { scroll: false })}
      className="space-y-4"
    >
      <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-background p-1 shadow-sm ring-1 ring-border">
        {sections.map((section) => (
          <TabsTrigger
            key={section.key}
            value={section.key}
            className="px-4 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            {section.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {sections.map((section) => (
        <TabsContent key={section.key} value={section.key}>
          <Card>
            <CardHeader className="flex-row items-start justify-between gap-4 space-y-0">
              <div className="space-y-1.5">
                <CardTitle className="flex items-center gap-2">
                  {section.label}
                  <Badge variant="outline" className="font-mono text-xs font-normal">
                    #{section.key}
                  </Badge>
                </CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </div>
              <a
                href={`/#${section.key}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                View on site <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </CardHeader>
            <CardContent className="space-y-4">
              {panels[section.key] ?? (
                <>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {section.fields.map((field) => (
                      <li
                        key={field}
                        className="rounded-md border border-dashed px-3 py-2 text-sm text-muted-foreground"
                      >
                        {field}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted-foreground">
                    Editing for this section isn&apos;t connected yet. The site shows its current
                    built-in content.
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
