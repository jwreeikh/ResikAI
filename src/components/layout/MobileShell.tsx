"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Home,
  Camera,
  MapPin,
  History,
  User,
  ArrowRight,
  Bell,
  PanelLeftClose,
  Menu,
  X,
} from "lucide-react";
import CurvedBottomNav from "./CurvedBottomNav";
import FloatingChatbot from "../chat/FloatingChatbot";
import {
  ResikMainMascot,
  CharRibbonGirl,
  StickerStar,
} from "@/components/characters/ResikCharacters";

const NAV_ITEMS = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/scan", label: "Scan AI", icon: Camera },
  { href: "/solusi-alternatif", label: "Lokasi", icon: MapPin },
  { href: "/riwayat", label: "Riwayat", icon: History },
  { href: "/profil", label: "Profil", icon: User },
];

export default function MobileShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-[#E9E7F3] lg:p-5 flex flex-col">
      {/* Main Rounded Dashboard Container */}
      <div className="w-full max-w-[1380px] mx-auto flex-1 bg-[#F3F2F8] lg:bg-white lg:rounded-[34px] lg:shadow-[0_24px_70px_rgba(94,43,255,0.1)] flex flex-col lg:flex-row relative overflow-x-clip">
        {/* Desktop Collapsible Left Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: sidebarOpen ? 248 : 86 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="hidden lg:flex lg:flex-col lg:justify-between shrink-0 bg-white px-4 py-7 border-r border-[#EFE8FF] overflow-hidden"
        >
          <div className="space-y-7">
            {/* Brand + Close Toggle (when closed, clicking ResikAI logo re-opens sidebar) */}
            <div
              className={`flex items-center ${
                sidebarOpen ? "justify-between px-1" : "justify-center"
              }`}
            >
              {sidebarOpen ? (
                <Link
                  href="/"
                  className="flex items-center gap-2.5 group min-w-0"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#5E2BFF] flex items-center justify-center shadow-[0_8px_20px_rgba(94,43,255,0.32)] group-hover:scale-105 transition-transform shrink-0">
                    <ResikMainMascot className="w-10 h-10" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-extrabold text-[#1A1530] text-lg tracking-tight leading-none block truncate">
                      ResikAI
                    </span>
                    <span className="text-[11px] text-[#6E6885] font-semibold block truncate">
                      Smart Waste Hub
                    </span>
                  </div>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Buka sidebar ResikAI"
                  title="Buka sidebar"
                  className="w-11 h-11 rounded-2xl bg-[#5E2BFF] flex items-center justify-center shadow-[0_8px_20px_rgba(94,43,255,0.32)] hover:scale-105 transition-transform shrink-0 cursor-pointer"
                >
                  <ResikMainMascot className="w-10 h-10" />
                </button>
              )}

              {sidebarOpen && (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Tutup sidebar"
                  title="Tutup sidebar"
                  className="w-9 h-9 rounded-xl bg-[#F3F2F8] text-[#5E2BFF] hover:bg-[#EFE8FF] flex items-center justify-center transition shrink-0"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sidebar Nav Items */}
            <nav className="space-y-1.5" aria-label="Sidebar Navigasi">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isActivePath(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={!sidebarOpen ? item.label : undefined}
                    className={`relative flex items-center ${
                      sidebarOpen ? "gap-3 px-4" : "justify-center px-0"
                    } py-3 rounded-2xl text-sm font-bold transition-all ${
                      active
                        ? "text-white"
                        : "text-[#6E6885] hover:text-[#1A1530] hover:bg-[#F3F2F8]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="desktop-sidebar-active"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-2xl bg-[#5E2BFF] shadow-[0_10px_24px_rgba(94,43,255,0.32)]"
                      />
                    )}
                    <Icon className="w-[18px] h-[18px] relative z-10 shrink-0" />
                    {sidebarOpen && (
                      <span className="relative z-10 truncate">
                        {item.label}
                      </span>
                    )}
                    {sidebarOpen && item.href === "/scan" && !active && (
                      <span className="relative z-10 ml-auto text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#A7ED0C] text-[#1A1530]">
                        AI
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom-Left Promo Card (only when sidebar is expanded) */}
          {sidebarOpen ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="mt-8 rounded-[26px] overflow-hidden relative p-4 bg-[#A7ED0C] shadow-[0_12px_28px_rgba(167,237,12,0.32)]"
            >
              <StickerStar className="w-6 h-6 absolute top-3 right-3 opacity-90" />
              <CharRibbonGirl className="w-16 h-16 absolute -bottom-2 -right-2 drop-shadow-sm" />

              <div className="relative z-10 space-y-2 pr-8">
                <span className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#5E2BFF] text-white">
                  100% Gratis!
                </span>
                <p className="text-xs font-extrabold text-[#1A1530] leading-snug">
                  Scan limbah &amp; dapatkan panduan 3R instan!
                </p>
                <Link
                  href="/scan"
                  aria-label="Mulai Scan"
                  className="mt-2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#5E2BFF] text-white shadow-[0_6px_16px_rgba(94,43,255,0.36)] hover:bg-[#4718CC] transition"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ) : (
            <div className="flex justify-center pt-6">
              <Link
                href="/scan"
                title="Mulai Scan AI"
                className="w-11 h-11 rounded-2xl bg-[#A7ED0C] text-[#1A1530] flex items-center justify-center shadow-md hover:scale-105 transition"
              >
                <Camera className="w-5 h-5" />
              </Link>
            </div>
          )}
        </motion.aside>

        {/* Mobile Slide-Over Sidebar Drawer */}
        <AnimatePresence>
          {mobileDrawerOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileDrawerOpen(false)}
                className="lg:hidden fixed inset-0 z-50 bg-[#1A1530]/40 backdrop-blur-xs"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="lg:hidden fixed top-0 left-0 bottom-0 z-50 w-[264px] bg-white p-5 shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Link
                      href="/"
                      onClick={() => setMobileDrawerOpen(false)}
                      className="flex items-center gap-2.5"
                    >
                      <div className="w-10 h-10 rounded-2xl bg-[#5E2BFF] flex items-center justify-center">
                        <ResikMainMascot className="w-9 h-9" />
                      </div>
                      <span className="font-extrabold text-[#1A1530] text-lg">
                        ResikAI
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileDrawerOpen(false)}
                      aria-label="Tutup menu"
                      className="w-9 h-9 rounded-xl bg-[#F3F2F8] text-[#1A1530] flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <nav className="space-y-1.5">
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = isActivePath(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileDrawerOpen(false)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition ${
                            active
                              ? "bg-[#5E2BFF] text-white shadow-[0_8px_20px_rgba(94,43,255,0.28)]"
                              : "text-[#6E6885] hover:bg-[#F3F2F8] hover:text-[#1A1530]"
                          }`}
                        >
                          <Icon className="w-[18px] h-[18px]" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <div className="rounded-[24px] p-4 bg-[#A7ED0C] relative overflow-hidden">
                  <CharRibbonGirl className="w-14 h-14 absolute -bottom-2 -right-2" />
                  <p className="text-xs font-extrabold text-[#1A1530] pr-10">
                    Scan limbah rumah tangga secara gratis!
                  </p>
                  <Link
                    href="/scan"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-extrabold px-3 py-1.5 rounded-full bg-[#5E2BFF] text-white"
                  >
                    Mulai Scan <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Mobile Top Bar with Drawer Toggle */}
        <header className="lg:hidden sticky top-0 z-30 bg-[#F3F2F8]/85 backdrop-blur-md px-4 py-3.5 flex items-center justify-between border-b border-[#5E2BFF]/10">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Buka sidebar menu"
              className="w-10 h-10 rounded-2xl bg-white shadow-xs border border-[#5E2BFF]/12 flex items-center justify-center text-[#5E2BFF]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-[#5E2BFF] flex items-center justify-center shadow-[0_6px_16px_rgba(94,43,255,0.28)]">
                <ResikMainMascot className="w-8 h-8" />
              </div>
              <div>
                <span className="font-extrabold text-[#1A1530] text-base leading-none block tracking-tight">
                  ResikAI
                </span>
                <span className="text-[10px] text-[#6E6885] font-semibold">
                  Asisten Limbah
                </span>
              </div>
            </Link>
          </div>

          <Link
            href="/profil"
            aria-label="Profil dan Akun"
            className="relative w-10 h-10 rounded-full bg-white shadow-[0_4px_14px_rgba(94,43,255,0.08)] border border-[#5E2BFF]/15 flex items-center justify-center text-[#1A1530] hover:border-[#5E2BFF] transition"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-[#A7ED0C] ring-2 ring-[#5E2BFF]" />
          </Link>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 px-4 pt-4 pb-32 lg:p-7 lg:m-3 lg:rounded-[28px] lg:bg-[#F3F2F8]">
          {children}
        </main>
      </div>

      {/* Liquid Glass Curved Floating Bottom Nav on Mobile */}
      <CurvedBottomNav />

      {/* Floating ResikAI Chatbot with Main Character Logo */}
      <FloatingChatbot />
    </div>
  );
}
