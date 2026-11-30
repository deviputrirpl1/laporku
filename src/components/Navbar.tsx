import { Suspense } from "react";
import Link from "next/link";
import { clearAdminSessionCookie, isAdminAuthenticated } from "@/lib/session";
import TombolLogout from "./TombolLogout";

async function MenuAuthAdmin() {
  const isAdmin = await isAdminAuthenticated();

  async function handleLogout() {
    "use server";
    await clearAdminSessionCookie();
  }

  if (isAdmin) {
    return (
      <>
        <Link
          href="/admin"
          className="rounded-lg border border-red-300/60 bg-red-800/70 px-3 py-1.5 font-medium text-white transition hover:bg-red-800"
        >
          Panel Admin
        </Link>
        <TombolLogout onLogout={handleLogout} />
      </>
    );
  }

  return (
    <Link
      href="/login"
      className="rounded-lg border border-red-300/60 px-3 py-1.5 font-medium text-red-50 transition hover:bg-red-800 hover:text-white"
    >
      Login Admin
    </Link>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-red-200 bg-red-700 text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-red-700">
              LK
            </span>
            <div>
              <span className="block text-base leading-none text-white">LaporKu</span>
              <span className="mt-0.5 block text-[11px] font-normal text-red-100">
                Fasilitas Sekolah
              </span>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium sm:gap-2">
            <Link
              href="/"
              className="rounded-lg px-3 py-1.5 text-red-50 transition hover:bg-red-800 hover:text-white"
            >
              Beranda
            </Link>
            <Link
              href="/laporan"
              className="rounded-lg px-3 py-1.5 text-red-50 transition hover:bg-red-800 hover:text-white"
            >
              Daftar Laporan
            </Link>
            <Link
              href="/lacak"
              className="rounded-lg px-3 py-1.5 text-red-50 transition hover:bg-red-800 hover:text-white"
            >
              Lacak Kode
            </Link>
            <Link
              href="/lapor"
              className="rounded-lg bg-white px-3.5 py-1.5 font-semibold text-red-700 shadow-xs transition hover:bg-red-50"
            >
              + Buat Laporan
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Suspense
            fallback={
              <span className="rounded-lg border border-red-300/40 px-3 py-1.5 text-red-100">
                Memuat...
              </span>
            }
          >
            <MenuAuthAdmin />
          </Suspense>
        </div>
      </div>
    </header>
  );
}