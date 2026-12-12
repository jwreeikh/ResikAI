import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import MobileShell from "@/components/layout/MobileShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ResikAI — Asisten Pengolahan Limbah Rumah Tangga",
  description:
    "Platform asisten pengolahan limbah rumah tangga berbasis Multimodal AI dengan rekomendasi solusi alternatif terintegrasi.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#5E2BFF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased bg-[#F3F2F8] text-[#1A1530]">
        <SmoothScrollProvider>
          <MobileShell>{children}</MobileShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
