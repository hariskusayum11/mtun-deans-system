// src/actions/update-password.ts
"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { ChangePasswordSchema } from "@/lib/validators";

export async function updatePassword(values: z.infer<typeof ChangePasswordSchema>) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const validated = ChangePasswordSchema.safeParse(values);
  if (!validated.success) return { error: "Invalid fields!" };

  const { password } = validated.data;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await db.user.update({
      where: { id: session.user.id },
      data: {
        password_hash: hashedPassword,
        isPasswordChanged: true,
        isFirstLogin: false,
      },
    });

    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: "Something went wrong!" };
  }
}
