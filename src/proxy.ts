import { NextResponse, type NextRequest } from "next/server";
import { isUnknownDetailPath } from "@/lib/knownPaths";

// With Cache Components the prerendered shell of /teams/[slug] and /news/[slug]
// is streamed with 200 before the page can call notFound(). Unknown slugs are
// therefore rejected here, before rendering starts, so the response is a real 404.
// The rewrite target matches no route, so Next renders app/not-found.tsx with 404.
export function proxy(request: NextRequest) {
  if (isUnknownDetailPath(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
}

export const config = {
  matcher: ["/teams/:slug", "/news/:slug"],
};
