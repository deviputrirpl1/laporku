import { Suspense } from "react";
import Link from "next/link";
import { getDaftarKategori, getDaftarLaporan } from "@/lib/queries";
import { getNamaKategori, type Laporan } from "@/lib/types";

function getBadgeStatusStyle(status: Laporan["status"]) {
  switch (status) {
    case "selesai":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "diproses":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
}

function getLabelStatus(status: Laporan["status"]) {
  switch (status) {
    case "selesai":
      return "Selesai";
    case "diproses":
      return "Sedang Diproses";
    default:
      return "Baru";
  }
}

async function KontenDaftarLaporan() {
  const [kategoriList, laporanList] = await Promise.all([
    getDaftarKategori(),
    getDaftarLaporan(),
  ]);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
            Daftar Laporan Fasilitas
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Menampilkan {laporanList.length} laporan dari {kategoriList.length} kategori.
          </p>
        </div>

        <Link
          href="/lapor"
          className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700"
        >
          + Buat Laporan
        </Link>
      </div>

      {laporanList.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
          Belum ada laporan fasilitas yang masuk.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {laporanList.map((item) => {
            const hrefDetail = item.kode ? `/laporan/${item.kode}` : "/laporan";
            const namaKategori = getNamaKategori(item);

            return (
              <Link
                key={item.id}
                href={hrefDetail}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-2xs transition hover:border-red-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-neutral-400">
                      {item.kode || "LP-----"}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getBadgeStatusStyle(
                        item.status
                      )}`}
                    >
                      {getLabelStatus(item.status)}
                    </span>
                  </div>

                  <h2 className="mt-3 line-clamp-1 text-base font-bold text-neutral-900 transition group-hover:text-red-700">
                    {item.judul}
                  </h2>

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
      )}
    </main>
  );
}

export default function DaftarLaporanPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-500">
           Memuat daftar laporan...
        </div>
      }
    >
      <KontenDaftarLaporan />
    </Suspense>
  );
}