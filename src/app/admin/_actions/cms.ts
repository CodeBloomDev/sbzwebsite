"use server";

import { revalidatePath } from "next/cache";

import { fail, ok, type ActionResult } from "@/lib/action-result";
import { firstIssue } from "@/lib/auth/schemas";
import { authorizeAction } from "@/lib/auth/session";
import { parseHeadline } from "@/lib/cms/headline";
import { HERO_FIELD_KEYS, heroSchema } from "@/lib/cms/hero";
import { upsertSectionContent } from "@/lib/repositories/cms";

const UNAVAILABLE = "The change could not be saved. Try again later.";

export async function saveHeroAction(
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const auth = await authorizeAction();
  if (!auth.user) return fail(auth.error);

  // Blank fields are left out so the site keeps its built-in text for them.
  const content: Record<string, unknown> = {};
  for (const key of HERO_FIELD_KEYS) {
    const value = formData.get(key);
    if (typeof value !== "string" || !value.trim()) continue;
    if (key === "headline") {
      const headline = parseHeadline(value.trim());
      if (!headline.ok) return fail(headline.error);
      content.headline = headline.segments;
    } else {
      content[key] = value;
    }
  }

  const parsed = heroSchema.safeParse(content);
  if (!parsed.success) return fail(firstIssue(parsed.error));
  if (parsed.data.primaryLabel && !parsed.data.primaryHref) {
    return fail("Add a link for the primary button, or leave its label empty.");
  }
  if (parsed.data.secondaryLabel && !parsed.data.secondaryHref) {
    return fail("Add a link for the secondary button, or leave its label empty.");
  }

  try {
    await upsertSectionContent("home", "top", parsed.data);
  } catch (error) {
    console.error("Save hero failed", error);
    return fail(UNAVAILABLE);
  }

  revalidatePath("/");
  revalidatePath("/admin/content/home");
  return ok(null);
}
