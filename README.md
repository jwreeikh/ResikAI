# ResikAI — Struktur Proyek Website (Mobile-First & PWA Ready)

Struktur ini dirancang untuk **Next.js (App Router) + Tailwind CSS + Prisma (MySQL/PostgreSQL)** agar satu proyek mencakup:
- **Mobile Website & PWA** (nyaman dipakai di HP dengan Bottom Navigation & akses kamera belakang langsung)
- **Desktop Website** (responsif untuk pengguna umum dan dashboard Admin)
- **Backend API** terintegrasi untuk Multimodal AI (Gemini Vision) dan database solusi alternatif.

## Peta Folder

```text
resikai-web/
├── public/
│   ├── manifest.json            # Konfigurasi PWA (bisa di-install ke layar utama HP)
│   ├── icons/                   # Ikon aplikasi mobile (192x192, 512x512)
│   └── images/                  # Aset gambar statis / ilustrasi edukasi
├── prisma/
│   └── schema.prisma            # Skema database (riwayat scan, lokasi bank sampah, edukasi, admin)
├── src/
│   ├── app/
│   │   ├── (user)/              # Grup halaman Pengguna Umum (desain Mobile-First)
│   │   │   ├── scan/            # Halaman kamera & upload foto limbah
│   │   │   ├── hasil/[id]/      # Hasil identifikasi, analisa, panduan langkah, & fallback
│   │   │   ├── solusi-alternatif/ # Direktori Bank Sampah, TPS3R, & dropbox B3 + Maps
│   │   │   ├── riwayat/         # Riwayat limbah yang pernah di-scan
│   │   │   └── edukasi/         # Artikel & panduan 3R / KLHK
│   │   ├── admin/               # Grup halaman Administrator (Desktop-friendly)
│   │   │   ├── dashboard/       # Statistik limbah terbanyak & ringkasan sistem
│   │   │   ├── lokasi/          # CRUD data Bank Sampah / TPS3R / layanan khusus
│   │   │   └── edukasi/         # CRUD konten edukasi pengolahan limbah
│   │   └── api/                 # Backend API Routes
│   │       ├── analyze/         # Endpoint kirim foto ke Gemini API -> JSON terstruktur
│   │       ├── dropoff/         # Endpoint ambil & filter lokasi solusi alternatif
│   │       ├── history/         # Endpoint simpan & ambil riwayat scan
│   │       └── admin/stats/     # Endpoint statistik untuk dashboard admin
│   ├── components/
│   │   ├── layout/              # MobileShell, BottomNav (HP), TopNav (Desktop), AdminSidebar
│   │   ├── scan/                # CameraCapture, ImagePreview, OptionalNoteInput
│   │   ├── result/              # WasteBadge, ImpactAnalysis, StepChecklist, CorrectionModal
│   │   ├── dropoff/             # LocationCard, CategoryFilter, GoogleMapsButton
│   │   ├── admin/               # LocationForm, StatsChart, DataTable
│   │   └── ui/                  # Komponen dasar (Button, Card, Modal, LoadingSpinner)
│   ├── lib/                     # Konfigurasi Gemini API, system prompt, koneksi DB
│   └── types/                   # Tipe data TypeScript (WasteAnalysisResult, DropoffLocation, dll.)
└── .env.example                 # Template environment variables
```

## Catatan Desain Mobile Website
1. **Viewport & Mobile Shell:** Gunakan container responsif (`max-w-md mx-auto` di HP/tablet, melebar rapi di desktop) dengan **Bottom Navigation Bar** di layar mobile (`Beranda`, `Scan`, `Lokasi`, `Riwayat`).
2. **Akses Kamera Langsung:** Gunakan `<input type="file" accept="image/*" capture="environment" />` atau `navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })` agar kamera belakang HP langsung terbuka.
3. **PWA (Add to Home Screen):** File `public/manifest.json` sudah disiapkan agar website bisa dipasang di layar utama HP masyarakat seperti aplikasi mobile.
