import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getResearchProjects } from "@/actions/research";
import { Role } from "@prisma/client";
import { db } from "@/lib/db";
import ResearchClient from "./research-client";
import { PlusCircle } from "lucide-react";
import { Link } from "@/navigation";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";
import { Separator } from "@/components/ui/separator";

export default async function ResearchManagementPage() {
  const session = await auth();
  const t = await getTranslations("Dashboard.research");

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;
  const projects = await getResearchProjects();

  const [staffList, partners] = await Promise.all([
    db.staff.findMany({
      where: user.role !== Role.super_admin ? { university_id: user.universityId as string } : {},
      select: {
        id: true,
        name: true,
        image_url: true,
      },
      orderBy: {
        name: "asc",
      },
    }),
    db.company.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  return (
    <div className="flex-1 space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            {t("title")}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t("description")}
          </p>
        </div>
      </div>

      <Separator />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <ResearchClient 
          projects={projects} 
          staffList={staffList} 
          partners={partners}
          userRole={user.role} 
        />
      </div>
    </div>
  );
}
