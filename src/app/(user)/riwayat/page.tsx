"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, LogIn, Camera } from "lucide-react";
import type { ScanHistoryItem } from "@/types";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";
import { CharHijabGirl } from "@/components/characters/ResikCharacters";

export default function RiwayatPage() {
  const [items, setItems] = useState<ScanHistoryItem[]>([]);
  const [status, setStatus] = useState<"loading" | "unauth" | "ready">(
    "loading"
  );

  async function loadHistory() {
    const res = await fetch("/api/history");
    if (res.status === 401) {
      setStatus("unauth");
      return;
    }
    const data = await res.json();
    setItems(data.items || []);
    setStatus("ready");
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function handleDelete(id: string) {
    await fetch(`/api/history?id=${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  if (status === "loading") {
    return (
      <p className="text-xs text-[#6E6885] text-center py-12">
        Memuat riwayat...
      </p>
    );
  }

  if (status === "unauth") {
    return (
      <MotionCard className="max-w-md mx-auto rounded-[28px] border border-[#5E2BFF]/15 bg-white p-7 text-center space-y-4 mt-6 shadow-[0_12px_34px_rgba(94,43,255,0.08)]">
        <div className="w-20 h-20 mx-auto rounded-full bg-[#EFE8FF] ring-4 ring-[#A7ED0C] flex items-center justify-center">
          <CharHijabGirl className="w-18 h-18" />
        </div>
        <ScrollRevealTitle
          as="h1"
          text="Riwayat Scan Limbah"
          className="text-xl font-extrabold text-[#1A1530]"
        />
        <p className="text-xs text-[#6E6885] leading-relaxed">
          Silakan masuk (Sign In) terlebih dahulu untuk melihat dan menyimpan
          riwayat scan limbah Anda secara otomatis.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#5E2BFF] text-white text-xs font-bold px-6 py-3 shadow-[0_8px_20px_rgba(94,43,255,0.3)] hover:bg-[#4718CC] transition"
        >
          <LogIn className="w-4 h-4 text-[#A7ED0C]" /> Masuk (Sign In)
        </Link>
      </MotionCard>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <ScrollRevealTitle
          as="h1"
          text="Riwayat Scan Anda"
          className="text-2xl font-extrabold text-[#1A1530] tracking-tight"
        />
        <p className="text-xs sm:text-sm text-[#6E6885] mt-1">
          Semua limbah yang pernah Anda analisa tersimpan rapi di sini.
        </p>
      </div>

      {items.length === 0 ? (
        <MotionCard className="rounded-[26px] border-2 border-dashed border-[#5E2BFF]/30 bg-white p-8 text-center space-y-3">
          <p className="text-xs text-[#6E6885]">
            Belum ada riwayat scan limbah.
          </p>
          <Link
            href="/scan"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#5E2BFF] text-white text-xs font-bold px-5 py-3 shadow-[0_8px_20px_rgba(94,43,255,0.3)] hover:bg-[#4718CC] transition"
          >
            <Camera className="w-4 h-4 text-[#A7ED0C]" /> Mulai Scan Pertama
          </Link>
        </MotionCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, idx) => (
            <MotionCard
              key={item.id}
              delay={idx * 0.05}
              className="rounded-[24px] border border-[#5E2BFF]/12 bg-white p-5 shadow-[0_8px_26px_rgba(94,43,255,0.05)] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold text-[#5E2BFF] uppercase tracking-wide">
                    {item.analysis.category} • Risiko {item.analysis.riskLevel}
                  </span>
                  <h2 className="text-sm font-extrabold text-[#1A1530] mt-0.5">
                    {item.analysis.wasteName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="text-[#8B84A3] hover:text-red-500 p-1.5 rounded-xl hover:bg-red-50 transition"
                  title="Hapus riwayat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-[#6E6885] leading-relaxed">
                {item.analysis.solutionSummary}
              </p>
              <p className="text-[10px] font-semibold text-[#9690AD]">
                {new Date(item.createdAt).toLocaleString("id-ID")}
              </p>
            </MotionCard>
          ))}
        </div>
      )}
    </div>
  );
}
