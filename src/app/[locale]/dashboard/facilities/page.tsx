import { getFacilities } from "@/actions/industry"; // Corrected import path for getFacilities
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacilityManagementClient from "./FacilityManagementClient"; // Import the client component
import { getTranslations } from "next-intl/server"; // Added getTranslations
import { Role } from "@prisma/client"; // Import Role

export default async function FacilityManagementPage() {
  const session = await auth();
  const t = await getTranslations("Facilities"); // Assuming translations for page title/description

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;
  const facilities = await getFacilities();

  return (
    <FacilityManagementClient initialFacilities={facilities} userRole={user.role} />
  );
}
