import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_PATH = "/admin-panel-8392";
const ADMIN_KEY = "8392secure";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction && pathname.startsWith(ADMIN_PATH)) {
    const key = searchParams.get("key");
    if (key !== ADMIN_KEY) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin-panel-8392/:path*"],
};
