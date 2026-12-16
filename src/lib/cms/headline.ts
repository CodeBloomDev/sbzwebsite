export const HEADLINE_STYLES = ["plain", "gold", "red"] as const;

export type HeadlineStyle = (typeof HEADLINE_STYLES)[number];
export type HeadlineSegment = { text: string; style: HeadlineStyle };

export const HEADLINE_MAX_LENGTH = 200;

const MARKER = /\[(\/?)([a-z]+)\]/g;
const SCOPED_STYLES = new Set<string>(["gold", "red"]);

export type ParsedHeadline =
  { ok: true; segments: HeadlineSegment[] } | { ok: false; error: string };

export function parseHeadline(input: string): ParsedHeadline {
  const segments: HeadlineSegment[] = [];
  let open: HeadlineStyle | null = null;
  let cursor = 0;

  const push = (text: string, style: HeadlineStyle) => {
    if (text) segments.push({ text, style });
  };

  for (const match of input.matchAll(MARKER)) {
    const [marker, slash, name] = match;
    if (!SCOPED_STYLES.has(name)) {
      return { ok: false, error: `Unknown color "${name}". Use [gold] or [red].` };
    }
    const text = input.slice(cursor, match.index);
    cursor = match.index + marker.length;

    if (!slash) {
      if (open) return { ok: false, error: `Close [${open}] before starting [${name}].` };
      push(text, "plain");
      open = name as HeadlineStyle;
      continue;
    }
    if (open !== name) {
      return { ok: false, error: `[/${name}] has no matching [${name}].` };
    }
    if (!text.trim()) return { ok: false, error: `[${name}] needs text inside it.` };
    push(text, open);
    open = null;
  }

  if (open) return { ok: false, error: `[${open}] is missing its closing [/${open}].` };
  push(input.slice(cursor), "plain");

  const length = segments.reduce((total, segment) => total + segment.text.length, 0);
  if (!segments.some((segment) => segment.text.trim())) {
    return { ok: false, error: "Enter a headline." };
  }
  if (length > HEADLINE_MAX_LENGTH) {
    return { ok: false, error: `Headline must be at most ${HEADLINE_MAX_LENGTH} characters.` };
  }
  return { ok: true, segments };
}

export function formatHeadline(segments: readonly HeadlineSegment[]) {
  return segments
    .map(({ text, style }) => (style === "plain" ? text : `[${style}]${text}[/${style}]`))
    .join("");
}

// Applies a color to the selected part of the markup; start/end are input selection offsets.
export function restyleHeadline(markup: string, start: number, end: number, style: HeadlineStyle) {
  const parsed = parseHeadline(markup);
  if (!parsed.ok) return null;

  const toPlain = (index: number) =>
    markup
      .slice(0, index)
      .replace(MARKER, "")
      .replace(/\[\/?[a-z]*$/, "").length;
  const chars = parsed.segments.flatMap((segment) =>
    segment.text.split("").map((char) => ({ char, style: segment.style })),
  );
  const from = toPlain(start);
  const to = toPlain(end);
  for (let i = from; i < to; i++) chars[i].style = style;

  const runs: HeadlineSegment[] = [];
  for (const { char, style: charStyle } of chars) {
    const last = runs.at(-1);
    if (last?.style === charStyle) last.text += char;
    else runs.push({ text: char, style: charStyle });
  }
  return formatHeadline(
    runs.map((run) => (run.text.trim() ? run : { ...run, style: "plain" as const })),
  );
}
