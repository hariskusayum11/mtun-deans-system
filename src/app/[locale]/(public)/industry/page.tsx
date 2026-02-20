import { db } from "@/lib/db";
import IndustryPartnersClient from "./IndustryPartnersClient" ;

async function getIndustryPartners() {
  try {
    // ปรับ model/field ให้ตรงกับของคุณได้
    // สมมติ: db.company (เหมือนที่ drift เคยโชว์ว่ามีตาราง Company)
    const partners = await db.company.findMany({
      include: {
        university: true, // ถ้าคุณผูก company -> university hub
      },
      orderBy: { created_at: "desc" },
    });

    return partners;
  } catch (e) {
    console.error("Error fetching industry partners:", e);
    return [];
  }
}

export default async function IndustryPage({
  params,
}: {
  params: { locale: string };
}) {
  const partners = await getIndustryPartners();

  return (
    <div className="min-h-screen bg-slate-50">
      <IndustryPartnersClient locale={params.locale} partners={partners as any} />
    </div>
  );
}
