"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogIn,
  LogOut,
  UserPlus,
  ShieldCheck,
  MapPin,
  Camera,
  ImagePlus,
  RotateCcw,
} from "lucide-react";
import type { SafeUser } from "@/types";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";
import { ResikMainMascot } from "@/components/characters/ResikCharacters";
import {
  loadProfileMedia,
  saveProfileMedia,
  subscribeProfileMedia,
  compressImageFile,
  type ProfileMedia,
} from "@/lib/profileMedia";

export default function ProfilPage() {
  const router = useRouter();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const [user, setUser] = useState<SafeUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [profileMedia, setProfileMedia] = useState<ProfileMedia>({
    avatarUrl: null,
    bannerUrl: null,
  });

  useEffect(() => {
    setProfileMedia(loadProfileMedia());
    const unsub = subscribeProfileMedia(setProfileMedia);
    fetch("/api/auth/me", { cache: "no-store", credentials: "include" })
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((d) => setUser(d.user || null))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
    return unsub;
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

  async function handleLogout() {
    setLogoutLoading(true);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
      router.refresh();
    } catch {
      setUser(null);
    } finally {
      setLogoutLoading(false);
    }
  }

  if (loading) {
    return (
      <p className="text-xs text-[#6E6885] text-center py-12">
        Memuat profil...
      </p>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-5 pt-2">
      {/* Hidden File Inputs */}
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

      {/* Profile Header Card with Custom Background & Avatar Upload */}
      <MotionCard
        hoverLift={false}
        className="rounded-[28px] overflow-hidden border border-[#5E2BFF]/15 bg-white shadow-[0_12px_34px_rgba(94,43,255,0.08)]"
      >
        {/* Background Banner */}
        <div className="relative h-36 bg-gradient-to-r from-[#5E2BFF] via-[#7445FF] to-[#A7ED0C]">
          {profileMedia.bannerUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profileMedia.bannerUrl}
              alt="Background profil"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1530]/45 to-transparent" />

          {/* Banner Controls */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-[#1A1530] hover:bg-[#A7ED0C] transition shadow-sm"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#5E2BFF]" />
              Ganti Background
            </button>
            {profileMedia.bannerUrl && (
              <button
                type="button"
                onClick={() =>
                  setProfileMedia(saveProfileMedia({ bannerUrl: null }))
                }
                title="Reset background ke default"
                className="p-1.5 rounded-full bg-white/90 backdrop-blur text-[#1A1530] hover:bg-red-50 hover:text-red-600 transition shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Avatar + Info */}
        <div className="px-6 pb-6 -mt-12 relative z-10 text-center space-y-3">
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full bg-[#EFE8FF] ring-4 ring-white shadow-lg overflow-hidden flex items-center justify-center">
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

            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              title="Unggah foto profil"
              aria-label="Unggah foto profil"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#5E2BFF] text-[#A7ED0C] ring-2 ring-white flex items-center justify-center shadow-md hover:scale-110 transition"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {profileMedia.avatarUrl && (
            <div>
              <button
                type="button"
                onClick={() =>
                  setProfileMedia(saveProfileMedia({ avatarUrl: null }))
                }
                className="text-[11px] font-bold text-[#6E6885] hover:text-[#5E2BFF] transition"
              >
                Kembalikan foto profil default
              </button>
            </div>
          )}

          {user ? (
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <ScrollRevealTitle
                  as="h1"
                  text={user.name}
                  className="text-xl font-extrabold text-[#1A1530]"
                />
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#A7ED0C] text-[#1A1530]">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-[#6E6885]">{user.email}</p>
              <p className="text-[11px] text-[#8B84A3] inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#5E2BFF]" /> {user.city}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <ScrollRevealTitle
                as="h1"
                text="Sahabat ResikAI"
                className="text-xl font-extrabold text-[#1A1530]"
              />
              <p className="text-xs text-[#6E6885] max-w-xs mx-auto leading-relaxed">
                Masuk (Sign In) atau Daftar (Sign Up) agar riwayat scan limbah
                Anda tersimpan otomatis.
              </p>
            </div>
          )}
        </div>
      </MotionCard>

      {!user ? (
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#5E2BFF] text-white text-xs font-bold py-3.5 shadow-[0_8px_20px_rgba(94,43,255,0.3)] hover:bg-[#4718CC] transition"
          >
            <LogIn className="w-4 h-4 text-[#A7ED0C]" /> Sign In
          </Link>
          <Link
            href="/register"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#A7ED0C] text-[#1A1530] text-xs font-extrabold py-3.5 hover:bg-[#96d907] transition"
          >
            <UserPlus className="w-4 h-4" /> Sign Up
          </Link>
        </div>
      ) : (
        <>
          {user.role === "admin" && (
            <MotionCard delay={0.05}>
              <Link
                href="/admin/dashboard"
                className="flex items-center justify-between rounded-[24px] border border-[#5E2BFF]/20 bg-[#EFE8FF] p-4 text-[#1A1530] hover:bg-[#e5d9ff] transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#5E2BFF] text-[#A7ED0C] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold">
                      Panel Administrator
                    </p>
                    <p className="text-[11px] text-[#4718CC]">
                      Kelola Bank Sampah &amp; statistik sistem
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#5E2BFF]">
                  Buka →
                </span>
              </Link>
            </MotionCard>
          )}

          <button
            type="button"
            disabled={logoutLoading}
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 text-red-700 font-bold text-xs py-3.5 hover:bg-red-100 disabled:opacity-60 transition"
          >
            <LogOut className="w-4 h-4" />{" "}
            {logoutLoading ? "Sedang keluar..." : "Keluar (Sign Out / Logout)"}
          </button>
        </>
      )}
    </div>
  );
}
