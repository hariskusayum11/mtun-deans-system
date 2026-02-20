"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Search,
  Globe,
  Building2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type UniTab = "All" | "UniMAP" | "UTeM" | "UMPSA" | "UTHM";

type Partner = {
  id: string;
  name: string;
  image_url?: string | null;
  website?: string | null;
  // ถ้าคุณมี tier/type
  type?: string | null; // "Strategic Partner" / "Industry Partner" etc
  // ถ้าคุณมี hub
  university?: { short_code?: string | null; name?: string | null } | null;
  // ถ้าคุณมี description
  description?: string | null;
};

function HeroOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-400/25 blur-[140px]" />
      <div className="absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-cyan-400/18 blur-[150px]" />
      <div className="absolute -bottom-40 left-1/3 h-[520px] w-[520px] rounded-full bg-indigo-400/18 blur-[160px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_60%)]" />
    </div>
  );
}

export default function IndustryPartnersClient({
  locale,
  partners,
}: {
  locale: string;
  partners: Partner[];
}) {
  const tabs: UniTab[] = ["All", "UniMAP", "UTeM", "UMPSA", "UTHM"];
  const [activeUni, setActiveUni] = useState<UniTab>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<UniTab, number> = {
      All: partners.length,
      UniMAP: 0,
      UTeM: 0,
      UMPSA: 0,
      UTHM: 0,
    };
    for (const p of partners) {
      const code = (p.university?.short_code || "") as UniTab;
      if (code && code in map) map[code] += 1;
    }
    return map;
  }, [partners]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = [...partners];

    // uni filter
    if (activeUni !== "All") {
      list = list.filter((p) => p.university?.short_code === activeUni);
    }

    // search realtime
    if (q) {
      list = list.filter((p) => {
        const name = (p.name || "").toLowerCase();
        const hub = (p.university?.short_code || "").toLowerCase();
        const uniName = (p.university?.name || "").toLowerCase();
        const type = (p.type || "").toLowerCase();
        return (
          name.includes(q) ||
          hub.includes(q) ||
          uniName.includes(q) ||
          type.includes(q)
        );
      });
    }

    return list;
  }, [partners, activeUni, query]);

  const typeLabel = (p: Partner) => (p.type?.trim() ? p.type : "Strategic Partner");
  const hubLabel = (p: Partner) => p.university?.short_code || "MTUN";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <HeroOrbs />
        <div className="absolute inset-0 bg-white/55 backdrop-blur-xl" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 lg:py-16">
          {/* breadcrumb */}
          <nav className="flex items-center text-xs font-black uppercase tracking-[0.22em] text-slate-400">
            <Link href={`/${locale}`} className="hover:text-blue-700 transition">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 mx-2" />
            <span className="text-slate-600">Industry Partners</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-blue-700 px-4 py-1.5 text-[11px] font-black tracking-[0.25em] border border-blue-100">
                <Sparkles className="w-4 h-4" />
                INDUSTRY
              </div>

              <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
                Industry <span className="text-blue-600">Partners</span>
              </h1>

              <p className="mt-3 text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed">
                Bridging academia and industry to create impactful solutions, foster talent,
                and drive national economic growth.
              </p>
            </div>

            {/* Search box (center-ish / ไม่โล่ง) */}
            <div className="lg:col-span-5">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search partner name, hub, or type..."
                  className={cn(
                    "w-full h-12 rounded-2xl pl-12 pr-4",
                    "bg-white/80 backdrop-blur border border-slate-200",
                    "shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  )}
                />
              </div>

              {/* tabs */}
              <div className="mt-4 flex flex-wrap gap-2">
                {tabs.map((t) => {
                  const active = t === activeUni;
                  const count = counts[t] ?? 0;
                  const disabled = t !== "All" && count === 0;

                  return (
                    <button
                      key={t}
                      disabled={disabled}
                      onClick={() => setActiveUni(t)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-extrabold transition border inline-flex items-center gap-2",
                        active
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-white/70 text-slate-700 border-slate-200 hover:bg-white",
                        disabled && "opacity-50 cursor-not-allowed hover:bg-white/70"
                      )}
                    >
                      <span>{t}</span>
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
            </div>
          </div>
        </div>
      </section>

      {/* LIST */}
      <main className="mx-auto max-w-7xl px-6 py-10 lg:py-12">
        {/* mini info row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="text-sm text-slate-600">
            Showing <span className="font-extrabold text-slate-900">{filtered.length}</span>{" "}
            partner(s)
            {activeUni !== "All" ? (
              <>
                {" "}
                in <span className="font-extrabold text-blue-700">{activeUni}</span>
              </>
            ) : null}
            {query.trim() ? (
              <>
                {" "}
                for <span className="font-extrabold text-slate-900">“{query.trim()}”</span>
              </>
            ) : null}
          </div>

          <Button asChild variant="outline" className="rounded-2xl border-slate-200 font-bold">
            <Link href="/industry">
              View collaboration <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
              <Building2 className="w-7 h-7" />
            </div>
            <div className="mt-4 text-xl font-extrabold text-slate-900">
              No partners found
            </div>
            <div className="mt-2 text-slate-600">
              Try another keyword or choose a different hub tab.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div
                key={p.id}
                className={cn(
                  "group rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden",
                  "hover:shadow-xl hover:-translate-y-1 transition-all"
                )}
              >
                {/* top visual */}
                <div className="relative p-6">
                  <div
                    className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-blue-50/80 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative mx-auto w-20 h-20 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden">
                    {p.image_url ? (
                      <Image
                        src={p.image_url}
                        alt={p.name}
                        width={80}
                        height={80}
                        className="object-contain w-full h-full p-3"
                      />
                    ) : (
                      <Building2 className="w-9 h-9 text-slate-400" />
                    )}
                  </div>

                  <div className="mt-5 text-center">
                    <div className="text-lg font-extrabold text-slate-900 line-clamp-1 group-hover:text-blue-700 transition">
                      {p.name}
                    </div>

                    <div className="mt-2 flex items-center justify-center gap-2">
                      <Badge className="bg-blue-50 text-blue-700 border border-blue-100">
                        {hubLabel(p)}
                      </Badge>
                      <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                        {typeLabel(p)}
                      </Badge>
                    </div>

                    {p.description ? (
                      <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                        {p.description}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                        Industry partner collaborating with MTUN hub {hubLabel(p)}.
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <div className="h-px bg-slate-200/70" />
                  <div className="mt-4 flex items-center justify-between">
                    {p.website ? (
                      <a
                        href={p.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        Website
                      </a>
                    ) : (
                      <div className="text-sm font-bold text-slate-400">No website</div>
                    )}

                    {/* ถ้ายังไม่มี detail page ก็ให้ไป /industry หรือซ่อนไปก่อน */}
                    <Link
                      href="/industry"
                      className="text-sm font-extrabold text-slate-900 hover:text-blue-700 transition"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <div className="pb-10" />
    </div>
  );
}
