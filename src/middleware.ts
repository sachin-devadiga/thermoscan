import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Simple session-based auth
// Session stored in a cookie: __thermoscan_admin_session
// Session value: "authenticated"

function isAdminSession(request: NextRequest): boolean {
  const cookies = request.headers.get("cookie") || "";
  const match = cookies.match(/__thermoscan_admin_session=([^;]+)/);
  if (!match) return false;
  const session = match[1];
  // Session is valid if it's exactly "authenticated"
  return session === "authenticated";
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Protect /admin/* routes (except /admin/login)
  const isAdminPath = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";

  if (isAdminPath && !isLoginPage) {
    if (!isAdminSession(request)) {
      // Redirect to login with a "continue" query param
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("continue", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Also protect: if on login page but already authenticated, redirect to dashboard
  if (isLoginPage && isAdminSession(request)) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}
export const config = {
  matcher: ["/admin/:path*", "/((?!_next|api|static|favicon.ico).*)"],
};