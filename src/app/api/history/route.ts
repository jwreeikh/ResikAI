import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const db = readDb();
  const items = db.scanHistories.filter((h) => h.userId === user.id);
  return NextResponse.json({ items });
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const db = readDb();
  db.scanHistories = db.scanHistories.filter((h) => !(h.id === id && h.userId === user.id));
  writeDb(db);

  return NextResponse.json({ ok: true });
}
