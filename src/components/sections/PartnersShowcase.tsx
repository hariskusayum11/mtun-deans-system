"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

type Partner = {
  id?: string;
  name: string;
  image_url?: string | null;
};

export default function PartnersShowcase({
  partners = [],
  title = "Strong Collaboration with Industry",
  badge = "PARTNERSHIPS",
  description = "We collaborate with leading industry partners to accelerate innovation, research impact, and real-world outcomes across MTUN.",
  ctaLabel = "Explore Collaboration",
  ctaHref = "/industry",
  lottieUrl = "/animations/partnership.json",
}: {
  partners: Partner[];
  title?: string;
  badge?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  lottieUrl?: string;
}) {
  const [animData, setAnimData] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    fetch(lottieUrl)
      .then((r) => r.json())
      .then((json) => mounted && setAnimData(json))
      .catch(() => setAnimData(null));
    return () => {
      mounted = false;
    };
  }, [lottieUrl]);

  const visiblePartners = (partners || []).slice(0, 12);

  return (
    // ✅ ลดช่องว่างบน/ล่าง (แก้พื้นที่แดงบน-ล่าง)
    <section className="relative overflow-hidden py-14 lg:py-16">
      {/* background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div
        className="absolute inset-0 opacity-95"
        style={{
          background:
            "radial-gradient(circle at 18% 25%, rgba(59,130,246,0.28), transparent 55%), radial-gradient(circle at 78% 18%, rgba(34,211,238,0.22), transparent 52%), radial-gradient(circle at 55% 78%, rgba(99,102,241,0.20), transparent 58%)",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/25 via-slate-950/55 to-slate-950/90" />

      {/* subtle noise */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-blue-200 text-xs font-black tracking-[0.25em]">
              {badge}
            </div>

            <h2 className="mt-5 text-4xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
              {title}
            </h2>

            <p className="mt-4 text-base lg:text-lg text-white/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {description}
            </p>

            <div className="mt-7 flex items-center justify-center lg:justify-start gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-900/25"
              >
                <Link href={ctaHref}>
                  {ctaLabel} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Link
                href={ctaHref}
                className="text-white/70 hover:text-white text-sm font-bold underline-offset-4 hover:underline"
              >
                View all partners
              </Link>
            </div>
          </div>

          {/* RIGHT (Lottie) */}
          <div className="lg:col-span-7">
            {/* ✅ ทำกรอบพื้นที่ “คงที่” แต่ให้ Lottie ล้น/ใหญ่ได้ */}
            <div className="relative mx-auto w-full overflow-visible">
              {/* glow หลังรูป */}
              <div
                className="pointer-events-none absolute -inset-24 bg-blue-500/10 blur-[120px] rounded-full"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -inset-24 bg-cyan-500/10 blur-[140px] rounded-full"
                aria-hidden="true"
              />

              {/* ✅ กล่องคุม layout: “ไม่ขยายตามรูป” */}
              <div className="relative h-[300px] sm:h-[360px] lg:h-[420px] xl:h-[460px] w-full overflow-visible">
                {animData ? (
                  <Lottie
                    animationData={animData}
                    loop
                    autoplay
                    className={cn(
                      "w-full h-full",
                      // ✅ ขยายรูป “ออกจากกรอบ layout” ไม่ทำให้ section สูงขึ้น
                      "scale-[1.22] sm:scale-[1.30] lg:scale-[1.40] xl:scale-[1.52]",
                      // ✅ ดันขึ้นเล็กน้อย ลดพื้นที่ว่างด้านบน
                      "translate-y-6 sm:translate-y-8 lg:translate-y-12",
                      // ✅ อยากให้ไปขวาอีกนิดก็เพิ่ม translate-x ได้
                      "translate-x-2 sm:translate-x-4 lg:translate-x-6",
                      "origin-center",
                      "drop-shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
                    )}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/60 text-sm">
                    Lottie animation not found: {lottieUrl}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* LOGO GRID */}
        <div className="mt-8 lg:mt-10">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs font-black tracking-[0.22em] text-white/55 uppercase">
              Trusted by partners
            </div>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* ✅ ลดช่องว่าง + ทำให้ grid กระชับขึ้น */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {visiblePartners.map((p, i) => (
              <div
                key={p.id ?? `${p.name}-${i}`}
                className={cn(
                  "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md",
                  "px-4 py-3 flex items-center justify-center",
                  "transition hover:bg-white/10 hover:border-white/20"
                )}
                title={p.name}
              >
                {p.image_url ? (
                  <div className="relative h-9 w-28 opacity-85 hover:opacity-100 transition">
                    <Image
                      src={p.image_url}
                      alt={p.name}
                      fill
                      className="object-contain"
                      sizes="(min-width: 1024px) 160px, 120px"
                    />
                  </div>
                ) : (
                  <span className="text-white/80 text-sm font-bold text-center line-clamp-2">
                    {p.name}
                  </span>
                )}
              </div>
            ))}
          </div>

          {partners.length > visiblePartners.length ? (
            <div className="mt-3 text-xs text-white/50">
              Showing {visiblePartners.length} of {partners.length} partners.
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
