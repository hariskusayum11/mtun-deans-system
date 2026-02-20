"use client";

import { useTranslations } from "next-intl";
import { columns } from "./columns";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAllIndustryActivities } from "@/actions/industry";
import { ActivityTableItem } from "@/types/industry";

export default function IndustryActivitiesClient() {
  const t = useTranslations("Dashboard.dataEntry");
  const tCommon = useTranslations("Dashboard.Common");
  const router = useRouter();
  const [activities, setActivities] = useState<ActivityTableItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const fetchedActivities = await getAllIndustryActivities();
        setActivities(fetchedActivities);
      } catch (err) {
        console.error("Failed to fetch industry activities:", err);
        setError("Failed to load activities.");
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <p>{tCommon("loading")}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-full text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t("activities")}</h1>
        {/* Removed the standalone Add button */}
      </div>
      <DataTable
        columns={columns}
        data={activities}
        searchKey="name"
        addNewLink="/dashboard/industry/activities/create"
        addNewLabel="Activity"
        filterColumn="type"
        filterOptions={[
          { label: "MOU / Agreement", value: "mou" },
          { label: "Research", value: "research" },
          { label: "Academic Service", value: "academic" },
          { label: "Internship", value: "internship" },
          { label: "CSR", value: "csr" }
        ]}
      />
    </div>
  );
}
