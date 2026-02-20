import { getCompanies } from "@/actions/industry"; // Corrected import path for getCompanies
import { auth } from "@/lib/auth";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import IndustryClient from "./IndustryClient"; // Import the client component
import { getTranslations } from "next-intl/server";
import { CompanyWithUniversity } from "@/types/industry"; // Import the new type

export default async function IndustryPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const allowedRoles = [Role.super_admin, Role.dean, Role.data_entry];
  if (!allowedRoles.includes(session.user.role)) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied</div>;
  }

  const companies: CompanyWithUniversity[] = await getCompanies(); // Explicitly type companies
  
  // Extract unique sectors for the filter
  const sectors = Array.from(new Set(companies.map(c => c.sector).filter(Boolean))) as string[];

  return (
    <IndustryClient initialCompanies={companies} userRole={session.user.role} sectors={sectors} />
  );
}
