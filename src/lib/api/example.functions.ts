"use server";

import { z } from "zod";

import { getServerConfig } from "../config.server";

// Example Server Action (converted from the TanStack createServerFn example).
// Called from a client component the same way as before:
//   const result = await getGreeting({ data: { name: "Ada" } })
// The body runs server-only; the client only gets an RPC reference.

const greetingInput = z.object({ name: z.string().min(1) });

export async function getGreeting({ data }: { data: z.input<typeof greetingInput> }) {
  const parsed = greetingInput.parse(data);
  const config = getServerConfig();
  return {
    greeting: `Hello, ${parsed.name}!`,
    mode: config.nodeEnv ?? "unknown",
  };
}
