"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import {
  Camera,
  Upload,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  ExternalLink,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import type { DropoffLocation, WasteAnalysisResult } from "@/types";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";
import {
  ResikMainMascot,
  StickerStar,
} from "@/components/characters/ResikCharacters";

const QUICK_NOTES = [
  "Sterofoam & sumpit kayu",
  "Botol plastik bekas",
  "Minyak jelantah",
  "Baterai bekas",
  "Sisa makanan dapur",
  "Popok sekali pakai bekas",
];

export default function ScanPage() {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string>("");
  const [imageBase64, setImageBase64] = useState<string>("");
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [note, setNote] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<WasteAnalysisResult | null>(null);
  const [locations, setLocations] = useState<DropoffLocation[]>([]);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [showFallback, setShowFallback] = useState<boolean>(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setResult(null);
    setCheckedSteps({});
    setShowFallback(false);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      setPreview(dataUrl);
      setMimeType(file.type || "image/jpeg");
      const base64Part = dataUrl.split(",")[1] || "";
      setImageBase64(base64Part);
    };
    reader.readAsDataURL(file);
  }

  async function handleAnalyze(overrideNote?: string) {
    if (!imageBase64) {
      setError(
        "Silakan ambil foto kamera atau pilih foto limbah dari galeri terlebih dahulu."
      );
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          note: overrideNote ?? note,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menganalisa foto.");
      } else {
        setResult(data.analysis);
        setLocations(data.recommendedLocations || []);
        setShowFallback(!data.analysis.canSelfProcess);
      }
    } catch {
      setError("Gagal terhubung ke server. Periksa koneksi internet Anda.");
    } finally {
      setLoading(false);
    }
  }

  function toggleStep(index: number) {
    setCheckedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  function resetScan() {
    setPreview("");
    setImageBase64("");
    setNote("");
    setResult(null);
    setLocations([]);
    setCheckedSteps({});
    setShowFallback(false);
    setError("");
  }

  const riskColor =
    result?.riskLevel === "Tinggi"
      ? "bg-red-50 text-red-700 border-red-200"
      : result?.riskLevel === "Sedang"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : "bg-[#A7ED0C] text-[#1A1530] border-[#8AD400]";

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <ScrollRevealTitle
          as="h1"
          text="Scan Limbah Rumah Tangga"
          className="text-2xl font-extrabold text-[#1A1530] tracking-tight"
        />
        <p className="text-xs sm:text-sm text-[#6E6885] mt-1">
          Foto limbah langsung dari kamera HP atau unggah dari galeri untuk
          analisa AI secara instan.
        </p>
      </div>

      {/* Hidden Inputs: Camera & Gallery */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Preview / Upload Box */}
      {!preview ? (
        <MotionCard className="relative overflow-hidden rounded-[28px] border-2 border-dashed border-[#5E2BFF]/35 bg-white p-7 text-center space-y-4 shadow-[0_12px_32px_rgba(94,43,255,0.08)]">
          <StickerStar className="w-7 h-7 absolute top-5 right-6 opacity-90" />
          <div className="w-24 h-24 mx-auto rounded-full bg-[#EFE8FF] ring-4 ring-[#A7ED0C] flex items-center justify-center shadow-md">
            <ResikMainMascot className="w-20 h-20" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-[#1A1530]">
              Ambil Foto atau Unggah Gambar Limbah
            </p>
            <p className="text-xs text-[#6E6885] max-w-sm mx-auto">
              Arahkan kamera ke 1 jenis limbah utama di tempat terang agar hasil
              identifikasi AI lebih akurat.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-md mx-auto">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => cameraInputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#5E2BFF] text-white text-xs sm:text-sm font-bold py-3.5 px-4 shadow-[0_8px_20px_rgba(94,43,255,0.3)] hover:bg-[#4718CC] transition"
            >
              <Camera className="w-4 h-4 text-[#A7ED0C]" />
              Buka Kamera
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => galleryInputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#A7ED0C] text-[#1A1530] text-xs sm:text-sm font-extrabold py-3.5 px-4 hover:bg-[#96d907] transition"
            >
              <Upload className="w-4 h-4" />
              Pilih dari Galeri
            </motion.button>
          </div>
        </MotionCard>
      ) : (
        <MotionCard
          hoverLift={false}
          className="rounded-[26px] bg-white p-4 shadow-[0_10px_30px_rgba(94,43,255,0.06)] border border-[#5E2BFF]/12 space-y-4"
        >
          <div className="relative rounded-2xl overflow-hidden bg-[#F3F2F8] border border-[#EFE8FF]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Preview limbah"
              className="w-full max-h-72 object-contain mx-auto"
            />
            <button
              type="button"
              onClick={resetScan}
              className="absolute top-3 right-3 rounded-full bg-[#1A1530]/80 backdrop-blur text-white text-[11px] font-bold px-3.5 py-1.5 flex items-center gap-1.5 hover:bg-[#1A1530] transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Ganti Foto
            </button>
          </div>

          {!result && (
            <div className="space-y-3">
              <label className="block text-xs font-extrabold text-[#1A1530]">
                Keterangan Tambahan (Opsional)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Misal: popok kotor, botol masih berminyak..."
                className="w-full rounded-2xl bg-[#F3F2F8] border border-[#5E2BFF]/12 px-4 py-3 text-xs sm:text-sm text-[#1A1530] focus:outline-none focus:ring-2 focus:ring-[#5E2BFF]/40"
              />
              <div className="flex flex-wrap gap-1.5">
                {QUICK_NOTES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setNote(chip)}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#EFE8FF] text-[#5E2BFF] hover:bg-[#A7ED0C] hover:text-[#1A1530] transition"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
              <motion.button
                type="button"
                disabled={loading}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => handleAnalyze()}
                className="w-full mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#5E2BFF] text-white font-bold text-sm py-3.5 shadow-[0_10px_24px_rgba(94,43,255,0.32)] hover:bg-[#4718CC] disabled:opacity-60 transition"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#A7ED0C]" />{" "}
                    Menganalisa dengan AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#A7ED0C]" /> Analisa
                    Limbah Sekarang
                  </>
                )}
              </motion.button>
            </div>
          )}
        </MotionCard>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold p-3.5">
          {error}
        </div>
      )}

      {/* Hasil Analisa Terstruktur */}
      {result && (
        <div className="space-y-4 pt-1">
          {result.isDemoMode && (
            <div className="rounded-2xl bg-[#EFE8FF] border border-[#5E2BFF]/20 text-[#5E2BFF] text-xs p-3.5">
              <strong>Mode Demo Aktif:</strong> Tambahkan{" "}
              <code>GEMINI_API_KEY</code> di file <code>.env.local</code> untuk
              analisa AI real-time dari gambar apa saja.
            </div>
          )}

          {!result.isValidWaste ? (
            <MotionCard className="rounded-[24px] bg-amber-50 border border-amber-200 p-5 text-xs text-amber-900 space-y-2.5">
              <p className="font-bold flex items-center gap-1.5 text-sm">
                <AlertTriangle className="w-4 h-4" /> Objek Tidak Dikenali
                sebagai Limbah
              </p>
              <p>
                {result.invalidReason ||
                  "Foto terlalu buram atau bukan objek limbah rumah tangga."}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="rounded-xl bg-[#5E2BFF] text-white px-4 py-2 font-bold hover:bg-[#4718CC] transition"
                >
                  Isi Keterangan &amp; Analisa Ulang
                </button>
                <button
                  type="button"
                  onClick={resetScan}
                  className="rounded-xl bg-white border border-amber-300 text-amber-900 px-4 py-2 font-bold hover:bg-amber-100 transition"
                >
                  Foto Ulang
                </button>
              </div>
            </MotionCard>
          ) : (
            <>
              <MotionCard className="rounded-[24px] border border-[#5E2BFF]/12 bg-white p-5 shadow-[0_8px_26px_rgba(94,43,255,0.05)] space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#5E2BFF]">
                      Kategori: {result.category}
                    </span>
                    <h2 className="text-lg font-extrabold text-[#1A1530]">
                      {result.wasteName}
                    </h2>
                  </div>
                  <span
                    className={`text-[11px] font-extrabold px-3 py-1 rounded-full border shrink-0 ${riskColor}`}
                  >
                    Risiko {result.riskLevel}
                  </span>
                </div>
                <p className="text-xs text-[#6E6885]">
                  Estimasi waktu terurai:{" "}
                  <strong className="text-[#1A1530]">
                    {result.decompositionTime}
                  </strong>
                </p>
              </MotionCard>

              <MotionCard
                delay={0.05}
                className="rounded-[24px] border border-amber-200/80 bg-amber-50/70 p-5 space-y-2.5"
              >
                <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-amber-600" /> Analisa
                  Dampak &amp; Keselamatan
                </h3>
                <p className="text-xs text-[#1A1530] leading-relaxed">
                  {result.impactAnalysis}
                </p>
                <p className="text-xs font-semibold text-amber-900 bg-amber-100/80 rounded-xl p-3">
                  Peringatan: {result.safetyWarning}
                </p>
              </MotionCard>

              <MotionCard
                delay={0.1}
                hoverLift={false}
                className="rounded-[24px] border border-[#5E2BFF]/12 bg-white p-5 shadow-[0_8px_26px_rgba(94,43,255,0.05)] space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#1A1530]">
                    Panduan Penanganan / Pengolahan
                  </h3>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                      result.canSelfProcess
                        ? "bg-[#A7ED0C] text-[#1A1530]"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {result.canSelfProcess
                      ? "Bisa Diolah Mandiri"
                      : "Perlu Penanganan Khusus"}
                  </span>
                </div>
                <p className="text-xs text-[#6E6885]">
                  {result.solutionSummary}
                </p>

                <div className="space-y-2">
                  {result.processingSteps.map((step, i) => (
                    <label
                      key={i}
                      className={`flex items-start gap-2.5 p-3 rounded-2xl border cursor-pointer transition ${
                        checkedSteps[i]
                          ? "bg-[#EFE8FF] border-[#5E2BFF]/30 text-[#6E6885] line-through"
                          : "bg-[#F3F2F8] border-transparent text-[#1A1530] hover:border-[#5E2BFF]/20"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(checkedSteps[i])}
                        onChange={() => toggleStep(i)}
                        className="mt-0.5 accent-[#5E2BFF]"
                      />
                      <span className="text-xs leading-snug">
                        <strong>Langkah {i + 1}:</strong> {step}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="rounded-2xl bg-[#A7ED0C]/25 p-3.5 text-[#1A1530]">
                    <p className="font-extrabold mb-1.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#5E2BFF]" />{" "}
                      Dianjurkan:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[11px]">
                      {result.doList.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-red-50 p-3.5 text-red-900">
                    <p className="font-extrabold mb-1.5 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-red-600" />{" "}
                      Dilarang:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[11px]">
                      {result.dontList.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </MotionCard>

              {!showFallback ? (
                <button
                  type="button"
                  onClick={() => setShowFallback(true)}
                  className="w-full rounded-2xl border-2 border-[#5E2BFF] text-[#5E2BFF] font-bold text-xs sm:text-sm py-3.5 hover:bg-[#EFE8FF] transition"
                >
                  Tidak bisa mengolah sendiri? Cari Solusi Alternatif
                </button>
              ) : (
                <MotionCard
                  hoverLift={false}
                  className="rounded-[24px] border border-[#5E2BFF]/20 bg-[#EFE8FF]/80 p-5 space-y-3"
                >
                  <h3 className="text-sm font-extrabold text-[#1A1530] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#5E2BFF]" /> Rekomendasi
                    Solusi Alternatif
                  </h3>
                  <p className="text-xs text-[#362C59]">
                    {result.fallbackReason}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {locations.map((loc) => (
                      <div
                        key={loc.id}
                        className="rounded-2xl bg-white border border-[#5E2BFF]/10 p-3.5 space-y-1.5 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-extrabold text-[#1A1530]">
                            {loc.name}
                          </p>
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#A7ED0C] text-[#1A1530]">
                            {loc.locationType}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6E6885]">
                          {loc.address}
                        </p>
                        <p className="text-[11px] text-[#8B84A3]">
                          {loc.operatingHours}
                        </p>
                        <a
                          href={loc.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#5E2BFF] hover:underline pt-1"
                        >
                          Buka Rute di Google Maps{" "}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </MotionCard>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={resetScan}
                className="w-full rounded-2xl bg-[#1A1530] text-white font-bold text-xs sm:text-sm py-3.5 hover:bg-[#2C244D] transition"
              >
                Scan Limbah Lainnya
              </motion.button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
