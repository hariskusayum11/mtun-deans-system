"use client";

import { useTranslations } from "next-intl";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "@/components/facilities/columns";
import { PlusCircle, Search, Filter } from "lucide-react";
import { Link } from "@/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";
import { getFacilities } from "@/actions/industry"; // Assuming getFacilities is now in industry actions
import { Facility } from "@/components/facilities/columns"; // Import Facility type

export default function FacilityManagementClient({ initialFacilities, userRole }: { initialFacilities: Facility[], userRole: string }) {
  const t = useTranslations("Facilities");
  const tCommon = useTranslations("Dashboard.Common");
  const [facilities, setFacilities] = useState<Facility[]>(initialFacilities);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Re-fetch facilities if initialFacilities change (e.g., after a server action)
  useEffect(() => {
    setFacilities(initialFacilities);
  }, [initialFacilities]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredFacilities = facilities.filter(facility =>
    facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (facility.location && facility.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (facility.university?.name && facility.university.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (facility.university?.short_code && facility.university.short_code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#F6F8FC] p-4 space-y-4 w-full max-w-full">
      
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            Facilities
          </h2>
          <p className="text-muted-foreground text-sm">
            Manage laboratories and specialized equipment across the MTUN network.
          </p>
        </div>
        {/* Removed the standalone Add button */}
      </div>

      {/* The White Card Container - wraps DataTable */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Body Section (Table) */}
        <div className="p-0 overflow-x-auto">
          <DataTable 
            columns={columns} 
            data={initialFacilities}
            searchKey="name"
            addNewLink="/dashboard/facilities/create"
            addNewLabel="Facility"
            filterColumn="university"
            filterOptions={[
              { label: "UniMAP", value: "UNIMAP" },
              { label: "UTeM", value: "UTEM" },
              { label: "UMP", value: "UMP" },
              { label: "UTHM", value: "UTHM" }
            ]}
          />
        </div>
      </div>
    </div>
  );
}
