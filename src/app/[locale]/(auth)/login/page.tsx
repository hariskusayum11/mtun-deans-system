"use client";

import Image from "next/image";
import LoginForm from "./LoginForm";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import BackgroundOrbs from "@/components/public/BackgroundOrbs";
import { Link } from "@/navigation";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const t = useTranslations("Auth.login");

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50">
      <BackgroundOrbs />

      {/* Back to Home Link */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors group"
        >
          <div className="p-2 rounded-full bg-white/60 backdrop-blur-md border border-white/30 group-hover:bg-blue-50 transition-colors shadow-sm">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="hidden sm:inline">{t("backToHome")}</span>
        </Link>
      </div>

      {/* Center container */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full mx-auto max-w-6xl px-6 py-12">
          <div className="relative">
            {/* Soft frame around the whole login area */}
            <div className="absolute -inset-4 rounded-[3rem] bg-white/30 backdrop-blur-xl border border-white/30 shadow-2xl shadow-blue-900/5" />

            <div className="relative rounded-[3rem] overflow-hidden">
              {/* content */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left branding */}
                <div className="hidden lg:block lg:col-span-6">
                  <div className="h-full px-12 py-16 flex items-center">
                    <div className="max-w-xl">
                      <motion.div
                        initial={{ opacity: 0, y: -14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                      >
                        <Image
                          src="/images/logos/mtun.webp"
                          alt="MTUN Logo"
                          width={170}
                          height={170}
                          priority
                          className="mb-10 drop-shadow-2xl"
                        />
                      </motion.div>

                      <motion.h1
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="text-6xl font-black tracking-tighter text-slate-900 leading-[0.95]"
                      >
                        MTUN{" "}
                        <span className="text-blue-600">{t("titleAccent")}</span>
                      </motion.h1>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="mt-6 text-lg text-slate-600 font-medium leading-relaxed max-w-lg"
                      >
                        {t("description")}
                      </motion.p>

                      {/* Small badge to fill whitespace nicely */}
                      <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/50 border border-white/30 backdrop-blur text-xs font-black tracking-widest text-slate-600">
                        STAFF PORTAL • SECURE ACCESS
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider (glass) */}
                <div className="hidden lg:block lg:col-span-1 relative">
                  <div className="absolute inset-y-10 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/70 to-transparent" />
                </div>

                {/* Right form */}
                <div className="col-span-1 lg:col-span-5">
                  <div className="px-6 py-12 sm:px-10 sm:py-16 lg:py-16 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55 }}
                      className="w-full max-w-lg"
                    >
                      <div className="bg-white/55 backdrop-blur-2xl border border-white/30 rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/10">
                        <div className="mb-8 text-center lg:text-left">
                          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                            {t("formTitle")}
                          </h2>
                          <div className="mt-3 h-1.5 w-12 bg-blue-600 rounded-full hidden lg:block" />
                        </div>

                        <LoginForm />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* mobile header branding (so mobile ไม่โล่ง) */}
              <div className="lg:hidden px-6 pb-0 pt-24">
                <div className="max-w-md mx-auto text-center">
                  <Image
                    src="/images/logos/mtun.webp"
                    alt="MTUN Logo"
                    width={120}
                    height={120}
                    priority
                    className="mx-auto mb-6 drop-shadow-xl"
                  />
                  <h1 className="text-4xl font-black tracking-tighter text-slate-900">
                    MTUN <span className="text-blue-600">{t("titleAccent")}</span>
                  </h1>
                  <p className="mt-3 text-slate-600 font-medium">
                    {t("description")}
                  </p>
                </div>
              </div>
              {/* end mobile header */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
