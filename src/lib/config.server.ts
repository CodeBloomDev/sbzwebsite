import "server-only";

// Server-only config. The "server-only" import makes the build fail if this
// module is ever imported into a client component — values here never reach the browser.
//
// When to use which env-access pattern:
//   - this module: server-only helpers reused across Server Actions / Route Handlers.
//     Wrap reads in a function so they run per-request.
//   - process.env.NEXT_PUBLIC_FOO: PUBLIC config readable from both client
//     and server (analytics IDs, public URLs). Never put secrets here — they ship to the browser.

export function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV,
    // Add server-only values here, e.g.:
    //   databaseUrl: process.env.DATABASE_URL,
    //   stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  };
}
