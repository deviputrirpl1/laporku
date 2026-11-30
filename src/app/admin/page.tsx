import Link from "next/link";
import { redirect } from "next/navigation";
import { getSemuaLaporanAdmin } from "@/lib/queries";
import { isAdminAuthenticated } from "@/lib/session";
import { getNamaKategori } from "@/lib/types";

export const dynamic = "force-dynamic";

function badgeStatus(status: string) {
  if (status === "selesai") {
    return "bg-emerald-100 text-emerald-800 border-emerald-200";
  }
  if (status === "diproses") {
    return "bg-amber-100 text-amber-800 border-amber-200";
  }
  return "bg-red-100 text-red-800 border-red-200";
}

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/login");
  }

  const laporanList = await getSemuaLaporanAdmin();
  const jumlahBaru = laporanList.filter((item) => item.status === "baru").length;
  const jumlahDiproses = laporanList.filter((item) => item.status === "diproses").length;
  const jumlahSelesai = laporanList.filter((item) => item.status === "selesai").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
            Dashboard Petugas
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Panel Admin LaporKu
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola status penanganan dan tulis tanggapan resmi untuk setiap laporan fasilitas.
          </p>
        </div>

        <Link
          href="/laporan"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Lihat Tampilan Publik
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <p className="text-xs font-medium text-slate-500">Semua Laporan</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{laporanList.length}</p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50/60 p-4 shadow-2xs">
          <p className="text-xs font-medium text-red-700">Baru</p>
          <p className="mt-1 text-2xl font-extrabold text-red-800">{jumlahBaru}</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 shadow-2xs">
          <p className="text-xs font-medium text-amber-700">Diproses</p>
          <p className="mt-1 text-2xl font-extrabold text-amber-800">{jumlahDiproses}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-2xs">
          <p className="text-xs font-medium text-emerald-700">Selesai</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-800">{jumlahSelesai}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 font-bold">Kode</th>
                <th className="px-4 py-3 font-bold">Judul &amp; Lokasi</th>
                <th className="px-4 py-3 font-bold">Kategori</th>
                <th className="px-4 py-3 font-bold">Pelapor</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {laporanList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Belum ada data laporan di database.
                  </td>
                </tr>
              ) : (
                laporanList.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50/80">
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-slate-800 whitespace-nowrap">
                      {item.kode}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-slate-900">{item.judul}</p>
                      <p className="text-xs text-slate-500">{item.lokasi}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-700 whitespace-nowrap">
                      {getNamaKategori(item)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700 whitespace-nowrap">
                      {item.pelapor}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeStatus(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <Link
                        href={`/admin/${item.id}`}
                        className="rounded-lg bg-red-700 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-800"
                      >
                        Kelola
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}