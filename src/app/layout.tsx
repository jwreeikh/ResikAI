import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import MobileShell from "@/components/layout/MobileShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${plusJakartaSans.className} antialiased bg-[#F3F2F8] text-[#1A1530]`}
        style={{ fontFamily: '"Plus Jakarta Sans", var(--font-jakarta), sans-serif' }}
      >
        <SmoothScrollProvider>
          <MobileShell>{children}</MobileShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
