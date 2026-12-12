import crypto from "crypto";
import { NextResponse } from "next/server";
import { analyzeWasteImage } from "@/lib/gemini";
import { getCurrentUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const imageBase64 = String(body.imageBase64 || "");
    const mimeType = String(body.mimeType || "image/jpeg");
    const note = String(body.note || "");

    if (!imageBase64) {
      return NextResponse.json({ error: "Foto limbah wajib diunggah atau difoto terlebih dahulu." }, { status: 400 });
    }

    const analysis = await analyzeWasteImage(imageBase64, mimeType, note);
    const db = readDb();

    const recommendedLocations = db.dropoffLocations.filter((loc) =>
      loc.acceptedCategories.includes(analysis.category)
    );

    const user = await getCurrentUser();
    let historyId: string | null = null;

    if (user && analysis.isValidWaste) {
      historyId = `scan-${crypto.randomUUID()}`;
      db.scanHistories.unshift({
        id: historyId,
        userId: user.id,
        note,
        analysis,
        createdAt: new Date().toISOString(),
      });
      writeDb(db);
    }

    return NextResponse.json({
      historyId,
      analysis,
      recommendedLocations,
      savedToHistory: Boolean(historyId),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Terjadi kesalahan saat menganalisa foto.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
