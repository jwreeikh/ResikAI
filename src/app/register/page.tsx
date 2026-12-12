"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus, Loader2 } from "lucide-react";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";
import { ResikMainMascot } from "@/components/characters/ResikCharacters";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, city, password }),
      });

      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        setError(data.error || "Pendaftaran gagal.");
      } else {
        router.push("/profil");
        router.refresh();
      }
    } catch {
      setError("Koneksi bermasalah. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto space-y-5 pt-2">
      <MotionCard
        hoverLift={false}
        className="rounded-[28px] bg-white border border-[#5E2BFF]/15 p-6 shadow-[0_12px_34px_rgba(94,43,255,0.08)] space-y-5"
      >
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#EFE8FF] ring-4 ring-[#A7ED0C] flex items-center justify-center">
            <ResikMainMascot className="w-14 h-14" />
          </div>
          <ScrollRevealTitle
            as="h1"
            text="Daftar Akun (Sign Up)"
            className="text-xl font-extrabold text-[#1A1530]"
          />
          <p className="text-xs text-[#6E6885]">
            Buat akun ResikAI gratis untuk menyimpan riwayat identifikasi limbah
            Anda.
          </p>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold p-3">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#1A1530] mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="w-full rounded-2xl bg-[#F3F2F8] border border-[#5E2BFF]/12 px-4 py-3 text-sm text-[#1A1530] focus:outline-none focus:ring-2 focus:ring-[#5E2BFF]/40"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A1530] mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-2xl bg-[#F3F2F8] border border-[#5E2BFF]/12 px-4 py-3 text-sm text-[#1A1530] focus:outline-none focus:ring-2 focus:ring-[#5E2BFF]/40"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A1530] mb-1">
              Kota / Kabupaten (Opsional)
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Contoh: Surabaya"
              className="w-full rounded-2xl bg-[#F3F2F8] border border-[#5E2BFF]/12 px-4 py-3 text-sm text-[#1A1530] focus:outline-none focus:ring-2 focus:ring-[#5E2BFF]/40"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1A1530] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-2xl bg-[#F3F2F8] border border-[#5E2BFF]/12 px-4 py-3 text-sm text-[#1A1530] focus:outline-none focus:ring-2 focus:ring-[#5E2BFF]/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#5E2BFF] text-white font-bold text-sm py-3.5 shadow-[0_8px_20px_rgba(94,43,255,0.3)] hover:bg-[#4718CC] disabled:opacity-60 transition"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#A7ED0C]" />
            ) : (
              <UserPlus className="w-4 h-4 text-[#A7ED0C]" />
            )}
            Daftar Sekarang
          </button>
        </form>

        <p className="text-center text-xs text-[#6E6885]">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-[#5E2BFF] font-extrabold hover:underline"
          >
            Masuk (Sign In)
          </Link>
        </p>
      </MotionCard>
    </div>
  );
}
