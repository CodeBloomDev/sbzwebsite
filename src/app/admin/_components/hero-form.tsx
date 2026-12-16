"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  HEADLINE_MAX_LENGTH,
  parseHeadline,
  restyleHeadline,
  type HeadlineStyle,
} from "@/lib/cms/headline";
import { cn } from "@/lib/utils";
import { HeadlineSegments } from "@/lib/cms/headline-view";
import type { HERO_FIELD_KEYS } from "@/lib/cms/hero";

import { saveHeroAction } from "../_actions/cms";
import { ActionForm } from "./action-form";
import { Field } from "./fields";

export type HeroFormValues = Record<(typeof HERO_FIELD_KEYS)[number], string>;

const BLANK_HINT = "Leave empty to hide it on the site.";

const COLOR_BUTTONS: { style: HeadlineStyle; label: string; swatch: string }[] = [
  { style: "gold", label: "Gold", swatch: "border-transparent bg-[color:var(--brand-gold)]" },
  { style: "red", label: "Red", swatch: "border-transparent bg-[color:var(--brand-red)]" },
  { style: "plain", label: "No color", swatch: "bg-background" },
];

export function HeroForm({ initial }: { initial: HeroFormValues }) {
  const [headline, setHeadline] = useState(initial.headline);
  const [colorNotice, setColorNotice] = useState("");
  const headlineRef = useRef<HTMLInputElement>(null);
  const preview = headline.trim() ? parseHeadline(headline) : null;

  function applyColor(style: HeadlineStyle) {
    const input = headlineRef.current;
    const start = input?.selectionStart ?? 0;
    const end = input?.selectionEnd ?? 0;
    if (start === end) {
      setColorNotice(
        headline ? "Select some words in the headline first." : "Type a headline first.",
      );
      input?.focus();
      return;
    }
    const next = restyleHeadline(headline, start, end, style);
    if (next === null) {
      setColorNotice("Fix the headline error below first.");
      return;
    }
    setColorNotice("");
    setHeadline(next);
    input?.focus();
  }

  return (
    <ActionForm
      action={saveHeroAction}
      submitLabel="Save hero"
      successMessage="Hero saved. The homepage now shows your changes."
    >
      <Field
        id="eyebrow"
        label="Eyebrow"
        defaultValue={initial.eyebrow}
        maxLength={80}
        hint={BLANK_HINT}
      />

      <div className="space-y-2">
        <Field
          ref={headlineRef}
          id="headline"
          label="Headline"
          value={headline}
          onChange={(event) => {
            setHeadline(event.target.value);
            setColorNotice("");
          }}
          maxLength={HEADLINE_MAX_LENGTH * 2}
          hint="Select words in the headline, then pick a color. Red is also underlined."
        />
        <div
          className="flex flex-wrap items-center gap-2"
          role="toolbar"
          aria-label="Headline color"
        >
          {COLOR_BUTTONS.map(({ style, label, swatch }) => (
            <Button
              key={style}
              type="button"
              variant="outline"
              size="sm"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => applyColor(style)}
            >
              <span className={cn("h-3 w-3 rounded-full border", swatch)} aria-hidden />
              {label}
            </Button>
          ))}
          {colorNotice && <span className="text-xs text-muted-foreground">{colorNotice}</span>}
        </div>
        {preview && (
          <div className="rounded-md bg-ink px-5 py-6" aria-live="polite">
            <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/50">Preview</p>
            {preview.ok ? (
              <p className="font-display text-3xl leading-[1.15] text-white text-balance">
                <HeadlineSegments segments={preview.segments} />
              </p>
            ) : (
              <p role="alert" className="text-sm text-[color:var(--brand-red)]">
                {preview.error}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="intro">Intro paragraph</Label>
        <Textarea id="intro" name="intro" rows={4} defaultValue={initial.intro} maxLength={400} />
        <p className="text-xs text-muted-foreground">{BLANK_HINT}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="primaryLabel"
          label="Primary button"
          defaultValue={initial.primaryLabel}
          maxLength={40}
          hint="Leave empty to hide this button."
        />
        <Field
          id="primaryHref"
          label="Primary button link"
          defaultValue={initial.primaryHref}
          hint="#section, /path or https:// URL."
        />
        <Field
          id="secondaryLabel"
          label="Secondary button"
          defaultValue={initial.secondaryLabel}
          maxLength={40}
          hint="Leave empty to hide this button."
        />
        <Field
          id="secondaryHref"
          label="Secondary button link"
          defaultValue={initial.secondaryHref}
          hint="#section, /path or https:// URL."
        />
      </div>
    </ActionForm>
  );
}
