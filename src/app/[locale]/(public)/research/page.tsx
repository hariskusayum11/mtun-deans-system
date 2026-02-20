import { db } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  FlaskConical,
  University as UniversityIcon,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ResearchFiltersClient from "@/components/research/ResearchFiltersClient";

type UniCode = "All" | "UniMAP" | "UTeM" | "UMPSA" | "UTHM";
const UNI_TABS: UniCode[] = ["All", "UniMAP", "UTeM", "UMPSA", "UTHM"];

function statusStyle(statusRaw?: string) {
  const s = (statusRaw || "Ongoing").toLowerCase();
  if (s.includes("complete") || s.includes("completed") || s.includes("done"))
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (s.includes("pending")) return "bg-amber-50 text-amber-700 border-amber-200";
  if (s.includes("reject")) return "bg-rose-50 text-rose-700 border-rose-200";
  return "bg-slate-50 text-slate-700 border-slate-200";
}

function formatDate(d?: Date) {
  if (!d) return null;
  try {
    return new Date(d).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return null;
  }
}

async function getResearchData(opts: { q: string; uni: UniCode }) {
  const q = opts.q.trim();
  const uni = opts.uni;

  const where: any = {};
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { staff: { name: { contains: q, mode: "insensitive" } } },
    ];
  }
  if (uni !== "All") {
    where.staff = { university: { short_code: uni } };
  }

  try {
    return await db.researchProject.findMany({
      where,
      include: {
        staff: { include: { university: true } },
      },
      orderBy: { created_at: "desc" },
    });
  } catch (e) {
    console.error("Error fetching research projects:", e);
    return [];
  }
}

async function getCountsByUniversity(q: string) {
  const query = q.trim();

  const where: any = {};
  if (query) {
    where.OR = [
      { title: { contains: query, mode: "insensitive" } },
      { staff: { name: { contains: query, mode: "insensitive" } } },
    ];
  }

  const list = await db.researchProject.findMany({
    where,
    select: {
      id: true,
      staff: { select: { university: { select: { short_code: true } } } },
    },
  });

  const counts: Record<UniCode, number> = {
    All: list.length,
    UniMAP: 0,
    UTeM: 0,
    UMPSA: 0,
    UTHM: 0,
  };

  for (const p of list) {
    const code = (p.staff?.university?.short_code || "") as UniCode;
    if (code && code in counts) counts[code] += 1;
  }

  return counts;
}

function ProjectCard({ project, t }: { project: any; t: any }) {
  const status = project.status || t("defaultStatus");
  const dateLabel = formatDate(project.created_at);

  const staffName = project.staff?.name || "N/A";
  const uniCode = project.staff?.university?.short_code || "MTUN";
  const uniName = project.staff?.university?.name || "MTUN Member University";

  const staffImage =
    project.staff?.image_url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      staffName
    )}&background=f1f5f9&color=1e3a8a&size=128`;

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition">
      {/* subtle hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 -left-20 h-56 w-56 rounded-full bg-blue-300/20 blur-[70px]" />
        <div className="absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-cyan-300/16 blur-[80px]" />
      </div>

      <div className="relative p-6 sm:p-7 flex flex-col lg:flex-row gap-6 lg:gap-7 items-start lg:items-center">
        {/* LEFT */}
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 border border-blue-100 shadow-sm">
              <FlaskConical className="w-5 h-5" />
            </div>

            <Badge
              variant="outline"
              className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 ${statusStyle(
                status
              )}`}
            >
              {status}
            </Badge>

            {dateLabel && (
              <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-500">
                <CalendarDays className="w-4 h-4" />
                {dateLabel}
              </div>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight group-hover:text-blue-700 transition-colors line-clamp-2">
            {project.title}
          </h3>

          <p className="text-sm text-slate-600 font-medium leading-relaxed line-clamp-2">
            {project.description || t("defaultDescription")}
          </p>

          <div className="lg:hidden pt-1">
            <Link
              href={`/research/${project.id}`}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 hover:underline"
            >
              {t("viewDetails")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full lg:w-[340px] shrink-0">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <Image src={staffImage} alt={staffName} fill className="object-cover" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <UserRound className="w-4 h-4 text-slate-400" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {t("leadResearcher")}
                  </p>
                </div>
                <p className="text-sm font-extrabold text-slate-900 line-clamp-1">
                  {staffName}
                </p>
              </div>

              <div className="ml-auto">
                <Badge className="bg-blue-600 text-white border-none text-[10px] font-black uppercase tracking-widest">
                  {uniCode}
                </Badge>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                <UniversityIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  {t("university")}
                </p>
                <p className="text-sm font-bold text-slate-800 line-clamp-1">{uniName}</p>
              </div>
            </div>

            <div className="hidden lg:block pt-4">
              <Link
                href={`/research/${project.id}`}
                className="inline-flex items-center gap-2 text-xs font-black text-blue-700 uppercase tracking-widest group/link"
              >
                {t("viewDetails")}
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ResearchPage({
  searchParams,
}: {
  searchParams?: { q?: string; uni?: UniCode };
}) {
  const t = await getTranslations("Research.page");

  const q = (searchParams?.q || "").toString();
  const uniFromUrl = (searchParams?.uni || "All") as UniCode;
  const activeUni: UniCode = UNI_TABS.includes(uniFromUrl) ? uniFromUrl : "All";

  const [projects, counts] = await Promise.all([
    getResearchData({ q, uni: activeUni }),
    getCountsByUniversity(q),
  ]);

  const grouped =
    activeUni === "All"
      ? projects.reduce((acc: Record<string, any[]>, p: any) => {
          const code = p.staff?.university?.short_code || "MTUN";
          acc[code] = acc[code] || [];
          acc[code].push(p);
          return acc;
        }, {})
      : null;

  return (
    <div className="min-h-screen font-sans bg-slate-50 overflow-x-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-200">
        {/* ✅ ทำพื้นหลังให้ “ต่างจากการ์ด” ชัดขึ้น */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-56 -left-44 h-[760px] w-[760px] rounded-full bg-blue-300/30 blur-[160px]" />
          <div className="absolute -top-40 -right-44 h-[700px] w-[700px] rounded-full bg-cyan-300/24 blur-[170px]" />
          <div className="absolute -bottom-72 left-1/3 h-[820px] w-[820px] rounded-full bg-indigo-300/26 blur-[180px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.7),transparent_60%)]" />
          <div className="absolute inset-0 bg-white/15 backdrop-blur-[12px]" />
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10 py-10 lg:py-12">
          <div className="space-y-5">
            <nav className="flex items-center text-xs font-black uppercase tracking-widest text-slate-400">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                {t("hero.breadcrumbs.home")}
              </Link>
              <ChevronRight className="h-3 w-3 mx-2" />
              <span className="text-slate-600">{t("hero.breadcrumbs.research")}</span>
            </nav>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 text-blue-700 text-xs font-black tracking-widest border border-white/60 w-fit">
                <FlaskConical className="w-4 h-4" />
                RESEARCH
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t("hero.title")} <span className="text-blue-600">{t("hero.titleAccent")}</span>
              </h1>

              <p className="text-base text-slate-600 font-medium max-w-2xl leading-relaxed">
                {t("hero.description")}
              </p>
            </div>

            {/* ✅ Search+Tabs กลางหน้า */}
            <div className="pt-2">
              <ResearchFiltersClient initialQ={q} initialUni={activeUni} counts={counts} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-10 lg:py-12">
        {projects.length === 0 ? (
          <div className="bg-white rounded-3xl p-14 text-center shadow-sm border border-slate-200">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6 border border-slate-200">
              <FlaskConical className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">{t("noResults")}</h3>
            <p className="text-slate-500 mt-2">{t("noResultsSub")}</p>
          </div>
        ) : activeUni === "All" && grouped ? (
          <div className="space-y-10">
            {["UniMAP", "UTeM", "UMPSA", "UTHM"].map((code) => {
              const list = grouped[code] || [];
              if (list.length === 0) return null;

              return (
                <section key={code} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-blue-700 shadow-sm">
                        <UniversityIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">{code}</div>
                        <div className="text-xs text-slate-500 font-bold">
                          {list.length} project{list.length > 1 ? "s" : ""}
                        </div>
                      </div>
                    </div>

                    {/* ให้ user กดดูเฉพาะมหาลัยได้ */}
                    <Link
                      href={`?uni=${code}${q.trim() ? `&q=${encodeURIComponent(q.trim())}` : ""}`}
                      className="text-sm font-extrabold text-blue-700 hover:underline inline-flex items-center gap-2"
                    >
                      View only {code} <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {list.map((p: any) => (
                      <ProjectCard key={p.id} project={p} t={t} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {projects.map((p: any) => (
              <ProjectCard key={p.id} project={p} t={t} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
