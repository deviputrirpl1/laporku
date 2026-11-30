"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LacakPage() {
  const router = useRouter();
  const [kode, setKode] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = kode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg("Masukkan kode laporan terlebih dahulu.");
      return;
    }
    setErrorMsg(null);
    router.push(`/laporan/${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 py-4">
      <div className="text-center">
        <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
          Cek Status Real-Time
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Lacak Laporan Fasilitas
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Masukkan kode laporan yang kamu terima saat mengirim pengaduan untuk melihat status dan
          tanggapan admin.
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
      >
        <div>
          <label htmlFor="kode" className="block text-sm font-semibold text-slate-800">
            Kode Laporan
          </label>
          <input
            id="kode"
            type="text"
            value={kode}
            onChange={(e) => setKode(e.target.value.toUpperCase())}
            placeholder="Contoh: LPR-A1B2C3"
            required
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-base font-bold uppercase tracking-wider text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-red-800"
        >
          Cari Laporan
        </button>
      </form>

      <div className="text-center text-sm text-slate-500">
        Lupa kodenya?{" "}
        <Link href="/laporan" className="font-semibold text-red-700 hover:underline">
          Lihat daftar semua laporan
        </Link>
      </div>
    </div>
  );
}