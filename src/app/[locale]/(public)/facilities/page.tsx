import { db } from "@/lib/db";
import { getTranslations } from "next-intl/server";
import FacilitiesClient from "./FacilitiesClient";

async function getFacilitiesData() {
  try {
    const facilities = await db.facility.findMany({
      include: { university: true },
      orderBy: { created_at: "desc" },
    });
    return facilities;
  } catch (error) {
    console.error("Error fetching facilities:", error);
    return [];
  }
}

export default async function FacilitiesPage() {
  const t = await getTranslations("Facilities");
  const facilities = await getFacilitiesData();

  return (
    <FacilitiesClient
      facilities={facilities}
      labels={{
        home: t("hero.breadcrumbs.home"),
        breadcrumb: t("hero.breadcrumbs.facilities"),
        title: t("hero.title"),
        titleAccent: t("hero.titleAccent"),
        desc: t("hero.description"),
        noResults: t("noResults"),
        noResultsSub: t("noResultsSub"),
        defaultDescription: t("defaultDescription"),
        defaultLocation: t("defaultLocation"),
      }}
    />
  );
}
