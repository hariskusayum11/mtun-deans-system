import { db } from "@/lib/db";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import StaffDirectoryClient from "./StaffDirectoryClient";

async function getStaffData() {
  try {
    const staff = await db.staff.findMany({
      include: { university: true },
      orderBy: { name: "asc" },
    });
    return staff;
  } catch (error) {
    console.error("Error fetching staff:", error);
    return [];
  }
}

export default async function StaffPage({
  params,
}: {
  params: { locale: string };
}) {
  const t = await getTranslations("Staff");
  const staffMembers = await getStaffData();

  // ✅ อย่าเรียก key ที่ไม่มี (กัน IntlError)
  const searchPlaceholder =
    (t as any).has?.("searchPlaceholder")
      ? t("searchPlaceholder")
      : "Search by name, position, department…";

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {/* Glass Hero Banner */}
      <section className="w-full py-16 md:py-20 bg-white/60 backdrop-blur-md border-b border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#E0F2FE,transparent)] opacity-40" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="space-y-4">
            <nav className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-400">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                {t("hero.breadcrumbs.home")}
              </Link>
              <ChevronRight className="h-3 w-3 mx-2" />
              <span className="text-slate-600">{t("hero.breadcrumbs.staff")}</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 tracking-tighter">
              {t("hero.title")}{" "}
              <span className="text-blue-600">{t("hero.titleAccent")}</span>
            </h1>

            <p className="text-lg text-slate-600 font-medium max-w-2xl leading-relaxed">
              {t("hero.description")}
            </p>
          </div>

          {/* ✅ Client component */}
          <div className="mt-10">
            <StaffDirectoryClient
              locale={params.locale}
              staffMembers={staffMembers}
              labels={{
                searchPlaceholder,
                noResults: t("noResults"),
                noResultsSub: t("noResultsSub"),
                viewProfile: t("viewProfile"),
              }}
            />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-14" />
    </div>
  );
}
