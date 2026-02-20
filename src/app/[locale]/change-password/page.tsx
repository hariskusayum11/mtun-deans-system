"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChangePasswordSchema } from "@/lib/validators";
import { updatePassword } from "@/actions/update-password";
import { useState, useTransition } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useRouter } from "@/navigation";
import { signIn, useSession } from "next-auth/react";

type ChangePasswordInputs = z.infer<typeof ChangePasswordSchema>;

export default function ChangePasswordPage() {
  const t = useTranslations("Auth.changePassword");
  const router = useRouter();
  const { data: session } = useSession();

  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordInputs>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = (data: ChangePasswordInputs) => {
    setError(null);

    startTransition(async () => {
      const result = await updatePassword(data);

      if (result?.error) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      toast.success(t("toastSuccess"));

      // ✅ รีล็อกอินด้วยรหัสใหม่ เพื่อสร้าง JWT ใหม่ (กัน token ค้างใน middleware)
      const email = session?.user?.email;
      if (!email) {
        // กันพลาด: ถ้า session ไม่มี email ก็ให้กลับไป login
        router.replace("/login");
        router.refresh();
        return;
      }

      const reLogin = await signIn("credentials", {
        email,
        password: data.password,
        redirect: false,
      });

      if (reLogin?.error) {
        // ถ้า login ใหม่ไม่ผ่าน ให้ไป login ให้ user กรอกเอง
        router.replace("/login");
        router.refresh();
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    });
  };

  return (
    <div className="min-h-[calc(100vh-0px)] flex items-center justify-center bg-slate-50 px-6 py-12 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-32 w-[30rem] h-[30rem] bg-blue-700/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10"
      >
        {/* Left info card */}
        <div className="hidden lg:flex flex-col justify-center bg-white/60 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/10">
          <div className="w-16 h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-6">
            <ShieldCheck className="w-8 h-8 text-blue-700" />
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            {t("title")} <span className="text-blue-700">{t("titleAccent")}</span>
          </h1>
          <p className="mt-4 text-slate-600 font-medium leading-relaxed">
            {t("description")}
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t("feature1")}</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t("feature2")}</span>
            </div>
          </div>
        </div>

        {/* Right form card */}
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-2xl bg-slate-900/5 flex items-center justify-center">
              <Lock className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {t("formTitle")}
              </h2>
              <p className="text-slate-500 font-medium">{t("formDescription")}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <PasswordInput
                label={t("passwordLabel")}
                register={register("password")}
                error={errors.password?.message}
                placeholder={t("passwordPlaceholder")}
                disabled={isPending}
              />

              <PasswordInput
                label={t("confirmPasswordLabel")}
                register={register("confirmPassword")}
                error={errors.confirmPassword?.message}
                placeholder={t("confirmPasswordPlaceholder")}
                disabled={isPending}
              />
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-red-600 font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="group relative flex w-full justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-4 text-base font-black text-white shadow-xl shadow-blue-500/25 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60 transition-all"
            >
              {isPending ? (
                <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
              ) : (
                <span className="flex items-center gap-2">
                  {t("submit")}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
