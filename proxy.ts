import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_NAME } from "@/lib/auth";

const PROTECTED_PATHS = ["/my-list", "/player"];
const AUTH_PAGES = ["/login", "/signup"];
const API_AUTH_PREFIX = "/api/auth/";

function isProtected(pathname: string): boolean {
  return PROTECTED_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isAuthPage(pathname: string): boolean {
  return AUTH_PAGES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function isApiAuth(pathname: string): boolean {
  return pathname.startsWith(API_AUTH_PREFIX);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const isLoggedIn = Boolean(token && token.length > 0);

  if (isApiAuth(pathname)) {
    return NextResponse.next();
  }

  if (isProtected(pathname) && !isLoggedIn) {
    const loginUrl = new URL("/login", request.url);
    const from = pathname + (request.nextUrl.search || "");
    loginUrl.searchParams.set("from", from);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthPage(pathname) && isLoggedIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
