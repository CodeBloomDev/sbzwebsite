import { NextResponse, type NextRequest } from "next/server";

// TEMPORARY: hides the unfinished admin panel. When to remove it: AGENTS.md, "Temporary measures".
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV === "production" && !process.env.DB_HOST) {
    return NextResponse.rewrite(new URL("/_not-found", request.url));
  }
}

export const config = { matcher: "/admin/:path*" };
