import { NextResponse, type NextRequest } from "next/server";

// xops.edgarsanchez.design shows only the connected XOPS prototype.
// Any other page on that address opens Software Overview. Other addresses are unaffected.
const PROTOTYPE_HOST = "xops.edgarsanchez.design";
const PROTOTYPE_HOME = "/work/software-observability/xops-overview";
const PROTOTYPE_PAGES = new Set([
  PROTOTYPE_HOME,
  "/work/software-observability/xops-all-software",
  "/work/data-health-monitor/prototype",
  "/work/data-health-monitor/prototype/domain",
  "/work/all-requests",
]);

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0];
  if (host !== PROTOTYPE_HOST || PROTOTYPE_PAGES.has(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL(PROTOTYPE_HOME, request.url));
}

// Skip Next's own files and anything with a file extension (images, fonts, video).
export const config = {
  matcher: ["/((?!_next/|.*\\.[^/]+$).*)"],
};
