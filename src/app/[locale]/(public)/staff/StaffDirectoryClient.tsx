"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap, Mail, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Uni = {
  id: string;
  name: string;
  short_code: string;
  website?: string | null;
  logo_url?: string | null;
};

type Staff = {
  id: string;
  name: string;
  position: string;
  department: string;
  faculty?: string | null;
  expertise?: string | null;
  email?: string | null;
  phone?: string | null;
  image_url?: string | null;
  university: Uni;
};

const UNI_TABS = ["All", "UniMAP", "UTeM", "UMPSA", "UTHM"] as const;
type UniTab = (typeof UNI_TABS)[number];

function normalizePosition(pos?: string) {
  const p = (pos || "").trim();
  if (!p) return "Academic Staff";
  const lower = p.toLowerCase();
  if (lower.includes("intern")) return "Academic Staff";
  if (lower === "test" || lower === "testing") return "Academic Staff";
  return p;
}

export default function StaffDirectoryClient(props: {
  locale: string;
  staffMembers: Staff[];
  labels: {
    searchPlaceholder: string;
    noResults: string;
    noResultsSub: string;
    viewProfile: string;
  };
}) {
  const { staffMembers, labels } = props;

  const [activeUni, setActiveUni] = React.useState<UniTab>("All");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();

  const byUni = React.useMemo(() => {
    if (activeUni === "All") return staffMembers;
    return staffMembers.filter((s) => s?.university?.short_code === activeUni);
  }, [staffMembers, activeUni]);

  const filtered = React.useMemo(() => {
    if (!q) return byUni;
    return byUni.filter((s) => {
      const name = (s.name || "").toLowerCase();
      const position = (s.position || "").toLowerCase();
      const department = (s.department || "").toLowerCase();
      const faculty = (s.faculty || "").toLowerCase();
      const expertise = (s.expertise || "").toLowerCase();
      const uniName = (s.university?.name || "").toLowerCase();
      const uniCode = (s.university?.short_code || "").toLowerCase();
      return (
        name.includes(q) ||
        position.includes(q) ||
        department.includes(q) ||
        faculty.includes(q) ||
        expertise.includes(q) ||
        uniName.includes(q) ||
        uniCode.includes(q)
      );
    });
  }, [byUni, q]);

  // ✅ count ตาม query (ดูไม่หลอกตา)
  const counts = React.useMemo(() => {
    const base = q
      ? staffMembers.filter((s) => {
          const name = (s.name || "").toLowerCase();
          const position = (s.position || "").toLowerCase();
          const department = (s.department || "").toLowerCase();
          const faculty = (s.faculty || "").toLowerCase();
          const expertise = (s.expertise || "").toLowerCase();
          const uniName = (s.university?.name || "").toLowerCase();
          const uniCode = (s.university?.short_code || "").toLowerCase();
          return (
            name.includes(q) ||
            position.includes(q) ||
            department.includes(q) ||
            faculty.includes(q) ||
            expertise.includes(q) ||
            uniName.includes(q) ||
            uniCode.includes(q)
          );
        })
      : staffMembers;

    const map: Record<UniTab, number> = {
      All: base.length,
      UniMAP: 0,
      UTeM: 0,
      UMPSA: 0,
      UTHM: 0,
    };

    for (const s of base) {
      const code = s?.university?.short_code as UniTab | undefined;
      if (code && code in map) map[code] += 1;
    }
    return map;
  }, [staffMembers, q]);

  const isDisabled = (tab: UniTab) => tab !== "All" && counts[tab] === 0;

  return (
    <div className="space-y-6">
      {/* Search (พิมพ์แล้วกรองทันที) */}
      <div className="relative max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.searchPlaceholder}
          className="w-full h-12 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur px-12 text-sm font-semibold text-slate-700 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-slate-500 hover:text-slate-800 px-3 py-1 rounded-xl hover:bg-slate-100 transition"
          >
            Clear
          </button>
        ) : null}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {UNI_TABS.map((tab) => {
          const active = tab === activeUni;
          const disabled = isDisabled(tab);

          return (
            <button
              key={tab}
              type="button"
              disabled={disabled}
              onClick={() => setActiveUni(tab)}
              className={[
                "px-4 py-2 rounded-xl text-sm font-extrabold transition border inline-flex items-center gap-2",
                active
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white/80 text-slate-700 border-slate-200 hover:bg-white",
                disabled ? "opacity-50 cursor-not-allowed hover:bg-white/80" : "",
              ].join(" ")}
              aria-pressed={active}
              title={disabled ? "No data yet" : undefined}
            >
              <span>{tab}</span>
              <span
                className={[
                  "text-xs px-2 py-0.5 rounded-full",
                  active ? "bg-white/15 text-white" : "bg-slate-100 text-slate-600",
                ].join(" ")}
              >
                {counts[tab]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-14 text-center shadow-sm border border-slate-100">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-5">
            <GraduationCap className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-blue-900">{labels.noResults}</h3>
          <p className="text-slate-500 mt-2">{labels.noResultsSub}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((staff) => (
            <div
              key={staff.id}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-lg hover:border-blue-200 transition-all group text-center flex flex-col"
            >
              <div className="relative w-28 h-28 mx-auto mb-6">
                <div className="absolute inset-0 bg-blue-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-sm group-hover:border-blue-100 transition-all duration-500 bg-slate-100">
                  <Image
                    src={
                      staff.image_url ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        staff.name
                      )}&background=f1f5f9&color=1e3a8a&size=128`
                    }
                    alt={staff.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-blue-800 p-2 shadow-lg flex items-center justify-center text-white">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-2 flex-1">
                <h3 className="text-lg font-extrabold text-blue-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                  {staff.name}
                </h3>

                <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest line-clamp-1">
                  {normalizePosition(staff.position)}
                </p>

                <div className="pt-2">
                  <Badge
                    variant="outline"
                    className="bg-blue-50 border-blue-100 text-blue-600 text-[9px] font-black uppercase tracking-widest"
                  >
                    {staff.university?.short_code ?? "MTUN"}
                  </Badge>
                </div>

                {staff.email ? (
                  <p className="text-[10px] text-slate-400 mt-2 flex items-center justify-center gap-1">
                    <Mail className="w-3 h-3" />
                    {staff.email}
                  </p>
                ) : null}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50">
                <Button
                  asChild
                  variant="ghost"
                  className="w-full text-blue-900 hover:bg-blue-50 rounded-xl font-bold gap-2"
                >
                  <Link href={`/staff/${staff.id}`}>{labels.viewProfile}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
