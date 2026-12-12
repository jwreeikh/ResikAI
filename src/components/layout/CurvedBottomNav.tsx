"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Home, Camera, MapPin, History, User } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/scan", label: "Scan", icon: Camera },
  { href: "/solusi-alternatif", label: "Lokasi", icon: MapPin },
  { href: "/riwayat", label: "Riwayat", icon: History },
  { href: "/profil", label: "Profil", icon: User },
];

/**
 * Builds an exact pixel-accurate SVG path (no aspect-ratio distortion)
 * matching Image 1's curved concave-notch mobile navigation bar.
 */
function buildPixelNotchPath(w: number, h: number, cx: number): string {
  const r = 22; // outer corner radius
  const notchHalf = 42; // half-width of the smooth concave dip
  const notchDepth = 34; // depth of the circular cradle

  const leftEdge = Math.max(r, cx - notchHalf);
  const rightEdge = Math.min(w - r, cx + notchHalf);

  return [
    `M 0 ${r}`,
    `Q 0 0 ${r} 0`,
    `L ${leftEdge} 0`,
    `C ${cx - 26} 0, ${cx - 26} ${notchDepth}, ${cx} ${notchDepth}`,
    `C ${cx + 26} ${notchDepth}, ${cx + 26} 0, ${rightEdge} 0`,
    `L ${w - r} 0`,
    `Q ${w} 0 ${w} ${r}`,
    `L ${w} ${h - r}`,
    `Q ${w} ${h} ${w - r} ${h}`,
    `L ${r} ${h}`,
    `Q 0 ${h} 0 ${h - r}`,
    `Z`,
  ].join(" ");
}

export default function CurvedBottomNav() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState(372);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setBarWidth(Math.round(rect.width));
      }
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )
  );

  const barHeight = 76;
  const slotWidth = barWidth / NAV_ITEMS.length;
  const notchCenterX = activeIdx * slotWidth + slotWidth / 2;

  return (
    <nav
      aria-label="Navigasi Utama"
      className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-[420px] z-40 select-none"
    >
      <div
        ref={containerRef}
        className="relative h-[76px] drop-shadow-[0_12px_28px_rgba(94,43,255,0.18)]"
      >
        {/* Exact-Pixel White Bar with Smooth Concave Cutout (Image 1) */}
        <svg
          width={barWidth}
          height={barHeight}
          viewBox={`0 0 ${barWidth} ${barHeight}`}
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
        >
          <motion.path
            d={buildPixelNotchPath(barWidth, barHeight, notchCenterX)}
            animate={{
              d: buildPixelNotchPath(barWidth, barHeight, notchCenterX),
            }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            fill="#FFFFFF"
          />
        </svg>

        {/* Floating White Circle with Purple Ring sitting in the Concave Notch */}
        <motion.div
          animate={{ x: notchCenterX - 28 }}
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
          className="absolute -top-[26px] left-0 pointer-events-none z-20"
        >
          <div className="w-[56px] h-[56px] rounded-full bg-white border-[4px] border-[#5E2BFF] shadow-[0_8px_20px_rgba(94,43,255,0.3)] flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-[#EFE8FF] flex items-center justify-center text-[#5E2BFF]">
              {(() => {
                const ActiveIcon = NAV_ITEMS[activeIdx].icon;
                return <ActiveIcon className="w-5 h-5 stroke-[2.2]" />;
              })()}
            </div>
          </div>
        </motion.div>

        {/* 5-Column Interactive Tabs */}
        <div className="relative z-10 grid grid-cols-5 h-full items-end pb-3.5 pt-2">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIdx;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-end h-full gap-1 group"
              >
                <span
                  className={`transition-all duration-200 ${
                    isActive
                      ? "opacity-0 scale-50 -translate-y-2 h-5"
                      : "opacity-100 scale-100 text-[#6E6885] group-hover:text-[#5E2BFF]"
                  }`}
                >
                  <Icon className="w-[21px] h-[21px] stroke-[1.9]" />
                </span>
                <span
                  className={`text-[11px] leading-none transition-colors ${
                    isActive
                      ? "font-extrabold text-[#1A1530]"
                      : "font-medium text-[#6E6885] group-hover:text-[#1A1530]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom Home Indicator Pill (matching Image 1) */}
        <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 rounded-full bg-[#1A1530]/30" />
      </div>
    </nav>
  );
}
