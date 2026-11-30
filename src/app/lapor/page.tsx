import { Suspense } from "react";
import Link from "next/link";
import { getDaftarKategori } from "@/lib/queries";
import FormBuatLaporan from "./FormBuatLaporan";

async function KontenBuatLaporan() {
  const kategoriList = await getDaftarKategori();

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
            Buat Laporan Fasilitas
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Laporkan kerusakan sarana atau prasarana sekolah agar segera ditindaklanjuti.
          </p>
        </div>

        <Link
          href="/laporan"
          className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50"
        >
          &larr; Daftar Laporan
        </Link>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs sm:p-8">
        <FormBuatLaporan kategoriList={kategoriList} />
      </section>
    </main>
  );
}

export default function LaporPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-8 text-sm text-neutral-500">
          Memuat form laporan...
        </div>
      }
    >
      <KontenBuatLaporan />
    </Suspense>
  );
}