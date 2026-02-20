import { db } from "@/lib/db";
import CollaborationClient from "./CollaborationClient";

async function getCollaborationData() {
  try {
    // ❗️ตอนนี้ใน schema.prisma ของคุณ "ไม่มี" collaborationProject
    // ถ้าคุณยังไม่มี model สำหรับ collaboration จริงๆ
    // ให้ใช้ ResearchProject เป็นตัวแทนชั่วคราว (ร่วมกับ collaborators)
    const items = await db.researchProject.findMany({
      include: {
        staff: {
          include: {
            university: true,
          },
        },
        collaborators: true,
      },
      orderBy: { created_at: "desc" },
    });

    // ✅ map ให้เป็น shape ที่ CollaborationClient ใช้
    return items.map((it) => ({
      id: it.id,
      title: it.title,
      description: it.description,
      status: it.status,
      created_at: it.created_at,
      university: {
        short_code: it.staff?.university?.short_code ?? "MTUN",
        name: it.staff?.university?.name ?? "MTUN",
      },
      // ใช้ collaborator ตัวแรกเป็น partner (ชั่วคราว)
      partner: {
        name: it.collaborators?.[0]?.name ?? "Industry Partner",
        image_url: null,
      },
      lead_staff: {
        name: it.staff?.name ?? "",
        image_url: it.staff?.image_url ?? null,
      },
    }));
  } catch (e) {
    console.error("getCollaborationData error:", e);
    return [];
  }
}

export default async function CollaborationPage({
  params,
}: {
  params: { locale: string };
}) {
  const items = await getCollaborationData();

  return (
    <CollaborationClient
      locale={params.locale}
      items={items as any[]}
      labels={{
        badge: "COLLABORATION",
        title: "Strategic Collaborations",
        desc:
          "Discover how MTUN bridges the gap between academic research and industrial application through high-impact joint projects.",
        viewDetails: "View details",
        noResults: "No collaborations found",
        noResultsSub: "Try changing filters or clearing the search.",
      }}
    />
  );
}
