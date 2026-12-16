import type { Metadata } from "next";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { requirePageUser } from "@/lib/auth/session";
import { formatHeadline } from "@/lib/cms/headline";
import { resolveHero, type HeroContent } from "@/lib/cms/hero";
import { HOME_SECTIONS, isHomeSectionKey } from "@/lib/cms/home-sections";
import { getSectionContent } from "@/lib/repositories/cms";

import { HeroForm } from "../../../_components/hero-form";
import { SectionTabs } from "../../../_components/section-tabs";

export const metadata: Metadata = { title: "Home page" };

export default async function HomeContentPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await requirePageUser();
  const { section } = await searchParams;
  const active = isHomeSectionKey(section) ? section : HOME_SECTIONS[0].key;

  let hero: HeroContent = {};
  let heroLoadFailed = false;
  try {
    hero = resolveHero(await getSectionContent("home", "top"));
  } catch (error) {
    console.error("Load hero content failed", error);
    heroLoadFailed = true;
  }

  const heroPanel = (
    <div className="space-y-4">
      {heroLoadFailed && (
        <Alert variant="destructive">
          <AlertDescription>
            Saved hero content couldn&apos;t be loaded. Saving now replaces it.
          </AlertDescription>
        </Alert>
      )}
      <HeroForm
        initial={{
          eyebrow: hero.eyebrow ?? "",
          headline: hero.headline ? formatHeadline(hero.headline) : "",
          intro: hero.intro ?? "",
          primaryLabel: hero.primaryLabel ?? "",
          primaryHref: hero.primaryHref ?? "",
          secondaryLabel: hero.secondaryLabel ?? "",
          secondaryHref: hero.secondaryHref ?? "",
        }}
      />
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Home page</h2>
        <p className="text-sm text-muted-foreground">
          {HOME_SECTIONS.length} sections, in the order they appear on the site.
        </p>
      </div>
      <SectionTabs sections={HOME_SECTIONS} active={active} panels={{ top: heroPanel }} />
    </div>
  );
}
