"use client";

import { ChevronRight, Mail, Phone, MapPin, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {/* Hero */}
      <section className="w-full py-20 bg-white/60 backdrop-blur-xl border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#E0F2FE,transparent)] opacity-40" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="space-y-4">
            <nav className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-400">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                {t("hero.breadcrumbs.home")}
              </Link>
              <ChevronRight className="h-3 w-3 mx-2" />
              <span className="text-slate-600">{t("hero.breadcrumbs.contact")}</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-black text-blue-950 tracking-tighter">
              {t("hero.title")} <span className="text-blue-600">{t("hero.titleAccent")}</span>
            </h1>

            <p className="text-lg text-slate-600 font-medium max-w-2xl leading-relaxed">
              {t("hero.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Only */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-white rounded-[2.5rem] p-10 md:p-14 shadow-sm border border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
            <div className="space-y-2">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400">
                MTUN SECRETARIAT
              </div>
              <h2 className="text-3xl font-black text-blue-950 tracking-tight">
                {t("info.title")}
              </h2>
              <p className="text-slate-500 font-medium max-w-xl">
                Use the contact channels below for inquiries regarding collaboration, research initiatives, and information about the MTUN network.              </p>
            </div>

            {/* Small note */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-4 text-sm font-medium text-slate-600">
              Response time: <span className="font-black text-slate-800">1–3 working days</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Address */}
            <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {t("info.location.label")}
                  </p>
                  <p className="text-sm font-bold text-blue-950 leading-relaxed">
                    {t("info.location.value")}
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <a
              href={`mailto:${t("info.email.value")}`}
              className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm hover:border-blue-200 hover:shadow-md transition"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {t("info.email.label")}
                  </p>
                  <p className="text-sm font-bold text-blue-950 break-all">
                    {t("info.email.value")}
                  </p>
                  <p className="text-xs text-slate-500">Click to email</p>
                </div>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:${t("info.phone.value").replace(/\s/g, "")}`}
              className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm hover:border-emerald-200 hover:shadow-md transition"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {t("info.phone.label")}
                  </p>
                  <p className="text-sm font-bold text-blue-950">
                    {t("info.phone.value")}
                  </p>
                  <p className="text-xs text-slate-500">Click to call</p>
                </div>
              </div>
            </a>

            {/* Hours */}
            <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="space-y-2 w-full">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {t("info.hours.title")}
                  </p>
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-slate-500">{t("info.hours.monFri")}</span>
                    <span className="text-blue-950 font-black">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-slate-500">{t("info.hours.satSun")}</span>
                    <span className="text-rose-500 font-black">{t("info.hours.closed")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-10 text-xs text-slate-500">
            For official matters, please contact the MTUN Secretariat via email/phone above.
          </div>
        </div>
      </main>
    </div>
  );
}
