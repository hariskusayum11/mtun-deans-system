// src/auth.config.ts
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      // กัน dashboard ถ้ายังไม่ล็อกอิน
      if (pathname.includes("/dashboard")) {
        return isLoggedIn;
      }

      // หน้าอื่นผ่านหมด (middleware จะจัดการเอง)
      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
