"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

type UniCode = "All" | "UniMAP" | "UTeM" | "UMPSA" | "UTHM";
const UNI_TABS: UniCode[] = ["All", "UniMAP", "UTeM", "UMPSA", "UTHM"];

function buildQs(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v && v.trim()) sp.set(k, v.trim());
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export default function ResearchFiltersClient({
  initialQ,
  initialUni,
  counts,
}: {
  initialQ: string;
  initialUni: UniCode;
  counts: Record<UniCode, number>;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [q, setQ] = useState(initialQ || "");
  const [uni, setUni] = useState<UniCode>(initialUni || "All");

  const timerRef = useRef<number | null>(null);

  // ✅ auto-search (debounce)
  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => {
      const next = buildQs({
        uni,
        q: q.trim() || undefined,
      });
      router.replace(`${pathname}${next}`, { scroll: false });
    }, 350);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [q, uni, pathname, router]);

  // ✅ keep state synced if user navigates back/forward
  useEffect(() => {
    setQ(initialQ || "");
    setUni(initialUni || "All");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQ, initialUni]);

  const tabs = useMemo(() => UNI_TABS, []);

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Glass panel */}
      <div className="rounded-3xl border border-white/50 bg-white/55 backdrop-blur-2xl shadow-[0_20px_60px_rgba(2,6,23,0.08)]">
        <div className="p-4 sm:p-5 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by project title or lead researcher…"
              className="w-full h-12 pl-12 pr-12 rounded-2xl border border-slate-200/70 bg-white/80 outline-none shadow-sm focus:ring-2 focus:ring-blue-300"
            />
            {q.trim().length > 0 && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl hover:bg-slate-100/70 inline-flex items-center justify-center"
                aria-label="Clear search"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>
            )}
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pb-1">
            {tabs.map((code) => {
              const active = code === uni;
              const count = counts[code] ?? 0;
              const disabled = code !== "All" && count === 0;

              return (
                <button
                  key={code}
                  type="button"
                  disabled={disabled}
                  onClick={() => setUni(code)}
                  className={[
                    "px-4 py-2 rounded-xl text-sm font-extrabold transition border inline-flex items-center gap-2",
                    active
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white/70 text-slate-700 border-slate-200 hover:bg-white",
                    disabled ? "opacity-45 cursor-not-allowed" : "",
                  ].join(" ")}
                  title={disabled ? "Coming soon" : undefined}
                >
                  <span>{code}</span>
                  <span
                    className={[
                      "text-xs px-2 py-0.5 rounded-full",
                      active ? "bg-white/15 text-white" : "bg-slate-100 text-slate-600",
                    ].join(" ")}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hint */}
          <div className="text-center text-xs text-slate-500 pb-1">
            Type to search instantly. Use tabs to filter by university.
          </div>
        </div>
      </div>
    </div>
  );
}
