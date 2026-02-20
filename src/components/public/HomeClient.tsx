"use client";

import React, { useMemo, useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  FlaskConical,
  Mail,
  MapPin,
  Newspaper,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

import { FloatingGeometry } from "@/components/ui/tech-backgrounds";
import UniversityShowcase from "@/components/sections/university-showcase";
import NewsTicker from "@/components/sections/NewsTicker";

// ✅ NEW: Partners showcase with Lottie
import PartnersShowcase from "@/components/sections/PartnersShowcase";

interface HomeClientProps {
  data: {
    stats: { staff: number; research: number; partners: number };
    featuredStaff: any[];
    partners: any[];
    latestNews: any[];
    researchAreas: { title: string; icon: string }[];
  };
}

const fadeIn: HTMLMotionProps<"div"> = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.6, ease: "easeOut" },
};

// ✅ ฟุ้งสำหรับ Research section เท่านั้น
function ResearchOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute -top-44 -left-32 h-[720px] w-[720px] rounded-full bg-blue-300/30 blur-[150px]" />
      <div className="absolute -bottom-56 -right-32 h-[720px] w-[720px] rounded-full bg-indigo-300/26 blur-[160px]" />
      <div className="absolute top-1/3 -right-24 h-[560px] w-[560px] rounded-full bg-cyan-300/20 blur-[175px]" />
      <div className="absolute bottom-10 left-1/4 h-[520px] w-[520px] rounded-full bg-purple-300/16 blur-[190px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.35),transparent_62%)]" />
    </div>
  );
}

export default function HomeClient({ data }: HomeClientProps) {
  const t = useTranslations("Home");
  if (!data) return null;

  // ---------- STAFF (Home highlight) ----------
  const staffTabs = ["All", "UniMAP", "UTeM", "UMPSA", "UTHM"] as const;
  type StaffTab = (typeof staffTabs)[number];
  const [activeUni, setActiveUni] = useState<StaffTab>("All");

  const staffCounts = useMemo(() => {
    const map: Record<StaffTab, number> = {
      All: (data.featuredStaff || []).length,
      UniMAP: 0,
      UTeM: 0,
      UMPSA: 0,
      UTHM: 0,
    };

    for (const s of data.featuredStaff || []) {
      const code = s?.university?.short_code as StaffTab | undefined;
      if (code && code in map) map[code] += 1;
    }
    return map;
  }, [data.featuredStaff]);

  const staffList = useMemo(() => {
    let list = (data.featuredStaff || []).filter((s) => s?.name);
    if (activeUni !== "All") {
      list = list.filter((s) => s?.university?.short_code === activeUni);
    }
    return list.slice(0, 4); // ✅ Home โชว์น้อย
  }, [data.featuredStaff, activeUni]);

  const normalizePosition = (pos?: string) => {
    const p = (pos || "").trim();
    if (!p) return "Academic Staff";
    const lower = p.toLowerCase();
    if (lower.includes("intern")) return "Academic Staff";
    if (lower === "test" || lower === "testing") return "Academic Staff";
    return p;
  };

  const toTitleCase = (name: string) =>
    name
      .toLowerCase()
      .split(" ")
      .filter(Boolean)
      .map((w) => (w[0] ? w[0].toUpperCase() + w.slice(1) : w))
      .join(" ");

  const uniGlow = (code?: string) => {
    switch (code) {
      case "UniMAP":
        return "from-blue-50/80";
      case "UTeM":
        return "from-indigo-50/80";
      case "UMPSA":
        return "from-cyan-50/80";
      case "UTHM":
        return "from-sky-50/80";
      default:
        return "from-blue-50/70";
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      {/* ✅ SHOWCASE */}
      <UniversityShowcase />

      {/* ✅ SECTION 3: STAFF */}
      <section className="py-16 lg:py-20 bg-white relative">
        <div
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-blue-50/40 to-transparent"
          aria-hidden="true"
        />
        <div className="container mx-auto px-6 max-w-7xl space-y-10 relative z-10">
          <motion.div
            {...fadeIn}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="space-y-4">
              <span className="text-blue-700 font-black uppercase tracking-widest text-sm block">
                OUR ACADEMIC COMMUNITY
              </span>
              <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                Academic Staff & Researchers
              </h2>
              <p className="text-slate-600 max-w-2xl">
                Faculty members and researchers from across the MTUN member universities.
              </p>
            </div>

            <Link
              href="/staff"
              className="text-blue-700 font-bold flex items-center gap-1 hover:underline"
              aria-label={t("staff.viewAll")}
            >
              {t("staff.viewAll")}{" "}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {staffTabs.map((code) => {
              const active = activeUni === code;
              const count = staffCounts[code] ?? 0;
              const disabled = code !== "All" && count === 0;

              return (
                <button
                  key={code}
                  type="button"
                  disabled={disabled}
                  onClick={() => setActiveUni(code)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold transition border inline-flex items-center gap-2",
                    active
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50",
                    disabled && "opacity-50 cursor-not-allowed hover:bg-white"
                  )}
                  aria-pressed={active}
                  title={disabled ? "Coming soon" : undefined}
                >
                  <span>{code}</span>
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      active ? "bg-white/15 text-white" : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards */}
          {staffList.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-slate-700">
              <div className="font-extrabold text-slate-900">No staff available yet</div>
              <div className="mt-2 text-sm text-slate-600">
                There are no featured staff records for{" "}
                <span className="font-bold">{activeUni}</span> at the moment.
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {staffList.map((expert: any, i: number) => (
                <motion.div
                  key={expert.id ?? i}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition h-full"
                >
                  <Link href={`/staff/${expert.id}`} className="block h-full">
                    <div className="p-7 text-center space-y-4 relative h-full">
                      <div
                        className={cn(
                          "absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent",
                          uniGlow(expert?.university?.short_code)
                        )}
                        aria-hidden="true"
                      />

                      <div className="relative w-24 h-24 mx-auto">
                        <Avatar className="w-full h-full border-4 border-white shadow-lg relative z-10">
                          <AvatarImage
                            src={expert.image_url}
                            className="object-cover"
                            alt={expert.name}
                          />
                          <AvatarFallback className="bg-slate-100 text-blue-700 font-black text-2xl">
                            {String(expert.name).trim()?.[0] ?? "M"}
                          </AvatarFallback>
                        </Avatar>
                      </div>

                      <div className="space-y-1 relative z-10">
                        <h3 className="text-lg font-extrabold text-slate-900 line-clamp-1">
                          {toTitleCase(String(expert.name))}
                        </h3>

                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest line-clamp-1">
                          {normalizePosition(expert.position)}
                        </p>

                        <p className="text-sm text-slate-600 line-clamp-1">
                          {expert.department || expert.university?.name || "MTUN Member University"}
                        </p>
                      </div>

                      <div className="relative z-10">
                        <Badge
                          variant="secondary"
                          className="bg-blue-50 text-blue-700 border-none font-black px-4 py-1"
                        >
                          {expert.university?.short_code ?? "MTUN"}
                        </Badge>
                      </div>

                      <div className="pt-3 relative z-10">
                        <div className="h-px w-full bg-slate-200/70" />
                        <div className="mt-3 text-sm font-bold text-blue-700 inline-flex items-center gap-1">
                          View profile <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ✅ SECTION 4: RESEARCH */}
      <section className="py-16 lg:py-20 relative overflow-hidden">
        <ResearchOrbs />
        <FloatingGeometry className="opacity-25" />

        <div className="container mx-auto px-6 max-w-7xl space-y-12 relative z-10">
          <motion.div {...fadeIn} className="text-center space-y-4">
            <span className="text-blue-700 font-black uppercase tracking-widest text-sm block">
              {t("research.badge")}
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              {t("research.title")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(data.researchAreas || []).map((area, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.06 }}
                className="h-full"
              >
                <div className="h-full p-8 rounded-3xl bg-white/60 backdrop-blur-2xl border border-white/40 shadow-xl transition-all hover:shadow-2xl hover:bg-white/70 flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-2xl shadow-blue-200 mb-6">
                    <FlaskConical className="w-7 h-7" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 mb-3">
                    {area.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed flex-1">
                    {t("research.description", { area: area.title.toLowerCase() })}
                  </p>

                  <Link
                    href="/research"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
                  >
                    Explore research <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ SECTION 5: PARTNERS (Lottie + Logo Grid) */}
      <PartnersShowcase
        partners={data.partners || []}
        lottieUrl="/animations/partnership.json"
        title="Strong Collaboration with Industry"
        badge="PARTNERSHIPS"
        ctaHref="/industry"
        ctaLabel="Explore Collaboration"
      />

      {/* ✅ SECTION 6: NEWS */}
      <NewsTicker
        locale="en"
        items={data.latestNews || []}
        viewAllHref="/news"
        title="News & Events"
        badge="UPDATES"
      />
    </div>
  );
}
