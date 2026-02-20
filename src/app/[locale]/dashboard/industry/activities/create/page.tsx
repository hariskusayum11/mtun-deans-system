import { auth } from "@/lib/auth";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import React from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import ActivityForm from "@/components/industry/ActivityForm";
import { getCompaniesListForSelect } from "@/actions/industry";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export default async function CreateIndustryActivityPage() {
  const session = await auth();
  const t = await getTranslations("Industry");
  const tCommon = await getTranslations("Dashboard.Common");

  if (!session?.user) {
    redirect("/login");
  }

  const allowedRoles = [Role.super_admin, Role.dean, Role.data_entry];
  if (!allowedRoles.includes(session.user.role)) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied</div>;
  }

  const companiesList = await getCompaniesListForSelect();

  return (
    <div className="flex-1 space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/industry/activities">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {t("form.titleAdd")}
            </h1>
            <p className="text-muted-foreground">
              {t("form.descriptionAdd")}
            </p>
          </div>
        </div>
      </div>

      <Separator />

      <div className="w-full"> {/* Removed mx-auto max-w-3xl */}
        <div className="border rounded-xl p-6 bg-white shadow-sm">
          <ActivityForm
            universityId={session.user.universityId || ""}
            companiesList={companiesList}
          />
        </div>
      </div>
    </div>
  );
}
