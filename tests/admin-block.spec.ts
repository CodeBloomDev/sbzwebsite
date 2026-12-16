import { NextRequest } from "next/server";
import { test, expect } from "playwright/test";
import { proxy } from "../src/proxy";

const saved = { ...process.env };
test.afterEach(() => {
  process.env = { ...saved };
});

for (const [mode, host, blocked] of [
  ["production", "", true],
  ["production", "db.example", false],
  ["development", "", false],
] as const) {
  test(`admin is ${blocked ? "hidden" : "reachable"} in ${mode} ${host ? "with" : "without"} a database`, () => {
    process.env = { ...saved, NODE_ENV: mode, DB_HOST: host };
    const response = proxy(new NextRequest("http://localhost/admin/login"));
    expect(Boolean(response?.headers.get("x-middleware-rewrite"))).toBe(blocked);
  });
}
