"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, ShieldAlert } from "lucide-react";
import type { DropoffLocation, WasteCategory } from "@/types";

interface Stats {
  totalUsers: number;
  totalScans: number;
  totalLocations: number;
  categoryCount: Record<string, number>;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [locations, setLocations] = useState<DropoffLocation[]>([]);
  const [forbidden, setForbidden] = useState(false);

  const [name, setName] = useState("");
  const [locationType, setLocationType] = useState<DropoffLocation["locationType"]>("Bank Sampah");
  const [address, setAddress] = useState("");
  const [mapsUrl, setMapsUrl] = useState("");
  const [category, setCategory] = useState<WasteCategory>("Anorganik");

  async function loadAll() {
    const res = await fetch("/api/admin/stats");
    if (res.status === 403 || res.status === 401) {
      setForbidden(true);
      return;
    }
    setStats(await res.json());
    const locRes = await fetch("/api/dropoff");
    const locData = await locRes.json();
    setLocations(locData.locations || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleAddLocation(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/dropoff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        locationType,
        acceptedCategories: [category],
        address,
        mapsUrl: mapsUrl || "https://www.google.com/maps",
      }),
    });
    if (res.ok) {
      setName("");
      setAddress("");
      setMapsUrl("");
      loadAll();
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/dropoff?id=${id}`, { method: "DELETE" });
    loadAll();
  }

  if (forbidden) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center space-y-2 mt-4">
        <ShieldAlert className="w-8 h-8 text-red-600 mx-auto" />
        <h1 className="text-sm font-bold text-red-900">Akses Khusus Administrator</h1>
        <p className="text-xs text-red-700">
          Silakan login menggunakan akun admin (<code>admin@resikai.id</code> / <code>admin1234</code>).
        </p>
        <Link href="/login" className="inline-block rounded-xl bg-red-700 text-white text-xs font-bold px-4 py-2">
          Ke Halaman Login
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-bold text-gray-900">Dashboard Admin ResikAI</h1>
        <p className="text-xs text-gray-600">Ringkasan data sistem &amp; pengelolaan direktori solusi alternatif.</p>
      </div>

      {stats && (
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
            <p className="text-lg font-bold text-emerald-900">{stats.totalUsers}</p>
            <p className="text-[10px] text-emerald-700 font-semibold">Pengguna</p>
          </div>
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-center">
            <p className="text-lg font-bold text-blue-900">{stats.totalScans}</p>
            <p className="text-[10px] text-blue-700 font-semibold">Total Scan</p>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-center">
            <p className="text-lg font-bold text-amber-900">{stats.totalLocations}</p>
            <p className="text-[10px] text-amber-700 font-semibold">Lokasi</p>
          </div>
        </div>
      )}

      {/* Form Tambah Lokasi */}
      <form onSubmit={handleAddLocation} className="rounded-2xl border border-gray-200 bg-gray-50 p-4 space-y-2.5">
        <h2 className="text-xs font-bold text-gray-900 flex items-center gap-1">
          <Plus className="w-4 h-4 text-emerald-700" /> Tambah Lokasi Solusi Alternatif
        </h2>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama Bank Sampah / TPS3R / Dropbox"
          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs"
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={locationType}
            onChange={(e) => setLocationType(e.target.value as DropoffLocation["locationType"])}
            className="rounded-xl border border-gray-300 bg-white px-2.5 py-2 text-xs"
          >
            <option value="Bank Sampah">Bank Sampah</option>
            <option value="TPS3R">TPS3R</option>
            <option value="Dropbox B3">Dropbox B3</option>
            <option value="Pengepul Khusus">Pengepul Khusus</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as WasteCategory)}
            className="rounded-xl border border-gray-300 bg-white px-2.5 py-2 text-xs"
          >
            <option value="Organik">Organik</option>
            <option value="Anorganik">Anorganik</option>
            <option value="Residu">Residu</option>
            <option value="B3">B3</option>
          </select>
        </div>
        <input
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Alamat lengkap"
          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs"
        />
        <input
          type="url"
          value={mapsUrl}
          onChange={(e) => setMapsUrl(e.target.value)}
          placeholder="Link Google Maps (opsional)"
          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-700 text-white font-bold text-xs py-2.5 hover:bg-emerald-800"
        >
          Simpan Lokasi Baru
        </button>
      </form>

      {/* Daftar Lokasi */}
      <div className="space-y-2">
        <h2 className="text-xs font-bold text-gray-900">Daftar Lokasi Terdaftar</h2>
        {locations.map((loc) => (
          <div key={loc.id} className="rounded-xl border border-gray-200 bg-white p-3 flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-gray-900">{loc.name}</p>
              <p className="text-[11px] text-gray-600">{loc.locationType} • {loc.acceptedCategories.join(", ")}</p>
              <p className="text-[11px] text-gray-500">{loc.address}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(loc.id)}
              className="text-gray-400 hover:text-red-600 p-1"
              title="Hapus lokasi"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
