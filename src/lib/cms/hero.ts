import { z } from "zod";

import { HEADLINE_MAX_LENGTH, HEADLINE_STYLES } from "./headline";

function isSafeHref(value: string) {
  if (/\s/.test(value)) return false;
  if (/^#[A-Za-z][\w-]*$/.test(value)) return true;
  if (/^\/(?![/\\])/.test(value)) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

const text = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} can't be blank.`)
    .max(max, `${label} must be at most ${max} characters.`);

const href = (label: string) =>
  z
    .string()
    .trim()
    .max(2048, `${label} is too long.`)
    .refine(isSafeHref, `${label} must be a #section, a /path or an https:// URL.`);

const heroFields = {
  eyebrow: text("Eyebrow", 80),
  headline: z
    .array(
      z
        .object({
          text: z.string().min(1).max(HEADLINE_MAX_LENGTH),
          style: z.enum(HEADLINE_STYLES),
        })
        .strict(),
    )
    .min(1)
    .max(20),
  intro: text("Intro", 400),
  primaryLabel: text("Primary button label", 40),
  primaryHref: href("Primary button link"),
  secondaryLabel: text("Secondary button label", 40),
  secondaryHref: href("Secondary button link"),
};

export const HERO_FIELD_KEYS = Object.keys(heroFields) as (keyof typeof heroFields)[];

export const heroSchema = z.object(heroFields).partial().strict();

export type HeroContent = z.infer<typeof heroSchema>;

// Each field is validated on its own so one bad value only falls back that field.
export function resolveHero(raw: unknown): HeroContent {
  const source = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const hero: Record<string, unknown> = {};
  for (const key of HERO_FIELD_KEYS) {
    const parsed = heroFields[key].safeParse(source[key]);
    if (parsed.success) hero[key] = parsed.data;
  }
  return hero as HeroContent;
}
