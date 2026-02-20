"use client";

import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./components/cell-action";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type Staff = {
  id: string;
  name: string;
  email: string | null;
  position: string;
  department: string;
  imageUrl?: string | null; // Added imageUrl to Staff type
  university: {
    name: string;
    short_code: string;
  } | null;
};

export const columns: ColumnDef<Staff>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const staff = row.original;
      return (
        <div className="flex items-center gap-x-4">
          <Avatar>
            <AvatarImage src={staff.imageUrl || ""} alt={staff.name} />
            <AvatarFallback>{staff.name?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="font-bold text-slate-900">{staff.name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => {
      const staff = row.original;
      return (
        <div className="text-sm text-slate-600">{staff.email || "N/A"}</div>
      );
    },
  },
  {
    accessorKey: "department",
    header: "Department",
    cell: ({ row }) => {
      const staff = row.original;
      return (
        <div className="text-sm text-slate-600">{staff.department}</div>
      );
    },
  },
  {
    accessorKey: "position",
    header: "Position",
    cell: ({ row }) => {
      const staff = row.original;
      return (
        <div className="text-sm text-slate-600">{staff.position}</div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
