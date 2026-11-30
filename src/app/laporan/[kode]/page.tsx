import Link from "next/link";
import { notFound } from "next/navigation";
import { getLaporanByKode } from "@/lib/queries";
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

interface DetailLaporanPageProps {
  params: Promise<{ kode: string }>;
  searchParams: Promise<{ created?: string }>;
}

export default async function DetailLaporanPage({
  params,
  searchParams,
}: DetailLaporanPageProps) {
  const { kode } = await params;
  const { created } = await searchParams;

  const laporan = await getLaporanByKode(decodeURIComponent(kode));
  if (!laporan) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/laporan"
          className="text-sm font-semibold text-slate-600 transition hover:text-red-700"
        >
          ← Kembali ke Daftar Laporan
        </Link>
        <span className="rounded-md bg-slate-200/80 px-3 py-1 font-mono text-xs font-bold text-slate-800">
          Kode: {laporan.kode}
        </span>
      </div>

      {created === "1" && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <p className="font-bold">Laporan berhasil dikirim!</p>
          <p className="mt-0.5">
            Simpan kode <span className="font-mono font-bold">{laporan.kode}</span> untuk melacak
            status laporan ini kapan saja.
          </p>
        </div>
      )}

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
                {getNamaKategori(laporan)}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-bold capitalize ${badgeStatus(
                  laporan.status
                )}`}
              >
                {laporan.status}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              {laporan.judul}
            </h1>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50/70 px-4 py-2 text-center">
            <span className="block text-xs font-semibold text-red-700">Dukungan</span>
            <span className="text-xl font-extrabold text-red-800">👍 {laporan.dukungan}</span>
          </div>
        </div>

        <div className="grid gap-4 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
          <div>
            <span className="block text-xs font-medium text-slate-500">Lokasi</span>
            <span className="mt-0.5 block font-semibold text-slate-800">{laporan.lokasi}</span>
          </div>
          <div>
            <span className="block text-xs font-medium text-slate-500">Pelapor</span>
            <span className="mt-0.5 block font-semibold text-slate-800">{laporan.pelapor}</span>
          </div>
          <div>
            <span className="block text-xs font-medium text-slate-500">Tanggal Dibuat</span>
            <span className="mt-0.5 block font-semibold text-slate-800">
              {new Date(laporan.dibuat).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Deskripsi Kerusakan
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
            {laporan.deskripsi}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <h2 className="text-sm font-bold text-slate-900">Tanggapan Admin / Petugas</h2>
          {laporan.tanggapan ? (
            <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {laporan.tanggapan}
            </p>
          ) : (
            <p className="mt-1 text-sm italic text-slate-500">
              Belum ada tanggapan dari admin untuk laporan ini.
            </p>
          )}
        </div>
      </article>
    </div>
  );
}