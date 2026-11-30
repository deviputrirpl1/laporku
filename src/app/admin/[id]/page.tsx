"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Laporan, StatusLaporan } from "@/lib/types";
import { getNamaKategori } from "@/lib/types";

export default function KelolaLaporanAdminPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const [laporan, setLaporan] = useState<Laporan | null>(null);
  const [status, setStatus] = useState<StatusLaporan>("baru");
  const [tanggapan, setTanggapan] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadDetail() {
      try {
        const res = await fetch(`/api/laporan/${encodeURIComponent(id)}`);
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || "Gagal memuat detail laporan.");
        }
        if (active && json.data) {
          const item: Laporan = json.data;
          setLaporan(item);
          setStatus(item.status);
          setTanggapan(item.tanggapan ?? "");
        }
      } catch (err) {
        if (active) {
          setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) {
      loadDetail();
    }
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSaving(true);

    try {
      const res = await fetch(`/api/laporan/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          tanggapan,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan perubahan.");
      }

      if (json.data) {
        setLaporan(json.data);
      }
      setSuccessMsg("Status dan tanggapan berhasil disimpan.");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Memuat data laporan...
      </div>
    );
  }

  if (!laporan) {
    return (
      <div className="space-y-4 rounded-2xl border border-red-200 bg-white p-8 text-center">
        <p className="text-base font-bold text-red-700">
          {errorMsg || "Laporan tidak ditemukan."}
        </p>
        <Link
          href="/admin"
          className="inline-block rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white hover:bg-red-800"
        >
          Kembali ke Panel Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin"
          className="text-sm font-semibold text-slate-600 transition hover:text-red-700"
        >
          ← Kembali ke Panel Admin
        </Link>
        <span className="rounded-md bg-slate-200 px-3 py-1 font-mono text-xs font-bold text-slate-800">
          {laporan.kode}
        </span>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
            {getNamaKategori(laporan)}
          </span>
          <span className="text-xs text-slate-500">• Lokasi: {laporan.lokasi}</span>
          <span className="text-xs text-slate-500">• Pelapor: {laporan.pelapor}</span>
        </div>

        <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{laporan.judul}</h1>
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
          {laporan.deskripsi}
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {successMsg}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
      >
        <h2 className="text-lg font-bold text-slate-900">Perbarui Status &amp; Tanggapan</h2>

        <div>
          <label htmlFor="status" className="block text-sm font-semibold text-slate-800">
            Status Laporan
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusLaporan)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
          >
            <option value="baru">Baru</option>
            <option value="diproses">Diproses</option>
            <option value="selesai">Selesai</option>
          </select>
        </div>

        <div>
          <label htmlFor="tanggapan" className="block text-sm font-semibold text-slate-800">
            Tanggapan Admin
          </label>
          <textarea
            id="tanggapan"
            rows={4}
            value={tanggapan}
            onChange={(e) => setTanggapan(e.target.value)}
            placeholder="Tulis tindakan perbaikan, jadwal teknisi, atau catatan penyelesaian..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/admin"
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}