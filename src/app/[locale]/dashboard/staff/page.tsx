import { getStaff } from "@/actions/data-actions";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";
import { PlusCircle } from "lucide-react";
import { Link } from "@/navigation";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";
import { Separator } from "@/components/ui/separator";

export default async function StaffManagementPage() {
  const session = await auth();
  const t = await getTranslations("Staff");

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;
  const staff = await getStaff();

  return (
    <div className="min-h-screen bg-[#F6F8FC] p-4 space-y-4 w-full max-w-full">
      
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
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

      {/* The White Card Container - wraps DataTable */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Body Section (Table) */}
        <div className="p-0 overflow-x-auto">
          <DataTable
            columns={columns}
            data={staff as any}
            searchKey="name"
            addNewLink="/dashboard/staff/create"
            addNewLabel="Staff"
            filterColumn="department"
            filterOptions={[
              { label: "Computer Science", value: "Computer Science" },
              { label: "Electrical Engineering", value: "Electrical Engineering" },
              { label: "Mechanical Engineering", value: "Mechanical Engineering" },
              { label: "Civil Engineering", value: "Civil Engineering" },
              { label: "Chemical Engineering", value: "Chemical Engineering" },
              { label: "Materials Engineering", value: "Materials Engineering" },
              { label: "Software Engineering", value: "Software Engineering" },
              { label: "Information Technology", value: "Information Technology" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
