"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  MapPin,
  ShieldAlert,
  Recycle,
  Leaf,
  Trash2,
  ArrowRight,
  Search,
  SlidersHorizontal,
  Bell,
  Sparkles,
  CheckCircle2,
  Heart,
  ImagePlus,
  RotateCcw,
  X,
} from "lucide-react";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";
import {
  ResikMainMascot,
  StickerStar,
} from "@/components/characters/ResikCharacters";
import {
  loadProfileMedia,
  saveProfileMedia,
  subscribeProfileMedia,
  compressImageFile,
  type ProfileMedia,
} from "@/lib/profileMedia";

const WASTE_CARDS = [
  {
    name: "Limbah Organik",
    category: "Organik",
    tag: "Bisa Diolah",
    subtitle: "Sisa makanan, daun, kulit buah",
    actionText: "Kompos / Biopori",
    bgImage: "/images/waste/organik.jpg",
    fallbackGradient: "from-[#B7F726] via-[#A7ED0C] to-[#8AD400]",
    pillBg: "bg-[#5E2BFF] text-white",
    iconBg: "bg-[#5E2BFF] text-white",
    icon: Leaf,
    href: "/solusi-alternatif?category=Organik",
  },
  {
    name: "Limbah Anorganik",
    category: "Anorganik",
    tag: "Bisa Diolah",
    subtitle: "Botol PET, kardus, kaca, kaleng",
    actionText: "Bank Sampah",
    bgImage: "/images/waste/anorganik.jpg",
    fallbackGradient: "from-[#7E57FF] via-[#6738FF] to-[#5E2BFF]",
    pillBg: "bg-[#A7ED0C] text-[#1A1530]",
    iconBg: "bg-[#5E2BFF] text-white",
    icon: Recycle,
    href: "/solusi-alternatif?category=Anorganik",
  },
  {
    name: "Limbah Residu",
    category: "Residu",
    tag: "Perlu Khusus",
    subtitle: "Popok bekas, pembalut, styrofoam",
    actionText: "TPS3R Resmi",
    bgImage: "/images/waste/residu.jpg",
    fallbackGradient: "from-[#C8B5FF] via-[#9C7BFF] to-[#7445FF]",
    pillBg: "bg-[#A7ED0C] text-[#1A1530]",
    iconBg: "bg-[#5E2BFF] text-white",
    icon: Trash2,
    href: "/solusi-alternatif?category=Residu",
  },
  {
    name: "Limbah B3",
    category: "B3",
    tag: "Perlu Khusus",
    subtitle: "Baterai, minyak jelantah, obat",
    actionText: "Dropbox B3",
    bgImage: "/images/waste/b3.jpg",
    fallbackGradient: "from-[#D9FA78] via-[#B4F22B] to-[#98DF0A]",
    pillBg: "bg-[#5E2BFF] text-white",
    iconBg: "bg-[#5E2BFF] text-white",
    icon: ShieldAlert,
    href: "/solusi-alternatif?category=B3",
  },
];

const WEEK_DAYS = [
  { day: "Sen", num: "01", tip: "Pilah organik" },
  { day: "Sel", num: "02", tip: "Bilas plastik" },
  { day: "Rab", num: "03", tip: "Setor Bank Sampah", highlight: true },
  { day: "Kam", num: "04", tip: "Cek minyak jelantah" },
  { day: "Jum", num: "05", tip: "Bersihkan residu" },
  { day: "Sab", num: "06", tip: "Dropbox B3", highlight: true },
  { day: "Min", num: "07", tip: "Panen kompos" },
];

const WORKFLOW_STEPS = [
  {
    step: "Langkah 01",
    title: "Foto Limbah",
    desc: "Ambil foto langsung dari kamera HP atau galeri.",
    bg: "from-[#5E2BFF] to-[#7E57FF]",
    iconColor: "text-[#A7ED0C]",
    icon: Camera,
    href: "/scan",
  },
  {
    step: "Langkah 02",
    title: "Identifikasi AI",
    desc: "Kenali kategori, tingkat risiko & waktu urai otomatis.",
    bg: "from-[#A7ED0C] to-[#8AD400]",
    iconColor: "text-[#1A1530]",
    icon: Sparkles,
    href: "/scan",
  },
  {
    step: "Langkah 03",
    title: "Panduan Aman",
    desc: "Checklist pengolahan 3R praktis & peringatan bahaya.",
    bg: "from-[#A7ED0C] to-[#8AD400]",
    iconColor: "text-[#1A1530]",
    icon: CheckCircle2,
    href: "/scan",
  },
  {
    step: "Langkah 04",
    title: "Solusi Alternatif",
    desc: "Rekomendasi Bank Sampah, TPS3R & Dropbox B3 terdekat.",
    bg: "from-[#5E2BFF] to-[#7E57FF]",
    iconColor: "text-[#A7ED0C]",
    icon: MapPin,
    href: "/solusi-alternatif",
  },
];

const LOCATION_CATEGORIES = [
  "Semua",
  "Organik",
  "Anorganik",
  "Residu",
  "B3",
] as const;

const LOCATION_TYPES = [
  "Semua",
  "Bank Sampah",
  "TPS3R",
  "Dropbox B3",
] as const;

export default function HomePage() {
  const router = useRouter();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const [activeFilter, setActiveFilter] = useState<
    "Semua" | "Bisa Diolah" | "Perlu Khusus"
  >("Semua");
  const [selectedDay, setSelectedDay] = useState("03");
  const [searchQuery, setSearchQuery] = useState("");

  // Location Adjust Filter Popover state
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [locCategory, setLocCategory] = useState<string>("Semua");
  const [locType, setLocType] = useState<string>("Semua");

  // Custom Profile Photo & Background state
  const [profileMedia, setProfileMedia] = useState<ProfileMedia>({
    avatarUrl: null,
    bannerUrl: null,
  });

  useEffect(() => {
    setProfileMedia(loadProfileMedia());
    return subscribeProfileMedia(setProfileMedia);
  }, []);

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 480, 0.85);
      setProfileMedia(saveProfileMedia({ avatarUrl: dataUrl }));
    } catch {
      // ignore invalid file
    }
    e.target.value = "";
  }

  async function handleBannerUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 960, 0.8);
      setProfileMedia(saveProfileMedia({ bannerUrl: dataUrl }));
    } catch {
      // ignore invalid file
    }
    e.target.value = "";
  }

  function buildLocationUrl(
    query: string,
    category: string,
    facilityType: string
  ) {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "Semua") params.set("category", category);
    if (facilityType !== "Semua") params.set("type", facilityType);
    const qs = params.toString();
    return qs ? `/solusi-alternatif?${qs}` : "/solusi-alternatif";
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(buildLocationUrl(searchQuery, locCategory, locType));
  }

  const hasActiveLocFilter = locCategory !== "Semua" || locType !== "Semua";

  const filteredCards =
    activeFilter === "Semua"
      ? WASTE_CARDS
      : WASTE_CARDS.filter((c) => c.tag === activeFilter);

  const activeDayObj =
    WEEK_DAYS.find((d) => d.num === selectedDay) || WEEK_DAYS[2];

  return (
    <div className="flex flex-col xl:flex-row gap-6">
      {/* Hidden Profile Media Upload Inputs */}
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        onChange={handleAvatarUpload}
        className="hidden"
      />
      <input
        ref={bannerInputRef}
        type="file"
        accept="image/*"
        onChange={handleBannerUpload}
        className="hidden"
      />

      {/* CENTER CONTENT */}
      <div className="flex-1 min-w-0 space-y-7">
        {/* Top Greeting + Search Bar + Adjust Location Filter */}
        <section className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <ScrollRevealTitle
                as="h1"
                text="Halo, Sahabat Resik!"
                className="text-2xl sm:text-[28px] font-extrabold text-[#1A1530] tracking-tight leading-tight"
              />
              <p className="text-xs sm:text-sm text-[#6E6885] mt-1 font-medium">
                Selamat datang kembali — pilah &amp; olah limbah rumah tangga
                bersama Resi &amp; teman-teman!
              </p>
            </div>

            <Link
              href="/profil"
              className="hidden lg:flex relative w-11 h-11 rounded-full bg-white shadow-[0_6px_20px_rgba(94,43,255,0.08)] border border-[#5E2BFF]/15 items-center justify-center text-[#1A1530] hover:border-[#5E2BFF] transition shrink-0"
              aria-label="Notifikasi dan Profil"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2.5 w-2.5 h-2.5 rounded-full bg-[#A7ED0C] ring-2 ring-[#5E2BFF]" />
            </Link>
          </div>

          {/* Search & Location Adjust Bar */}
          <div className="relative space-y-2.5">
            <form
              onSubmit={handleSearch}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2.5"
            >
              <div className="flex-1 min-w-[200px] flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-[0_6px_22px_rgba(94,43,255,0.05)] border border-[#5E2BFF]/12 focus-within:ring-2 focus-within:ring-[#5E2BFF]/30 transition">
                <Search className="w-4 h-4 text-[#6E6885] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari lokasi Bank Sampah, TPS3R, atau Dropbox B3..."
                  className="w-full bg-transparent text-xs sm:text-sm text-[#1A1530] placeholder:text-[#9690AD] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus pencarian"
                    className="text-[#8B84A3] hover:text-[#1A1530]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Adjust Filter Button connected to Lokasi */}
              <button
                type="button"
                onClick={() => setAdjustOpen((prev) => !prev)}
                aria-label="Atur filter lokasi"
                aria-expanded={adjustOpen}
                className={`relative w-11 h-11 rounded-2xl flex items-center justify-center transition shrink-0 ${adjustOpen || hasActiveLocFilter
                    ? "bg-[#5E2BFF] text-[#A7ED0C] shadow-[0_8px_20px_rgba(94,43,255,0.34)]"
                    : "bg-[#A7ED0C] text-[#1A1530] shadow-[0_8px_20px_rgba(167,237,12,0.35)] hover:bg-[#95d608]"
                  }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {hasActiveLocFilter && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#A7ED0C] ring-2 ring-[#5E2BFF]" />
                )}
              </button>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#5E2BFF] hover:bg-[#4718CC] text-white font-bold text-xs sm:text-sm px-5 py-3 shadow-[0_10px_24px_rgba(94,43,255,0.32)] transition"
              >
                <MapPin className="w-4 h-4 text-[#A7ED0C]" />
                Cari Lokasi
              </motion.button>
            </form>

            {/* Collapsible Location Adjust Panel */}
            <AnimatePresence>
              {adjustOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[24px] bg-white border border-[#5E2BFF]/15 shadow-[0_16px_40px_rgba(94,43,255,0.12)] p-4 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-extrabold text-[#1A1530] flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#5E2BFF]" />
                      Filter Pencarian Lokasi Drop-Off
                    </p>
                    {hasActiveLocFilter && (
                      <button
                        type="button"
                        onClick={() => {
                          setLocCategory("Semua");
                          setLocType("Semua");
                        }}
                        className="text-[11px] font-bold text-[#5E2BFF] hover:underline"
                      >
                        Reset Filter
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-[#6E6885]">
                      Kategori Limbah
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {LOCATION_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setLocCategory(cat)}
                          className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition ${locCategory === cat
                              ? "bg-[#5E2BFF] text-white shadow-sm"
                              : "bg-[#F3F2F8] text-[#6E6885] hover:bg-[#EFE8FF] hover:text-[#5E2BFF]"
                            }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-[#6E6885]">
                      Tipe Fasilitas
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {LOCATION_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setLocType(type)}
                          className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition ${locType === type
                              ? "bg-[#A7ED0C] text-[#1A1530] shadow-sm"
                              : "bg-[#F3F2F8] text-[#6E6885] hover:bg-[#EFE8FF] hover:text-[#5E2BFF]"
                            }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setAdjustOpen(false)}
                      className="text-xs font-bold text-[#6E6885] px-3.5 py-2 rounded-xl hover:bg-[#F3F2F8]"
                    >
                      Tutup
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdjustOpen(false);
                        router.push(
                          buildLocationUrl(searchQuery, locCategory, locType)
                        );
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-[#5E2BFF] text-white px-4 py-2 rounded-xl hover:bg-[#4718CC] transition shadow-sm"
                    >
                      Terapkan ke Lokasi <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Kenali Kategori Limbah Cards (with Category-Specific Background Images) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <ScrollRevealTitle
                as="h2"
                text="Kenali Kategori Limbah"
                className="text-lg sm:text-xl font-extrabold text-[#1A1530] tracking-tight"
              />
              <div className="flex items-center gap-5 mt-2">
                {(["Semua", "Bisa Diolah", "Perlu Khusus"] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={`text-xs font-bold pb-1 transition relative ${activeFilter === tab
                          ? "text-[#5E2BFF]"
                          : "text-[#8B84A3] hover:text-[#1A1530]"
                        }`}
                    >
                      {tab}
                      {activeFilter === tab && (
                        <motion.span
                          layoutId="category-underline"
                          className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#5E2BFF]"
                        />
                      )}
                    </button>
                  )
                )}
              </div>
            </div>

            <Link
              href="/solusi-alternatif"
              className="text-xs font-bold text-[#5E2BFF] hover:text-[#4718CC] inline-flex items-center gap-1 self-start sm:self-end"
            >
              Lihat lokasi <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4 gap-4">
            {filteredCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <MotionCard
                  key={card.name}
                  delay={idx * 0.07}
                  className="group relative rounded-[26px] overflow-hidden h-[272px] flex flex-col justify-end p-3 shadow-[0_12px_30px_rgba(94,43,255,0.12)] cursor-pointer border border-[#5E2BFF]/10"
                >
                  <Link
                    href={card.href}
                    className="absolute inset-0 z-20"
                    aria-label={card.name}
                  />

                  {/* Fallback Gradient + Category Background Illustration */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${card.fallbackGradient}`}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.bgImage}
                    alt={card.name}
                    className="absolute inset-0 w-full h-full object-cover object-[center_28%] group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Light bottom gradient only for pill contrast */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A1530]/25 to-transparent" />

                  {/* Top Category Pill */}
                  <div className="relative z-10 mb-auto flex items-center justify-between">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-sm ${card.pillBg}`}
                    >
                      {card.tag}
                    </span>
                    <StickerStar className="w-6 h-6 opacity-95 group-hover:rotate-12 transition-transform" />
                  </div>

                  {/* Floating White Info Pill at Bottom */}
                  <div className="relative z-10 rounded-[20px] bg-white/95 backdrop-blur-md p-3 shadow-[0_8px_20px_rgba(26,21,48,0.14)] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-xs font-extrabold text-[#1A1530] truncate">
                        {card.name}
                      </h3>
                      <p className="text-[10px] text-[#6E6885] truncate mt-0.5">
                        {card.subtitle}
                      </p>
                      <p className="text-[11px] font-extrabold text-[#5E2BFF] mt-1">
                        {card.actionText}
                      </p>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full ${card.iconBg} flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(94,43,255,0.35)] group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-4 h-4 text-[#A7ED0C]" />
                    </div>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </section>

        {/* Cara Kerja & Jadwal Pilah */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <ScrollRevealTitle
              as="h2"
              text="Cara Kerja & Jadwal Pilah"
              className="text-lg sm:text-xl font-extrabold text-[#1A1530] tracking-tight"
            />
            <Link
              href="/scan"
              className="text-xs font-bold text-[#5E2BFF] hover:text-[#4718CC] inline-flex items-center gap-1"
            >
              Mulai Scan <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Weekly Eco-Habit Strip */}
          <div className="bg-white rounded-[24px] p-3.5 shadow-[0_8px_26px_rgba(94,43,255,0.05)] border border-[#5E2BFF]/10">
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {WEEK_DAYS.map((d) => {
                const isSelected = selectedDay === d.num;
                return (
                  <button
                    key={d.num}
                    type="button"
                    onClick={() => setSelectedDay(d.num)}
                    className={`flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all ${isSelected
                        ? "bg-[#5E2BFF] text-white shadow-[0_8px_20px_rgba(94,43,255,0.35)] scale-[1.03]"
                        : d.highlight
                          ? "bg-[#A7ED0C] text-[#1A1530] hover:bg-[#98dc08]"
                          : "text-[#6E6885] hover:bg-[#F3F2F8]"
                      }`}
                  >
                    <span
                      className={`text-[10px] font-semibold ${isSelected
                          ? "text-[#EFE8FF]"
                          : d.highlight
                            ? "text-[#1A1530]/75"
                            : "text-[#8B84A3]"
                        }`}
                    >
                      {d.day}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold mt-0.5">
                      {d.num}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 pt-2.5 border-t border-[#EFE8FF] flex items-center justify-between text-xs px-1">
              <span className="text-[#6E6885] font-semibold">
                Agenda Hari {activeDayObj.day}:
              </span>
              <span className="font-extrabold text-[#1A1530] bg-[#A7ED0C] px-3 py-0.5 rounded-full">
                {activeDayObj.tip}
              </span>
            </div>
          </div>

          {/* 2x2 Workflow Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionCard
                  key={item.step}
                  delay={idx * 0.06}
                  className="rounded-[22px] bg-white p-3.5 shadow-[0_8px_26px_rgba(94,43,255,0.05)] border border-[#5E2BFF]/10 flex items-center gap-3.5 group"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.bg} ${item.iconColor} flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-extrabold text-[#5E2BFF] uppercase tracking-wider">
                      {item.step}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#1A1530] truncate">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#6E6885] line-clamp-2 leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    aria-label={item.title}
                    className="w-8 h-8 rounded-full bg-[#EFE8FF] text-[#5E2BFF] group-hover:bg-[#5E2BFF] group-hover:text-[#A7ED0C] flex items-center justify-center transition shrink-0"
                  >
                    <Heart className="w-3.5 h-3.5" />
                  </Link>
                </MotionCard>
              );
            })}
          </div>
        </section>
      </div>

      {/* RIGHT PROFILE PANEL (with Uploadable Background & Avatar + Real Dropoff Logos) */}
      <MotionCard
        hoverLift={false}
        delay={0.15}
        className="xl:w-[300px] shrink-0 rounded-[28px] overflow-hidden relative p-5 flex flex-col justify-between bg-gradient-to-b from-[#5E2BFF] via-[#6B3BFF] to-[#4718CC] text-white shadow-[0_16px_44px_rgba(94,43,255,0.28)] min-h-[420px]"
      >
        {/* Custom Uploaded Profile Background Photo */}
        {profileMedia.bannerUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profileMedia.bannerUrl}
              alt="Background profil"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1530]/60 via-[#1A1530]/35 to-[#1A1530]/75" />
          </>
        ) : (
          <>
            <StickerStar className="pointer-events-none absolute top-14 left-5 w-7 h-7 opacity-95" />
            <StickerStar className="pointer-events-none absolute top-28 right-5 w-6 h-6 opacity-90" />
            <div className="pointer-events-none absolute -bottom-12 -left-10 w-52 h-36 rounded-full bg-[#A7ED0C]/90" />
            <div className="pointer-events-none absolute -bottom-16 -right-8 w-60 h-40 rounded-full bg-[#92D800]/90" />
          </>
        )}

        {/* Top Profile Header + Upload Background Control */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-white drop-shadow-xs">
              Profil Eco
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => bannerInputRef.current?.click()}
                title="Ganti foto background profil"
                className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition"
              >
                <ImagePlus className="w-3 h-3" /> Cover
              </button>
              {profileMedia.bannerUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setProfileMedia(saveProfileMedia({ bannerUrl: null }))
                  }
                  title="Reset background"
                  className="p-1 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              )}
              <Link
                href="/profil"
                className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#A7ED0C] text-[#1A1530] hover:bg-[#b8f72c] transition"
              >
                Kelola
              </Link>
            </div>
          </div>

          {/* Avatar with Upload Button */}
          <div className="flex flex-col items-center text-center pt-1">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-white/15 p-1.5 backdrop-blur border-2 border-dashed border-[#A7ED0C]">
                <div className="w-full h-full rounded-full bg-[#EFE8FF] flex items-center justify-center overflow-hidden shadow-inner">
                  {profileMedia.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={profileMedia.avatarUrl}
                      alt="Foto profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ResikMainMascot className="w-20 h-20" />
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                title="Unggah foto profil"
                aria-label="Unggah foto profil"
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#A7ED0C] text-[#1A1530] ring-2 ring-[#5E2BFF] flex items-center justify-center shadow-md hover:scale-110 transition"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <h3 className="mt-3 text-base font-extrabold text-white drop-shadow-xs">
              Sahabat ResikAI
            </h3>
            <span className="mt-1 text-[11px] font-bold px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[#A7ED0C]">
              Pejuang Nol Limbah 3R
            </span>
          </div>

          {/* Fun Fact Quote Box */}
          <div className="rounded-2xl bg-[#EFE8FF]/95 backdrop-blur text-[#1A1530] p-3.5 text-left space-y-1.5 shadow-sm">
            <span className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#A7ED0C] text-[#1A1530]">
              Kamu harus tau!
            </span>
            <p className="text-[11px] leading-relaxed font-medium text-[#362C59]">
              1 liter minyak jelantah yang dibuang ke selokan dapat mencemari
              hingga 1.000 liter air bersih. Yuk pilah dari rumah!
            </p>
          </div>
        </div>

        {/* Bottom Recommended Drop-off Mini Cards with Custom Dropoff Logos */}
        <div className="relative z-10 mt-6 space-y-2.5">
          <p className="text-xs font-extrabold text-white drop-shadow-xs">
            Solusi Cepat Terdekat
          </p>

          <Link
            href="/solusi-alternatif?type=Bank%20Sampah"
            className="block rounded-2xl bg-white p-3 shadow-[0_8px_20px_rgba(26,21,48,0.14)] hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[#EFE8FF] overflow-hidden shrink-0 border border-[#5E2BFF]/15 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/dropoff/bank-sampah.jpg"
                  alt="Logo Bank Sampah & TPS3R"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#1A1530] truncate">
                  Bank Sampah &amp; TPS3R
                </p>
                <p className="text-[10px] text-[#6E6885] font-medium">
                  Anorganik, Organik &amp; Residu
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/solusi-alternatif?type=Dropbox%20B3"
            className="block rounded-2xl bg-white p-3 shadow-[0_8px_20px_rgba(26,21,48,0.14)] hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[#A7ED0C]/25 overflow-hidden shrink-0 border border-[#5E2BFF]/15 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/dropoff/dropbox-b3.jpg"
                  alt="Logo Dropbox Limbah B3"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#1A1530] truncate">
                  Dropbox Limbah B3
                </p>
                <p className="text-[10px] text-[#6E6885] font-medium">
                  Baterai, Obat &amp; Minyak Jelantah
                </p>
              </div>
            </div>
          </Link>
        </div>
      </MotionCard>
    </div>
  );
}
