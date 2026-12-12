"use client";

import { Suspense, useEffect, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  ExternalLink,
  Clock,
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { DropoffLocation, WasteCategory } from "@/types";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";

const CATEGORY_FILTERS: Array<"Semua" | WasteCategory> = [
  "Semua",
  "Organik",
  "Anorganik",
  "Residu",
  "B3",
];

const TYPE_FILTERS = ["Semua", "Bank Sampah", "TPS3R", "Dropbox B3"] as const;

function getDropoffThumb(locationType: string) {
  const lower = locationType.toLowerCase();
  if (lower.includes("b3") || lower.includes("dropbox")) {
    return "/images/dropoff/dropbox-b3.jpg";
  }
  return "/images/dropoff/bank-sampah.jpg";
}

function SolusiAlternatifContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = (searchParams.get("category") || "Semua") as
    | "Semua"
    | WasteCategory;
  const initialType = searchParams.get("type") || "Semua";

  const [locations, setLocations] = useState<DropoffLocation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | WasteCategory
  >(
    CATEGORY_FILTERS.includes(initialCategory) ? initialCategory : "Semua"
  );
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [query, setQuery] = useState<string>(initialQuery);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const catQuery =
      selectedCategory === "Semua" ? "" : `?category=${selectedCategory}`;
    fetch(`/api/dropoff${catQuery}`)
      .then((r) => r.json())
      .then((d) => setLocations(d.locations || []))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      const matchType =
        selectedType === "Semua" ||
        loc.locationType.toLowerCase().includes(selectedType.toLowerCase());
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q) ||
        loc.locationType.toLowerCase().includes(q) ||
        loc.acceptedCategories.some((c) => c.toLowerCase().includes(q));
      return matchType && matchQuery;
    });
  }, [locations, selectedType, query]);

  return (
    <div className="space-y-5">
      <div>
        <ScrollRevealTitle
          as="h1"
          text="Solusi Alternatif Terintegrasi"
          className="text-2xl font-extrabold text-[#1A1530] tracking-tight"
        />
        <p className="text-xs sm:text-sm text-[#6E6885] mt-1">
          Direktori Bank Sampah, TPS3R, dan Dropbox B3 untuk limbah yang tidak
          bisa diolah sendiri.
        </p>
      </div>

      {/* Search + Facility Type Filter */}
      <div className="space-y-3 bg-white rounded-[24px] p-4 border border-[#5E2BFF]/12 shadow-[0_8px_24px_rgba(94,43,255,0.05)]">
        <div className="flex items-center gap-2.5 bg-[#F3F2F8] rounded-2xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-[#5E2BFF]/30">
          <Search className="w-4 h-4 text-[#6E6885] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama lokasi, alamat, atau jenis limbah..."
            className="w-full bg-transparent text-xs sm:text-sm text-[#1A1530] placeholder:text-[#9690AD] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[#8B84A3] hover:text-[#1A1530]"
              aria-label="Hapus pencarian"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          <span className="text-[11px] font-bold text-[#6E6885] flex items-center gap-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#5E2BFF]" />
            Kategori:
          </span>
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3.5 py-1.5 rounded-full font-extrabold whitespace-nowrap transition ${selectedCategory === cat
                  ? "bg-[#5E2BFF] text-white shadow-[0_6px_16px_rgba(94,43,255,0.3)]"
                  : "bg-[#F3F2F8] text-[#6E6885] hover:bg-[#A7ED0C] hover:text-[#1A1530]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Facility Type Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          <span className="text-[11px] font-bold text-[#6E6885] shrink-0">
            Fasilitas:
          </span>
          {TYPE_FILTERS.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`text-[11px] px-3 py-1 rounded-full font-extrabold whitespace-nowrap transition ${selectedType === type
                  ? "bg-[#A7ED0C] text-[#1A1530] shadow-xs"
                  : "bg-[#EFE8FF]/60 text-[#5E2BFF] hover:bg-[#EFE8FF]"
                }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-xs text-[#6E6885] text-center py-10">
          Memuat lokasi...
        </p>
      ) : filteredLocations.length === 0 ? (
        <div className="rounded-[24px] bg-white border border-dashed border-[#5E2BFF]/25 p-8 text-center space-y-2">
          <p className="text-xs font-bold text-[#1A1530]">
            Tidak ada lokasi yang cocok dengan filter Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Semua");
              setSelectedType("Semua");
            }}
            className="text-xs font-extrabold text-[#5E2BFF] hover:underline"
          >
            Tampilkan semua lokasi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLocations.map((loc, idx) => (
            <MotionCard
              key={loc.id}
              delay={idx * 0.05}
              className="rounded-[24px] border border-[#5E2BFF]/12 bg-white p-5 shadow-[0_8px_26px_rgba(94,43,255,0.05)] flex flex-col justify-between gap-3"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#EFE8FF] overflow-hidden shrink-0 border border-[#5E2BFF]/15 shadow-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getDropoffThumb(loc.locationType)}
                      alt={loc.locationType}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-sm font-extrabold text-[#1A1530]">
                        {loc.name}
                      </h2>
                      <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#A7ED0C] text-[#1A1530] shrink-0">
                        {loc.locationType}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {loc.acceptedCategories.map((c) => (
                        <span
                          key={c}
                          className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#EFE8FF] text-[#5E2BFF] font-bold"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#1A1530] flex items-start gap-2 pt-0.5">
                  <MapPin className="w-4 h-4 text-[#5E2BFF] shrink-0 mt-0.5" />
                  {loc.address}
                </p>
                <div className="text-[11px] text-[#6E6885] space-y-1">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#5E2BFF]" />{" "}
                    {loc.operatingHours}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#5E2BFF]" /> {loc.phone}
                  </p>
                </div>
              </div>

              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#EFE8FF] text-[#5E2BFF] font-extrabold text-xs py-2.5 hover:bg-[#5E2BFF] hover:text-white transition"
              >
                Buka Rute Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </MotionCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SolusiAlternatifPage() {
  return (
    <Suspense
      fallback={
        <p className="text-xs text-[#6E6885] text-center py-10">
          Memuat direktori lokasi...
        </p>
      }
    >
      <SolusiAlternatifContent />
    </Suspense>
  );
}
