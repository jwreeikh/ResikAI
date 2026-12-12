import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { readDb } from "@/lib/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Khusus Administrator." }, { status: 403 });
  }

  const db = readDb();
  const categoryCount: Record<string, number> = {
    Organik: 0,
    Anorganik: 0,
    Residu: 0,
    B3: 0,
  };

  for (const h of db.scanHistories) {
    categoryCount[h.analysis.category] = (categoryCount[h.analysis.category] || 0) + 1;
  }

  return NextResponse.json({
    totalUsers: db.users.length,
    totalScans: db.scanHistories.length,
    totalLocations: db.dropoffLocations.length,
    categoryCount,
  });
}
