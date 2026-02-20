"use client";

import { useTranslations } from "next-intl";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";
import { PlusCircle } from "lucide-react";
import { Link } from "@/navigation";
import { Button } from "@/components/ui/button";
import { CompanyWithUniversity } from "@/types/industry"; // Import CompanyWithUniversity type

export default function IndustryClient({ initialCompanies, userRole, sectors }: { initialCompanies: CompanyWithUniversity[], userRole: string, sectors: string[] }) {
  const t = useTranslations("Industry");
  const tCommon = useTranslations("Dashboard.Common"); // Corrected namespace

  // Remove the "All Sectors" option from here, as DataTable handles it automatically
  const sectorFilterOptions = sectors.map(s => ({ label: s, value: s }));

  return (
    <div className="min-h-screen bg-[#F6F8FC] p-4 space-y-4 w-full max-w-full">
      
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            {t("hero.title")} {t("hero.titleAccent")}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t("hero.description")}
          </p>
        </div>
        {/* The "Add Partner" button is now handled by the DataTable component */}
      </div>

      {/* The White Card Container - wraps DataTable */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Body Section (Table) */}
        <div className="p-0 overflow-x-auto">
          <DataTable 
            columns={columns} 
            data={initialCompanies} // Pass original data
            searchKey="name" // Search by Company Name
            filterColumn="sector" // Filter by Sector
            filterOptions={sectorFilterOptions}
            addNewLink="/dashboard/industry/create"
            addNewLabel={`${tCommon("add")} ${t("form.titleAdd").split(" ")[2]}`}
          />
        </div>
      </div>
    </div>
  );
}
