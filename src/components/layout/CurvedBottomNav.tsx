"use client";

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

export default function CurvedBottomNav() {
  const pathname = usePathname();

  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )
  );

  return (
    <nav
      aria-label="Navigasi Utama"
      className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-[420px] z-40 select-none"
    >
      {/* True Liquid Glass Floating Pill Bar */}
      <div
        className="relative rounded-[30px] px-2 py-2 border border-white/80 shadow-[0_18px_40px_rgba(94,43,255,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-2px_6px_rgba(94,43,255,0.12)] overflow-visible"
        style={{
          backdropFilter: "blur(24px) saturate(190%) brightness(1.06)",
          WebkitBackdropFilter: "blur(24px) saturate(190%) brightness(1.06)",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.52) 0%, rgba(239,232,255,0.36) 50%, rgba(255,255,255,0.44) 100%)",
        }}
      >
        {/* Top Specular Glass Reflection Highlight */}
        <div
          className="pointer-events-none absolute inset-x-4 top-[1px] h-[14px] rounded-full opacity-80"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* 5-Column Grid */}
        <div className="relative z-10 grid grid-cols-5 items-center">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIdx;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center py-1.5 gap-1 group"
              >
                {/* Sliding Liquid Glass Active Capsule */}
                {isActive && (
                  <motion.div
                    layoutId="mobile-liquid-active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-x-1 inset-y-0 rounded-[22px] bg-[#5E2BFF] shadow-[0_8px_22px_rgba(94,43,255,0.42),inset_0_1.5px_2px_rgba(255,255,255,0.45)]"
                  />
                )}

                <span
                  className={`relative z-10 flex items-center justify-center transition-transform duration-200 ${
                    isActive
                      ? "text-[#A7ED0C] scale-110"
                      : "text-[#383057] group-hover:text-[#5E2BFF]"
                  }`}
                >
                  <Icon className="w-[20px] h-[20px] stroke-[2.2]" />
                </span>

                <span
                  className={`relative z-10 text-[10px] leading-none tracking-tight transition-colors ${
                    isActive
                      ? "font-extrabold text-white"
                      : "font-bold text-[#443C66] group-hover:text-[#5E2BFF]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
