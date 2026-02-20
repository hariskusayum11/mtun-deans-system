"use client";

"use client";

import React, { useState } from "react";
import ActivityForm from "./ActivityForm"; // Import the new ActivityForm component
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

interface ActivityFormModalProps {
  companyId?: string;
  universityId: string;
  initialData?: any; // Use any for now, or define a more specific type if needed
  companiesList?: { id: string; name: string }[];
  trigger?: React.ReactNode;
}

export default function ActivityFormModal({
  companyId,
  universityId,
  initialData,
  companiesList,
  trigger,
}: ActivityFormModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-6 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95 gap-2">
            <Plus className="h-5 w-5" />
            Add New Activity
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] rounded-[2rem] p-0 overflow-hidden border-none [&>button]:hidden">
        <ActivityForm
          companyId={companyId}
          universityId={universityId}
          initialData={initialData}
          companiesList={companiesList}
          setOpen={setIsOpen}
        />
      </DialogContent>
    </Dialog>
  );
}
