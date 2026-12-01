import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "LaporKu — Sistem Pelaporan Fasilitas Sekolah",
  description:
    "Platform pelaporan fasilitas sekolah secara transparan, cepat, dan terpantau.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${plusJakartaSans.className} min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 antialiased`}
      >
        <Navbar />
        <main className="w-full max-w-none">{children}</main>
      </body>
    </html>
  );
}