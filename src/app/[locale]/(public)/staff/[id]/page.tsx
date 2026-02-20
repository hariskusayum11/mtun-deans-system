// src/app/[locale]/(public)/staff/[id]/page.tsx

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default async function StaffProfilePage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const staff = await db.staff.findUnique({
    where: { id: params.id },
    include: {
      university: true,
      research_projects: {
        orderBy: { created_at: "desc" },
        include: { collaborators: true },
      },
    },
  });

  if (!staff) return notFound();

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 max-w-6xl py-12">
        {/* Breadcrumb */}
        <div className="text-sm text-slate-500">
          <Link href={`/${params.locale}/staff`} className="hover:underline">
            Staff
          </Link>{" "}
          <span className="mx-2">/</span>
          <span className="text-slate-700">{staff.name}</span>
        </div>

        {/* Header */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-100">
                {staff.image_url ? (
                  <Image
                    src={staff.image_url}
                    alt={staff.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 320px, 100vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl font-extrabold text-slate-400">
                    {staff.name?.trim()?.[0] ?? "M"}
                  </div>
                )}
              </div>

              <div className="mt-5">
                <div className="text-2xl font-extrabold text-slate-900">
                  {staff.name}
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge className="bg-blue-50 text-blue-700 border border-blue-100">
                    {staff.university?.short_code ?? "MTUN"}
                  </Badge>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                    {staff.position}
                  </Badge>
                </div>

                <Separator className="my-5" />

                <div className="space-y-2 text-sm">
                  <div>
                    <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                      Department
                    </div>
                    <div className="text-slate-800">{staff.department}</div>
                  </div>

                  {staff.faculty ? (
                    <div>
                      <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                        Faculty
                      </div>
                      <div className="text-slate-800">{staff.faculty}</div>
                    </div>
                  ) : null}

                  {staff.expertise ? (
                    <div>
                      <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                        Expertise
                      </div>
                      <div className="text-slate-800">{staff.expertise}</div>
                    </div>
                  ) : null}

                  {staff.email ? (
                    <div>
                      <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                        Email
                      </div>
                      <div className="text-slate-800">{staff.email}</div>
                    </div>
                  ) : null}

                  {staff.phone ? (
                    <div>
                      <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                        Phone
                      </div>
                      <div className="text-slate-800">{staff.phone}</div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Research Projects */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                    Research
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 mt-1">
                    Research Projects
                  </div>
                  <p className="text-slate-600 mt-2">
                    Projects associated with this staff member.
                  </p>
                </div>

                <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                  {staff.research_projects.length} projects
                </Badge>
              </div>

              <Separator className="my-6" />

              {staff.research_projects.length === 0 ? (
                <div className="text-slate-600">
                  No research projects available yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {staff.research_projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-slate-200 p-5 hover:bg-slate-50 transition"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="text-lg font-extrabold text-slate-900">
                          {p.title}
                        </div>

                        <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100">
                          {p.status ?? "Ongoing"}
                        </Badge>
                      </div>

                      {p.description ? (
                        <p className="text-slate-600 mt-2 leading-relaxed">
                          {p.description}
                        </p>
                      ) : null}

                      {/* Collaborators */}
                      {p.collaborators?.length ? (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold tracking-wider text-slate-500 uppercase mr-1">
                            Collaborators:
                          </span>
                          {p.collaborators.map((c) => (
                            <Badge
                              key={c.id}
                              variant="secondary"
                              className="bg-slate-100 text-slate-700"
                            >
                              {c.name}
                            </Badge>
                          ))}
                        </div>
                      ) : null}

                      <div className="mt-4 text-xs text-slate-500">
                        Created:{" "}
                        {new Date(p.created_at).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Optional: University box */}
            <div className="mt-6 rounded-3xl border border-slate-200 bg-white shadow-sm p-6">
              <div className="text-xs font-bold tracking-wider text-blue-700 uppercase">
                University
              </div>
              <div className="mt-2 text-xl font-extrabold text-slate-900">
                {staff.university.name}
              </div>
              {staff.university.website ? (
                <div className="mt-2">
                  <a
                    href={staff.university.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 font-semibold hover:underline"
                  >
                    Visit university website
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
