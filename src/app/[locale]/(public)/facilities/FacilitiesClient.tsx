"use client";

import { useMemo, useState } from "react";
import { ChevronRight, MapPin, Building2, Microscope, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Facility = {
  id: string;
  name: string;
  description?: string | null;
  location?: string | null;
  image_url?: string | null;
  university?: {
    short_code?: string | null;
    name?: string | null;
  } | null;
};

export default function FacilitiesClient({
  facilities,
  labels,
}: {
  facilities: Facility[];
  labels: any;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return facilities;

    return facilities.filter((f) => {
      return (
        f.name?.toLowerCase().includes(q) ||
        f.description?.toLowerCase().includes(q) ||
        f.location?.toLowerCase().includes(q) ||
        f.university?.short_code?.toLowerCase().includes(q) ||
        f.university?.name?.toLowerCase().includes(q)
      );
    });
  }, [query, facilities]);

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {/* Hero */}
      <section className="w-full py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl space-y-6">

          <nav className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-blue-600">
              {labels.home}
            </Link>
            <ChevronRight className="h-3 w-3 mx-2" />
            <span className="text-slate-600">{labels.breadcrumb}</span>
          </nav>

          <div>
            <h1 className="text-4xl md:text-5xl font-black text-blue-950 tracking-tight">
              {labels.title} <span className="text-blue-600">{labels.titleAccent}</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mt-3">
              {labels.desc}
            </p>
          </div>

          {/* 🔎 SEARCH BAR เด่น ๆ */}
          <div className="pt-4">
            <div className="relative max-w-2xl">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search facilities, university, or location..."
                className={cn(
                  "w-full h-14 pl-14 pr-5 rounded-3xl border border-slate-200",
                  "bg-slate-100 focus:bg-white focus:outline-none",
                  "focus:ring-2 focus:ring-blue-200 text-base font-medium"
                )}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-100">
            <Microscope className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-blue-950">
              {labels.noResults}
            </h3>
            <p className="text-slate-500 mt-2">
              {labels.noResultsSub}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((facility) => {
              const img =
                facility.image_url ||
                "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop";

              return (
                <div
                  key={facility.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all group"
                >
                  <div className="relative h-[220px] w-full overflow-hidden">
                    <Image
                      src={img}
                      alt={facility.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-black text-blue-950 group-hover:text-blue-600">
                      {facility.name}
                    </h3>

                    <p className="text-slate-600 text-sm line-clamp-2">
                      {facility.description || labels.defaultDescription}
                    </p>

                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {facility.location || labels.defaultLocation}
                      </span>
                      <span className="font-bold text-blue-600">
                        {facility.university?.short_code}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
