// Run with: node --test src/lib/cms/headline.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";

import { formatHeadline, parseHeadline, restyleHeadline } from "./headline.ts";

const SITE_HEADLINE =
  "The direct link between [gold]specialized resources[/gold] and [red]industrial production[/red].";

test("parses the current site headline into styled segments", () => {
  const result = parseHeadline(SITE_HEADLINE);
  assert.deepEqual(result, {
    ok: true,
    segments: [
      { text: "The direct link between ", style: "plain" },
      { text: "specialized resources", style: "gold" },
      { text: " and ", style: "plain" },
      { text: "industrial production", style: "red" },
      { text: ".", style: "plain" },
    ],
  });
  assert.equal(formatHeadline(result.segments), SITE_HEADLINE);
});

test("accepts plain text without markers", () => {
  assert.deepEqual(parseHeadline("Just text"), {
    ok: true,
    segments: [{ text: "Just text", style: "plain" }],
  });
});

test("restyles a selection, including across existing colors", () => {
  const plain = "The direct link";
  assert.equal(restyleHeadline(plain, 4, 10, "gold"), "The [gold]direct[/gold] link");

  const marked = "The [gold]direct[/gold] link";
  const selection = [marked.indexOf("direct"), marked.length];
  assert.equal(restyleHeadline(marked, ...selection, "red"), "The [red]direct link[/red]");
  assert.equal(restyleHeadline(marked, 0, marked.length, "plain"), plain);
  assert.equal(restyleHeadline(plain, 3, 4, "red"), plain, "whitespace stays plain");
  assert.equal(restyleHeadline("[gold]open", 0, 3, "red"), null);
});

test("rejects invalid markup", () => {
  for (const input of [
    "[gold]open",
    "close[/red]",
    "[gold]a[red]b[/red][/gold]",
    "[gold]a[/red]",
    "[blue]x[/blue]",
    "[plain]x[/plain]",
    "[gold] [/gold]",
    "   ",
    "x".repeat(201),
  ]) {
    assert.equal(parseHeadline(input).ok, false, input);
  }
});
