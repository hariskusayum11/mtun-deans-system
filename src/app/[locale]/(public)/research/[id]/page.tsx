import { db } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Mail,
  Phone,
  University as UniversityIcon,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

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

export default async function ResearchDetailPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const t = await getTranslations("Research.page");

  const project = await db.researchProject.findUnique({
    where: { id: params.id },
    include: {
      collaborators: true,
      staff: {
        include: {
          university: true,
        },
      },
    },
  });

  if (!project) return notFound();

  const status = project.status || t("defaultStatus");
  const created = formatDate(project.created_at);
  const updated = formatDate(project.updated_at);

  const staffName = project.staff?.name || "N/A";
  const staffImage =
    project.staff?.image_url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      staffName
    )}&background=f1f5f9&color=1e3a8a&size=256`;

  const uniCode = project.staff?.university?.short_code || "MTUN";
  const uniName = project.staff?.university?.name || "MTUN Member University";
  const uniWebsite = project.staff?.university?.website;

  return (
    <div className="min-h-screen font-sans bg-slate-50 overflow-x-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-56 -left-44 h-[760px] w-[760px] rounded-full bg-blue-300/30 blur-[160px]" />
          <div className="absolute -top-40 -right-44 h-[700px] w-[700px] rounded-full bg-cyan-300/24 blur-[170px]" />
          <div className="absolute -bottom-72 left-1/3 h-[820px] w-[820px] rounded-full bg-indigo-300/26 blur-[180px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.7),transparent_60%)]" />
          <div className="absolute inset-0 bg-white/15 backdrop-blur-[12px]" />
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10 py-10 lg:py-12">
          {/* top nav */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/research"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-700 hover:text-blue-700 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Research
              </Link>

              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 ${statusStyle(
                    status
                  )}`}
                >
                  {status}
                </Badge>
                <Badge className="bg-blue-600 text-white border-none text-[10px] font-black uppercase tracking-widest">
                  {uniCode}
                </Badge>
              </div>
            </div>

            {/* title */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 text-blue-700 text-xs font-black tracking-widest border border-white/60 w-fit">
                <FlaskConical className="w-4 h-4" />
                RESEARCH PROJECT
              </div>

              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                {project.title}
              </h1>

              <p className="text-base text-slate-600 font-medium max-w-3xl leading-relaxed">
                {project.description || t("defaultDescription")}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-slate-600">
                {created && (
                  <div className="inline-flex items-center gap-2 font-bold">
                    <CalendarDays className="w-4 h-4 text-slate-400" />
                    Created: <span className="text-slate-800">{created}</span>
                  </div>
                )}
                {updated && (
                  <div className="inline-flex items-center gap-2 font-bold">
                    <CalendarDays className="w-4 h-4 text-slate-400" />
                    Updated: <span className="text-slate-800">{updated}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <main className="container mx-auto px-6 max-w-7xl py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* MAIN */}
          <div className="lg:col-span-8 space-y-6">
            {/* Overview card */}
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Overview
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {project.description || t("defaultDescription")}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="border-slate-200 text-slate-700 bg-slate-50">
                  Status: <span className="ml-1 font-extrabold">{status}</span>
                </Badge>
                <Badge variant="outline" className="border-slate-200 text-slate-700 bg-slate-50">
                  Network: <span className="ml-1 font-extrabold">MTUN</span>
                </Badge>
              </div>
            </div>

            {/* Collaborators */}
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Collaborators
                  </h2>
                  <p className="text-xs text-slate-500 font-bold">
                    External partners involved in this project
                  </p>
                </div>
              </div>

              {project.collaborators?.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.collaborators.map((c) => (
                    <Badge
                      key={c.id}
                      variant="outline"
                      className="bg-white border-slate-200 text-slate-700 font-bold"
                    >
                      {c.name}
                    </Badge>
                  ))}
                </div>
              ) : (
                <div className="mt-5 text-sm text-slate-600">
                  No collaborators listed yet.
                </div>
              )}
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="lg:col-span-4 space-y-6">
            {/* Lead researcher */}
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 bg-white shrink-0">
                  <Image src={staffImage} alt={staffName} fill className="object-cover" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Lead Researcher
                    </p>
                  </div>
                  <p className="mt-1 text-base font-extrabold text-slate-900 line-clamp-1">
                    {staffName}
                  </p>
                  <p className="text-sm text-slate-600 font-bold line-clamp-1">
                    {project.staff?.position || "Academic Staff"}
                  </p>
                </div>

                <Badge className="bg-blue-600 text-white border-none text-[10px] font-black uppercase tracking-widest">
                  {uniCode}
                </Badge>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <UniversityIcon className="w-4 h-4" />
                    University
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900 line-clamp-2">
                    {uniName}
                  </div>

                  {uniWebsite && (
                    <a
                      href={uniWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 hover:underline"
                    >
                      Visit university website <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {(project.staff?.email || project.staff?.phone) && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Contact
                    </div>

                    {project.staff?.email && (
                      <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <span className="truncate">{project.staff.email}</span>
                      </div>
                    )}

                    {project.staff?.phone && (
                      <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <span className="truncate">{project.staff.phone}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* CTA */}
              {project.staff?.id && (
                <div className="mt-6">
                  <Link
                    href={`/staff/${project.staff.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-2xl bg-slate-900 text-white font-extrabold hover:bg-black transition"
                  >
                    View researcher profile <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* Quick facts */}
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6 sm:p-7">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Quick facts
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    Status
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900">
                    {status}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    University
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900">
                    {uniCode}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 col-span-2">
                  <div className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    Last updated
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900">
                    {updated || created || "—"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* bottom spacing */}
        <div className="py-8" />
      </main>
    </div>
  );
}
