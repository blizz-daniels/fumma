import { NextResponse } from "next/server";
import { auth } from "./auth";
import { canAccessPath } from "./lib/rbac";

export default auth((req) => {
  const pathname = req.nextUrl.pathname;

  if (!req.auth?.user) {
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = req.auth.user.role;
  if (!canAccessPath(pathname, role)) {
    return NextResponse.redirect(new URL("/unauthorized", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/finance/:path*", "/dashboard/:path*"]
};
