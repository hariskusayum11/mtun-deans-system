// src/lib/auth.ts
import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "@/lib/db";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(db) as any,
  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      // ตอน login ใหม่ (authorize คืน user)
      if (user) {
        token.id = (user as any).id;
        token.role = (user as any).role;
        token.universityId = (user as any).universityId ?? null;
        token.isPasswordChanged = (user as any).isPasswordChanged ?? false;
        token.isFirstLogin = (user as any).isFirstLogin ?? true;
        token.email = (user as any).email; // ✅ เผื่อใช้ใน client
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as any;
        session.user.universityId = token.universityId as string | null;
        session.user.isPasswordChanged = token.isPasswordChanged as boolean;
        session.user.isFirstLogin = token.isFirstLogin as boolean;
        session.user.email = token.email as string; // ✅ ให้ client อ่านได้
      }
      return session;
    },
  },

  providers: [
    Credentials({
      async authorize(credentials) {
        const { email, password } = credentials as any;
        if (!email || !password) return null;

        const user = await db.user.findUnique({ where: { email } });
        if (!user || !user.password_hash) return null;

        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          universityId: user.university_id,
          isPasswordChanged: user.isPasswordChanged,
          isFirstLogin: user.isFirstLogin,
        };
      },
    }),
  ],
});
