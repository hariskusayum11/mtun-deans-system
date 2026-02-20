"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Handshake,
  Search,
  CheckCircle2,
  Clock3,
  Layers3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type UniTab = "All" | "UniMAP" | "UTeM" | "UMPSA" | "UTHM";
const uniTabs: UniTab[] = ["All", "UniMAP", "UTeM", "UMPSA", "UTHM"];

type StatusTab = "All" | "Ongoing" | "Completed";
const statusTabs: StatusTab[] = ["All", "Ongoing", "Completed"];

type Item = {
  id: string;
  title?: string | null;
  description?: string | null;
  status?: string | null;
  created_at?: string | Date;

  university?: { short_code?: string | null; name?: string | null } | null;
  partner?: { name?: string | null; image_url?: string | null } | null;
  lead_staff?: { name?: string | null; image_url?: string | null } | null;
};

function normalizeStatus(s?: string | null): "Ongoing" | "Completed" | "Other" {
  const v = (s || "").toLowerCase();
  if (v.includes("ongoing") || v.includes("active")) return "Ongoing";
  if (v.includes("complete") || v.includes("done") || v.includes("closed")) return "Completed";
  return "Other";
}

function statusBadge(status?: string | null) {
  const n = normalizeStatus(status);
  if (n === "Ongoing") return "bg-blue-50 text-blue-700 border-blue-100";
  if (n === "Completed") return "bg-emerald-50 text-emerald-700 border-emerald-100";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

function uniPill(code?: string | null) {
  switch (code) {
    case "UniMAP":
      return "bg-blue-600 text-white";
    case "UTeM":
      return "bg-indigo-600 text-white";
    case "UMPSA":
      return "bg-cyan-600 text-white";
    case "UTHM":
      return "bg-sky-600 text-white";
    default:
      return "bg-slate-900 text-white";
  }
}

function formatDate(d?: any) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function initials(name?: string | null) {
  const n = (name || "").trim();
  if (!n) return "P";
  const parts = n.split(" ").filter(Boolean);
  const a = parts[0]?.[0] ?? "P";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

export default function CollaborationClient({
  locale,
  items,
  labels,
}: {
  locale: string;
  items: Item[];
  labels: {
    badge: string;
    title: string;
    desc: string;
    viewDetails: string;
    noResults: string;
    noResultsSub: string;
  };
}) {
  const [activeUni, setActiveUni] = useState<UniTab>("All");
  const [activeStatus, setActiveStatus] = useState<StatusTab>("All");
  const [q, setQ] = useState("");

  const stats = useMemo(() => {
    const total = items.length;
    const ongoing = items.filter((x) => normalizeStatus(x.status) === "Ongoing").length;
    const completed = items.filter((x) => normalizeStatus(x.status) === "Completed").length;

    const partnersSet = new Set(items.map((x) => (x.partner?.name || "").trim()).filter(Boolean));
    return { total, ongoing, completed, partners: partnersSet.size };
  }, [items]);

  const countsByUni = useMemo(() => {
    const map: Record<UniTab, number> = {
      All: items.length,
      UniMAP: 0,
      UTeM: 0,
      UMPSA: 0,
      UTHM: 0,
    };
    for (const it of items) {
      const code = (it.university?.short_code || "") as UniTab;
      if (code && code in map) map[code] += 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return items.filter((it) => {
      const uni = (it.university?.short_code || "") as UniTab;
      const st = normalizeStatus(it.status);

      const okUni = activeUni === "All" ? true : uni === activeUni;
      const okStatus =
        activeStatus === "All"
          ? true
          : activeStatus === "Ongoing"
          ? st === "Ongoing"
          : st === "Completed";

      if (!okUni || !okStatus) return false;
      if (!query) return true;

      const title = (it.title || "").toLowerCase();
      const desc = (it.description || "").toLowerCase();
      const partner = (it.partner?.name || "").toLowerCase();
      const lead = (it.lead_staff?.name || "").toLowerCase();

      return title.includes(query) || desc.includes(query) || partner.includes(query) || lead.includes(query);
    });
  }, [items, activeUni, activeStatus, q]);

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {/* HERO */}
      <section className="w-full py-14 lg:py-16 bg-white/70 backdrop-blur-xl border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_-10%,#E0F2FE,transparent)] opacity-50" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="space-y-4">
            <div className="text-xs font-black uppercase tracking-widest text-slate-400">
              HOME <span className="mx-2">›</span> COLLABORATION
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-black tracking-[0.22em] w-fit">
              <Handshake className="w-4 h-4" />
              {labels.badge}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Strategic <span className="text-blue-600">Collaborations</span>
            </h1>

            <p className="text-slate-600 font-medium max-w-2xl leading-relaxed">{labels.desc}</p>

            {/* Stats chips */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <div className="px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-700 inline-flex items-center gap-2">
                <Layers3 className="w-4 h-4 text-slate-500" /> {stats.total} total
              </div>
              <div className="px-4 py-2 rounded-2xl bg-blue-50 border border-blue-100 text-sm font-bold text-blue-700 inline-flex items-center gap-2">
                <Clock3 className="w-4 h-4" /> {stats.ongoing} ongoing
              </div>
              <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-100 text-sm font-bold text-emerald-700 inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> {stats.completed} completed
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white border border-slate-200 text-sm font-bold text-slate-700 inline-flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-500" /> {stats.partners} partners
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-10 lg:py-12">
        {/* FILTER BAR */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-5 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
            {/* Search */}
            <div className="lg:col-span-5">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by project, partner, or lead researcher..."
                  className={cn(
                    "w-full h-12 pl-12 pr-4 rounded-2xl border border-slate-200",
                    "bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                  )}
                />
              </div>
            </div>

            {/* ✅ Uni tabs: เลื่อนแนวนอนได้ กันซ้อน */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {uniTabs.map((tab) => {
                  const active = activeUni === tab;
                  const count = countsByUni[tab] ?? 0;
                  const disabled = tab !== "All" && count === 0;

                  return (
                    <button
                      key={tab}
                      type="button"
                      disabled={disabled}
                      onClick={() => setActiveUni(tab)}
                      className={cn(
                        "shrink-0 px-4 py-2 rounded-2xl text-sm font-extrabold border transition inline-flex items-center gap-2",
                        active
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50",
                        disabled && "opacity-50 cursor-not-allowed hover:bg-white"
                      )}
                    >
                      {tab}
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

            {/* ✅ Status tabs: จอเล็กลงอีกแถว, จอใหญ่ชิดขวา */}
            <div className="lg:col-span-12 flex items-center gap-2 justify-start lg:justify-end pt-1">
              {statusTabs.map((tab) => {
                const active = activeStatus === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveStatus(tab)}
                    className={cn(
                      "px-3 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border transition",
                      active
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    )}
                  >
                    {tab.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* LIST */}
        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 mx-auto flex items-center justify-center text-slate-500">
                <Handshake className="w-8 h-8" />
              </div>
              <div className="mt-5 text-xl font-extrabold text-slate-900">{labels.noResults}</div>
              <div className="mt-2 text-slate-600">{labels.noResultsSub}</div>
              <div className="mt-6">
                <Button
                  variant="outline"
                  className="rounded-2xl border-slate-200 font-bold"
                  onClick={() => {
                    setQ("");
                    setActiveUni("All");
                    setActiveStatus("All");
                  }}
                >
                  Reset filters
                </Button>
              </div>
            </div>
          ) : (
            filtered.map((it) => {
              const uni = it.university?.short_code || "MTUN";
              const partnerName = it.partner?.name || "Industry Partner";
              const title = it.title || "Untitled collaboration";
              const desc =
                it.description ||
                "A collaborative initiative between MTUN and industry partners to drive innovation and impact.";

              return (
                <article
                  key={it.id}
                  className={cn(
                    "rounded-3xl border border-slate-200 bg-white shadow-sm",
                    "hover:shadow-lg hover:border-blue-200 transition",
                    "p-5 sm:p-6"
                  )}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    {/* Partner block */}
                    <div className="lg:col-span-3 flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center">
                        {it.partner?.image_url ? (
                          <Image
                            src={it.partner.image_url}
                            alt={partnerName}
                            fill
                            className="object-contain p-3"
                            sizes="64px"
                          />
                        ) : (
                          <div className="text-slate-700 font-extrabold">{initials(partnerName)}</div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                          Industry Partner
                        </div>
                        <div className="text-base font-extrabold text-slate-900 line-clamp-1">
                          {partnerName}
                        </div>
                        <div className="mt-2 inline-flex items-center gap-2">
                          <Badge className={cn("border", statusBadge(it.status))}>
                            {(it.status || "Ongoing").toUpperCase()}
                          </Badge>
                          <span
                            className={cn(
                              "text-[11px] font-black px-2 py-1 rounded-full",
                              uniPill(uni)
                            )}
                          >
                            {uni}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Main info */}
                    <div className="lg:col-span-7">
                      <div className="text-xl font-extrabold text-slate-900 leading-tight line-clamp-2">
                        {title}
                      </div>
                      <p className="mt-2 text-slate-600 leading-relaxed line-clamp-2">{desc}</p>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        {it.lead_staff?.name ? (
                          <span className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200">
                            Lead:{" "}
                            <span className="font-bold text-slate-700">{it.lead_staff.name}</span>
                          </span>
                        ) : null}

                        {it.created_at ? (
                          <span className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200">
                            Created:{" "}
                            <span className="font-bold text-slate-700">{formatDate(it.created_at)}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="lg:col-span-2 flex lg:justify-end">
                      <Button
                        asChild
                        className="w-full lg:w-auto h-11 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold"
                      >
                        <Link href={`/${locale}/collaboration/${it.id}`}>
                          {labels.viewDetails} <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
