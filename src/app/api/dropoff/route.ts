import crypto from "crypto";
import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";
import { getCurrentUser } from "@/lib/auth";
import type { WasteCategory } from "@/types";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") as WasteCategory | null;
  const db = readDb();

  const locations = category
    ? db.dropoffLocations.filter((l) => l.acceptedCategories.includes(category))
    : db.dropoffLocations;

  return NextResponse.json({ locations });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Khusus Administrator." }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();
  const newLoc = {
    id: `loc-${crypto.randomUUID()}`,
    name: String(body.name || "").trim(),
    locationType: body.locationType || "Bank Sampah",
    acceptedCategories: Array.isArray(body.acceptedCategories) ? body.acceptedCategories : ["Anorganik"],
    address: String(body.address || "").trim(),
    city: String(body.city || "Kota Anda").trim(),
    mapsUrl: String(body.mapsUrl || "https://www.google.com/maps").trim(),
    operatingHours: String(body.operatingHours || "Senin–Sabtu, 08.00–16.00 WIB").trim(),
    phone: String(body.phone || "-").trim(),
  };

  if (!newLoc.name || !newLoc.address) {
    return NextResponse.json({ error: "Nama lokasi dan alamat wajib diisi." }, { status: 400 });
  }

  db.dropoffLocations.unshift(newLoc);
  writeDb(db);
  return NextResponse.json({ location: newLoc }, { status: 201 });
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Khusus Administrator." }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID lokasi wajib disertakan." }, { status: 400 });
  }

  const db = readDb();
  db.dropoffLocations = db.dropoffLocations.filter((l) => l.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
