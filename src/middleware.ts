// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { getToken } from "next-auth/jwt";
import { routing } from "./navigation";

const intlMiddleware = createMiddleware(routing);

export default async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.AUTH_SECRET });
  const isAuth = !!token;

  const { pathname } = req.nextUrl;

  // locale เช่น /en /ms
  const locale = pathname.match(/^\/(en|ms)/)?.[0] || "/en";
  const pathWithoutLocale = pathname.replace(/^\/(en|ms)/, "") || "/";

  const isDashboard = pathWithoutLocale.startsWith("/dashboard");
  const isLogin = pathWithoutLocale.startsWith("/login");
  const isChangePassword = pathWithoutLocale.startsWith("/change-password");

  const isPasswordChanged = Boolean((token as any)?.isPasswordChanged);
  const isFirstLogin = Boolean((token as any)?.isFirstLogin);

  // 1) ต้อง login ก่อนเข้าหน้า protected
  if ((isDashboard || isChangePassword) && !isAuth) {
    return NextResponse.redirect(new URL(`${locale}/login`, req.url));
  }

  // 2) บังคับเปลี่ยนรหัส "เฉพาะตอนจะเข้า dashboard"
  // (ลิงก์ในอีเมลควรพาไป /login อยู่แล้ว ไม่ใช่ /change-password)
  if (isAuth && isDashboard && (isFirstLogin || !isPasswordChanged)) {
    return NextResponse.redirect(new URL(`${locale}/change-password`, req.url));
  }

  // 3) ถ้าเปลี่ยนรหัสแล้ว ห้ามกลับ change-password
  if (isAuth && isChangePassword && !isFirstLogin && isPasswordChanged) {
    return NextResponse.redirect(new URL(`${locale}/dashboard`, req.url));
  }

  // 4) login แล้วห้ามกลับหน้า login
  if (isAuth && isLogin) {
    // ถ้ายังต้องเปลี่ยนรหัส ให้ไป change-password
    if (isFirstLogin || !isPasswordChanged) {
      return NextResponse.redirect(new URL(`${locale}/change-password`, req.url));
    }
    return NextResponse.redirect(new URL(`${locale}/dashboard`, req.url));
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ["/", "/(en|ms)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
