import Link from "next/link";
import { getDaftarKategori, getDaftarLaporan } from "@/lib/queries";
import { getNamaKategori } from "@/lib/types";



function badgeStatus(status: string) {
  if (status === "selesai") {
    return "bg-emerald-100 text-emerald-800 border-emerald-200";
  }
  if (status === "diproses") {
    return "bg-amber-100 text-amber-800 border-amber-200";
  }
  return "bg-red-100 text-red-800 border-red-200";
}

export default async function HomePage() {
  const [laporanList, kategoriList] = await Promise.all([
    getDaftarLaporan(),
    getDaftarKategori(),
  ]);

  const totalBaru = laporanList.filter((item) => item.status === "baru").length;
  const totalDiproses = laporanList.filter((item) => item.status === "diproses").length;
  const totalSelesai = laporanList.filter((item) => item.status === "selesai").length;
  const laporanTerbaru = laporanList.slice(0, 6);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-2xl border border-red-200 bg-gradient-to-br from-red-700 via-red-600 to-rose-700 p-6 text-white shadow-sm sm:p-8">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-red-50">
            Sistem Pelaporan Fasilitas Sekolah
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Fasilitas Rusak? Laporkan Langsung &amp; Pantau Progresnya.
          </h1>
          <p className="text-sm leading-relaxed text-red-50 sm:text-base">
            Sampaikan keluhan sarana dan prasarana sekolah, dapatkan kode pelacakan unik, dan
            lihat status tindak lanjut hingga selesai.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/lapor"
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-red-700 shadow-xs transition hover:bg-red-50"
            >
              + Buat Laporan Baru
            </Link>
            <Link
              href="/lacak"
              className="rounded-xl border border-white/40 bg-red-800/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800/70"
            >
              Lacak Kode Laporan
            </Link>
            <Link
              href="/laporan"
              className="rounded-xl border border-white/40 bg-red-800/40 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800/70"
            >
              Lihat Semua Laporan
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <p className="text-xs font-medium text-slate-500">Total Laporan</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{laporanList.length}</p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-2xs">
          <p className="text-xs font-medium text-red-700">Status Baru</p>
          <p className="mt-1 text-2xl font-extrabold text-red-800">{totalBaru}</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 shadow-2xs">
          <p className="text-xs font-medium text-amber-700">Sedang Diproses</p>
          <p className="mt-1 text-2xl font-extrabold text-amber-800">{totalDiproses}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-2xs">
          <p className="text-xs font-medium text-emerald-700">Selesai</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-800">{totalSelesai}</p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Laporan Terbaru</h2>
            <p className="text-sm text-slate-500">
              {kategoriList.length} kategori fasilitas tersedia di sistem.
            </p>
          </div>
          <Link
            href="/laporan"
            className="text-sm font-semibold text-red-700 hover:text-red-800 hover:underline"
          >
            Semua laporan →
          </Link>
        </div>

        {laporanTerbaru.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm font-medium text-slate-600">
              Belum ada laporan yang masuk. Mulai buat laporan pertama!
            </p>
            <Link
              href="/lapor"
              className="mt-3 inline-block rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
            >
              + Buat Laporan
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {laporanTerbaru.map((item) => (
              <Link
                key={item.id}
                href={`/laporan/${encodeURIComponent(item.kode)}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-red-300 hover:shadow-sm"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-700">
                      {item.kode}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeStatus(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 transition group-hover:text-red-700">
                    {item.judul}
                  </h3>
                  <p className="line-clamp-2 text-sm text-slate-600">{item.deskripsi}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>
                    {getNamaKategori(item)} • {item.lokasi}
                  </span>
                  <span className="font-semibold text-red-700">👍 {item.dukungan}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}