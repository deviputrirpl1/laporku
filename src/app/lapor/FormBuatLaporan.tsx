"use client";

import { useState } from "react";
import Link from "next/link";
import { createPublicSupabaseClient } from "@/lib/supabase";
import type { Kategori } from "@/lib/types";

interface FormBuatLaporanProps {
  kategoriList: Kategori[];
}

interface HasilSimpan {
  id: number;
  kode: string | null;
  judul: string;
}

interface FormState {
  judul: string;
  kategoriId: string;
  lokasi: string;
  pelapor: string;
  deskripsi: string;
}

export default function FormBuatLaporan({ kategoriList }: FormBuatLaporanProps) {
  const [form, setForm] = useState<FormState>({
    judul: "",
    kategoriId: kategoriList[0] ? String(kategoriList[0].id) : "",
    lokasi: "",
    pelapor: "",
    deskripsi: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasil, setHasil] = useState<HasilSimpan | null>(null);

  function handleFieldChange(
    e: React.SyntheticEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const target = e.currentTarget as unknown as { name?: string; value?: string };
    const fieldName = target.name;
    const fieldValue = target.value ?? "";

    if (!fieldName) return;

    setForm((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setHasil(null);

    if (
      !form.judul.trim() ||
      !form.lokasi.trim() ||
      !form.pelapor.trim() ||
      !form.deskripsi.trim()
    ) {
      setErrorMsg("Semua field wajib diisi.");
      return;
    }

    const parsedKategoriId = Number(form.kategoriId);
    if (!parsedKategoriId) {
      setErrorMsg("Pilih kategori fasilitas terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createPublicSupabaseClient();
      const { data, error } = await supabase
        .from("laporan")
        .insert({
          kategori_id: parsedKategoriId,
          judul: form.judul.trim(),
          deskripsi: form.deskripsi.trim(),
          lokasi: form.lokasi.trim(),
          pelapor: form.pelapor.trim(),
        })
        .select("id, kode, judul")
        .single();

      if (error) {
        throw new Error(error.message);
      }

      setHasil(data);
      setForm((prev) => ({
        ...prev,
        judul: "",
        lokasi: "",
        pelapor: "",
        deskripsi: "",
      }));
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Gagal mengirim laporan ke server."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      {hasil && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <p className="font-bold">Laporan berhasil dikirim!</p>
          <p className="mt-1">
            Judul: <span className="font-semibold">{hasil.judul}</span>
          </p>
          <p className="mt-0.5">
            Kode Pelacakan:{" "}
            <span className="rounded bg-white px-2 py-0.5 font-mono font-bold text-emerald-900">
              {hasil.kode || "Menunggu kode"}
            </span>
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {hasil.kode && (
              <Link
                href={`/laporan/${hasil.kode}`}
                className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
              >
                Lihat Detail Laporan
              </Link>
            )}
            <Link
              href="/laporan"
              className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Ke Daftar Laporan
            </Link>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-neutral-800">
            Judul Laporan
          </label>
          <input
            type="text"
            name="judul"
            value={form.judul}
            onChange={handleFieldChange}
            placeholder="Contoh: Proyektor lab komputer 1 buram"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-neutral-800">
              Kategori Fasilitas
            </label>
            <select
              name="kategoriId"
              value={form.kategoriId}
              onChange={handleFieldChange}
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 focus:border-red-500 focus:outline-none"
              required
            >
              {kategoriList.map((kat) => (
                <option key={kat.id} value={String(kat.id)}>
                  {kat.nama}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-800">
              Lokasi Fasilitas
            </label>
            <input
              type="text"
              name="lokasi"
              value={form.lokasi}
              onChange={handleFieldChange}
              placeholder="Contoh: Lab Komputer 1"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-neutral-800">
            Nama Pelapor
          </label>
          <input
            type="text"
            name="pelapor"
            value={form.pelapor}
            onChange={handleFieldChange}
            placeholder="Contoh: Budi Santoso / XII RPL 1"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-neutral-800">
            Deskripsi Kerusakan
          </label>
          <textarea
            rows={4}
            name="deskripsi"
            value={form.deskripsi}
            onChange={handleFieldChange}
            placeholder="Jelaskan kondisi fasilitas secara detail..."
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none"
            required
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Mengirim Laporan..." : "Kirim Laporan"}
          </button>
        </div>
      </form>
    </div>
  );
}