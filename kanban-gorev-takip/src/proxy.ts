import { NextResponse } from "next/server";

export function proxy() {
  // Middleware basit - session kontrolü client-side'da yapılıyor
  // (useSession hook ile login/register/boards pages'de)
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
