"use client";

import { useState } from "react";
import { PlusCircle, Search, Filter, Edit, Trash2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import ProjectForm from "@/components/research/ProjectForm";
import { Role } from "@prisma/client";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useTranslations } from "next-intl";

interface ResearchClientProps {
  projects: any[];
  staffList: any[];
  partners: any[];
  userRole: Role;
}

export default function ResearchClient({ projects, staffList, partners, userRole }: ResearchClientProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const t = useTranslations("Dashboard.research");
  const tCommon = useTranslations("Dashboard.Common");

  // Mock filter options for status
  const statusFilterOptions = [
    { label: "All Status", value: "all" },
    { label: "Ongoing", value: "Ongoing" },
    { label: "Completed", value: "Completed" },
    { label: "Pending", value: "Pending" },
  ];

  // Filter projects based on search term
  const filteredProjects = projects.filter(
    (project: any) =>
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.staff?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Body Section (Table) */}
      <div className="p-0 overflow-x-auto">
        <DataTable
          columns={columns}
          data={projects} // Pass original projects to DataTable for internal filtering
          searchKey="title" // Search by Research Title
          filterColumn="status" // Assuming 'status' is a filterable column
          filterOptions={statusFilterOptions}
          addNewLink="/dashboard/research/create"
          addNewLabel={t("addProject")}
        />
      </div>
    </>
  );
}
