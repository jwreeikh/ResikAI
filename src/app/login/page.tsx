"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, Loader2 } from "lucide-react";
import ScrollRevealTitle from "@/components/motion/ScrollRevealTitle";
import MotionCard from "@/components/motion/MotionCard";
import { ResikMainMascot } from "@/components/characters/ResikCharacters";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function doLogin(targetEmail: string, targetPassword: string) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });

      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        setError(data.error || "Login gagal. Periksa email dan password Anda.");
      } else {
        router.push("/profil");
        router.refresh();
      }
    } catch {
      setError("Koneksi bermasalah. Pastikan server sedang berjalan lalu coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await doLogin(email, password);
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
            text="Masuk (Sign In)"
            className="text-xl font-extrabold text-[#1A1530]"
          />
          <p className="text-xs text-[#6E6885]">
            Masuk untuk menyimpan riwayat scan limbah dan akses fitur lengkap
            ResikAI.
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
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
              <LogIn className="w-4 h-4 text-[#A7ED0C]" />
            )}
            Masuk Sekarang
          </button>
        </form>

        <div className="rounded-2xl bg-[#EFE8FF] border border-[#5E2BFF]/15 p-3.5 text-[11px] text-[#362C59] space-y-2">
          <p className="font-extrabold text-[#1A1530]">
            Akun Demo (Klik Langsung untuk Masuk):
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setEmail("warga@resikai.id");
                setPassword("warga1234");
                doLogin("warga@resikai.id", "warga1234");
              }}
              className="rounded-xl bg-white px-3 py-2 font-bold text-[#5E2BFF] hover:bg-[#A7ED0C] hover:text-[#1A1530] transition text-center shadow-xs"
            >
              Masuk Warga Demo
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setEmail("admin@resikai.id");
                setPassword("admin1234");
                doLogin("admin@resikai.id", "admin1234");
              }}
              className="rounded-xl bg-white px-3 py-2 font-bold text-[#5E2BFF] hover:bg-[#A7ED0C] hover:text-[#1A1530] transition text-center shadow-xs"
            >
              Masuk Admin Demo
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-[#6E6885]">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="text-[#5E2BFF] font-extrabold hover:underline"
          >
            Daftar (Sign Up)
          </Link>
        </p>
      </MotionCard>
    </div>
  );
}
