"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type NewsItem = {
  id: string;
  title: string;
  date: string | Date;
  type?: "research" | "industry" | "event" | string;
  image_url?: string | null;
  excerpt?: string | null;
};

function typeStyle(type?: string) {
  const t = (type || "").toLowerCase();
  if (t === "research") return { label: "RESEARCH", cls: "bg-blue-600 text-white" };
  if (t === "industry") return { label: "INDUSTRY", cls: "bg-orange-500 text-white" };
  if (t === "event" || t === "events") return { label: "EVENT", cls: "bg-emerald-600 text-white" };
  return { label: "UPDATE", cls: "bg-slate-800 text-white" };
}

function formatDate(d: any) {
  return new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function NewsTicker({
  locale,
  items,
  viewAllHref = "/news",
  badge = "UPDATES",
  title = "News & Events",
  description = "Latest announcements and updates across MTUN.",
  intervalMs = 3200,
}: {
  locale: string;
  items: NewsItem[];
  viewAllHref?: string;
  badge?: string;
  title?: string;
  description?: string;
  intervalMs?: number;
}) {
  const list = useMemo(() => (items || []).filter((x) => x?.title).slice(0, 12), [items]);
  const featured = list[0];
  const rail = list.slice(1);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  // auto-scroll rail
  useEffect(() => {
    if (!scrollerRef.current) return;
    if (paused) return;
    if (rail.length <= 1) return;

    const el = scrollerRef.current;
    const timer = setInterval(() => {
      const card = el.querySelector<HTMLElement>("[data-news-card='1']");
      const step = card ? card.offsetWidth + 16 : 360; // 16 = gap-4
      el.scrollBy({ left: step, behavior: "smooth" });

      // loop back when near end
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [paused, rail.length, intervalMs]);

  return (
    <section className="py-14 lg:py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header (แน่นขึ้น ไม่โล่ง) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="text-blue-700 font-black uppercase tracking-widest text-sm">
                {badge}
              </span>
              <span className="h-px w-10 bg-slate-200" />
            </div>

            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h2>

            <p className="text-slate-600 max-w-2xl">{description}</p>
          </div>

          <Button
            asChild
            variant="outline"
            className="rounded-2xl border-slate-200 font-bold h-11 px-6 w-fit"
          >
            <Link href={viewAllHref}>View All News</Link>
          </Button>
        </div>

        {/* Layout: Featured + Auto rail */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured */}
          <div className="lg:col-span-5">
            {!featured ? (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 text-slate-700">
                <div className="font-extrabold text-slate-900">No news yet</div>
                <div className="mt-2 text-sm text-slate-600">
                  Add some news/events to show here.
                </div>
              </div>
            ) : (
              <Link
                href={`/${locale}/news/${featured.id}`}
                className="group block h-full"
              >
                <article className="h-full rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:shadow-xl transition">
                  {/* image */}
                  <div className="relative h-56 lg:h-64 bg-slate-100">
                    {featured.image_url ? (
                      <Image
                        src={featured.image_url}
                        alt={featured.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 460px, 100vw"
                        priority
                      />
                    ) : (
                      <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.18),transparent_55%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,rgba(34,211,238,0.14),transparent_55%)]" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-2xl bg-white/90 border border-slate-200 shadow-sm flex items-center justify-center text-slate-500">
                            <Newspaper className="w-8 h-8" />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <Badge className={cn("px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-none shadow-lg", typeStyle(featured.type).cls)}>
                        {typeStyle(featured.type).label}
                      </Badge>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/60 via-black/15 to-transparent">
                      <div className="flex items-center gap-2 text-white/85 text-xs font-black uppercase tracking-[0.2em]">
                        <CalendarDays className="w-4 h-4" />
                        {formatDate(featured.date)}
                      </div>
                      <h3 className="mt-2 text-white text-2xl font-extrabold leading-tight line-clamp-2 group-hover:text-blue-100 transition-colors">
                        {featured.title}
                      </h3>
                    </div>
                  </div>

                  {/* content */}
                  <div className="p-6 space-y-3">
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {featured.excerpt || "Read the full announcement for details and updates."}
                    </p>

                    <div className="pt-1 inline-flex items-center gap-2 text-blue-700 font-extrabold">
                      Read more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            )}
          </div>

          {/* Auto rail */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-5 lg:p-6 h-full">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="text-xs font-black tracking-[0.22em] text-slate-500 uppercase">
                  Latest announcements
                </div>
                <div className="h-px flex-1 bg-slate-100" />
              </div>

              {/* scroll area */}
              <div
                ref={scrollerRef}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className={cn(
                  "flex gap-4 overflow-x-auto scroll-smooth",
                  "pb-2 pr-1",
                  "[scrollbar-width:none] [-ms-overflow-style:none]",
                  " [&::-webkit-scrollbar]:hidden"
                )}
              >
                {rail.length === 0 ? (
                  <div className="text-slate-600 text-sm">No more news yet.</div>
                ) : (
                  rail.map((n, idx) => {
                    const meta = typeStyle(n.type);
                    return (
                      <Link
                        key={n.id ?? idx}
                        href={`/${locale}/news/${n.id}`}
                        className="group"
                        data-news-card={idx === 0 ? "1" : undefined}
                      >
                        <article
                          className={cn(
                            "w-[320px] sm:w-[360px] flex-shrink-0",
                            "rounded-2xl border border-slate-200 bg-white",
                            "hover:shadow-lg hover:border-blue-200 transition overflow-hidden"
                          )}
                        >
                          <div className="relative h-36 bg-slate-100">
                            {n.image_url ? (
                              <Image
                                src={n.image_url}
                                alt={n.title}
                                fill
                                className="object-cover"
                                sizes="360px"
                              />
                            ) : (
                              <div className="absolute inset-0">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.14),transparent_55%)]" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-500">
                                    <Newspaper className="w-6 h-6" />
                                  </div>
                                </div>
                              </div>
                            )}

                            <div className="absolute top-3 left-3">
                              <Badge className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-none shadow", meta.cls)}>
                                {meta.label}
                              </Badge>
                            </div>
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.18em]">
                              {formatDate(n.date)}
                            </div>

                            <h4 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors">
                              {n.title}
                            </h4>

                            <p className="text-sm text-slate-600 line-clamp-2">
                              {n.excerpt || "Open to read details."}
                            </p>

                            <div className="pt-1 text-sm font-extrabold text-blue-700 inline-flex items-center gap-2">
                              Open <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </article>
                      </Link>
                    );
                  })
                )}
              </div>

              <div className="mt-3 text-xs text-slate-400">
                Tip: Hover to pause auto-scroll. You can also swipe/scroll horizontally.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
