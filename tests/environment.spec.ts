import { execFileSync } from "node:child_process";
import { test, expect } from "playwright/test";

test("environment files stay outside version control", () => {
  const names = [".env", ".env.local.example", ".env.production", ".env.production.example"];
  expect(execFileSync("git", ["ls-files", "--", ".env*"], { encoding: "utf8" })).toBe("");
  expect(
    execFileSync("git", ["check-ignore", "--no-index", ...names], { encoding: "utf8" })
      .trim()
      .split("\n"),
  ).toEqual(names);
});
