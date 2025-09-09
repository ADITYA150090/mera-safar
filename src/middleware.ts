import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// List of routes where newsletter check is required
const protectedRoutes = ["/", "/blog", "/stories", "/gallery"];

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const path = req.nextUrl.pathname;

  // Only protect specific routes
  if (protectedRoutes.some((route) => path.startsWith(route))) {
    // Get newsletter cookie
    const newsletter = req.cookies.get("newsletter_subscribed")?.value;

    // If user is not subscribed, redirect to subscription page
    if (!newsletter) {
      url.pathname = "/subscribe"; // Your subscription page
      return NextResponse.redirect(url);
    }
  }

  // Allow request to continue
  return NextResponse.next();
}

// Apply middleware to all routes
export const config = {
  matcher: [ "/blog/:path*", "/stories/:path*", "/gallery/:path*"],
};
