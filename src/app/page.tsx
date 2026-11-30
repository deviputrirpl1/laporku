import { Suspense } from "react";
import Link from "next/link";
import { getDaftarKategori, getDaftarLaporan } from "@/lib/queries";
import { getNamaKategori } from "@/lib/types";

function getBadgeStatusStyle(status: string | null | undefined) {
  switch (status?.toLowerCase()) {
    case "selesai":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "diproses":
    case "sedang diproses":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
}

function getLabelStatus(status: string | null | undefined) {
  switch (status?.toLowerCase()) {
    case "selesai":
      return "Selesai";
    case "diproses":
    case "sedang diproses":
      return "Sedang Diproses";
    default:
      return "Baru";
  }
}

async function KontenBeranda() {
  const [kategoriList, laporanList] = await Promise.all([
    getDaftarKategori(),
    getDaftarLaporan(),
  ]);

  const totalLaporan = laporanList.length;
  const jumlahBaru = laporanList.filter(
    (item) => !item.status || item.status.toLowerCase() === "baru"
  ).length;
  const jumlahDiproses = laporanList.filter((item) => {
    const s = item.status?.toLowerCase() ?? "";
    return s.includes("proses");
  }).length;
  const jumlahSelesai = laporanList.filter(
    (item) => item.status?.toLowerCase() === "selesai"
  ).length;

  const laporanTerbaru = laporanList.slice(0, 6);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-6 py-10 text-white shadow-sm sm:px-10">
        <span className="inline-block rounded-full bg-red-950/35 px-3.5 py-1 text-xs font-medium text-red-50">
          Sistem Pelaporan Fasilitas Sekolah
        </span>
        <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          Fasilitas Rusak? Laporkan Langsung &amp; Pantau Progresnya.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-red-50/95 sm:text-base">
          Sampaikan keluhan sarana dan prasarana sekolah, dapatkan kode pelacakan unik,
          dan lihat status tindak lanjut hingga selesai.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/lapor"
            className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-red-700 shadow-xs transition hover:bg-red-50"
          >
            + Buat Laporan Baru
          </Link>
          <Link
            href="/lacak"
            className="rounded-lg border border-red-200/70 bg-red-800/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800/70"
          >
            Lacak Kode Laporan
          </Link>
          <Link
            href="/laporan"
            className="rounded-lg border border-red-200/70 bg-red-800/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800/70"
          >
            Lihat Semua Laporan
          </Link>
        </div>
      </section>

      {/* Kartu Statistik */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-neutral-500">Total Laporan</p>
          <p className="mt-2 text-3xl font-extrabold text-neutral-900">{totalLaporan}</p>
        </div>
        <div className="rounded-xl border border-rose-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-rose-700">Status Baru</p>
          <p className="mt-2 text-3xl font-extrabold text-rose-600">{jumlahBaru}</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-amber-700">Sedang Diproses</p>
          <p className="mt-2 text-3xl font-extrabold text-amber-500">{jumlahDiproses}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-2xs">
          <p className="text-xs font-medium text-emerald-700">Selesai</p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600">{jumlahSelesai}</p>
        </div>
      </section>

      {/* Laporan Terbaru */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">Laporan Terbaru</h2>
            <p className="mt-0.5 text-sm text-neutral-500">
              {kategoriList.length} kategori fasilitas tersedia di sistem.
            </p>
          </div>
          <Link
            href="/laporan"
            className="text-sm font-semibold text-red-700 transition hover:text-red-800"
          >
            Semua laporan &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {laporanTerbaru.map((item) => {
            const hrefDetail = item.kode ? `/laporan/${item.kode}` : "/laporan";
           const namaKategori = getNamaKategori(item);

            return (
              <Link
                key={item.id ?? item.kode ?? item.judul}
                href={hrefDetail}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-2xs transition hover:border-red-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-neutral-400">
                      {item.kode ?? "LP-----"}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getBadgeStatusStyle(
                        item.status
                      )}`}
                    >
                      {getLabelStatus(item.status)}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-1 text-base font-bold text-neutral-900 transition group-hover:text-red-700">
                    {item.judul}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm text-neutral-600">
                    {item.deskripsi}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500">
                  <span className="truncate">
                    {namaKategori}
                    {item.lokasi ? ` • ${item.lokasi}` : ""}
                  </span>
                  <span className="shrink-0 font-semibold text-amber-600">
  &#128077; {item.dukungan ?? 0}
</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-500">
          Memuat data laporan...
        </div>
      }
    >
      <KontenBeranda />
    </Suspense>
  );
}