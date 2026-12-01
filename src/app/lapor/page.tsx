"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const KATEGORI_FASILITAS = [
  "AC & Pendingin",
  "Air & Sanitasi",
  "Meja & Kursi",
  "Pencahayaan & Listrik",
  "Proyektor & Audio",
  "Lainnya",
];

const STORAGE_KEY = "laporku_custom_laporan_v1";

function readFieldValue(target: unknown): string {
  if (!target || typeof target !== "object") return "";
  const raw = Reflect.get(target, "value");
  return typeof raw === "string" ? raw : String(raw ?? "");
}

function saveLocalLaporan(item: {
  id: string;
  kode: string;
  judul: string;
  deskripsi: string;
  kategori: string;
  lokasi: string;
  status: "Baru";
  dukungan: number;
  pelapor: string;
  tanggal: string;
}) {
  try {
    const raw = Reflect.get(globalThis, "localStorage");
    if (!raw || typeof raw !== "object") return;
    const getItem = Reflect.get(raw, "getItem");
    const setItem = Reflect.get(raw, "setItem");
    if (typeof getItem !== "function" || typeof setItem !== "function") return;

    const existingStr = String(getItem.call(raw, STORAGE_KEY) ?? "[]");
    const parsed = JSON.parse(existingStr);
    const list = Array.isArray(parsed) ? parsed : [];
    setItem.call(raw, STORAGE_KEY, JSON.stringify([item, ...list]));
  } catch {
    // Abaikan jika storage tidak tersedia
  }
}

export default function BuatLaporanPage() {
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("AC & Pendingin");
  const [lokasi, setLokasi] = useState("");
  const [pelapor, setPelapor] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedKode, setSubmittedKode] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setSubmittedKode("");

    const cleanJudul = judul.trim();
    const cleanLokasi = lokasi.trim();
    const cleanPelapor = pelapor.trim();
    const cleanDeskripsi = deskripsi.trim();

    if (!cleanJudul || !cleanLokasi || !cleanDeskripsi) {
      setErrorMsg(
        "Judul laporan, lokasi fasilitas, dan deskripsi kerusakan wajib diisi."
      );
      return;
    }

    setSubmitting(true);
    const randomNum = Math.floor(100 + Math.random() * 899);
    const generatedKode = `LP-${randomNum}`;
    const tanggalLabel = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (url && key) {
        const supabase = createClient(url, key);
        const { error } = await supabase.from("laporan").insert([
          {
            kode: generatedKode,
            judul: cleanJudul,
            kategori,
            lokasi: cleanLokasi,
            pelapor: cleanPelapor || "Anonim",
            deskripsi: cleanDeskripsi,
            status: "Baru",
            dukungan: 0,
          },
        ]);

        if (error) {
          setErrorMsg(`Gagal menyimpan ke Supabase: ${error.message}`);
          setSubmitting(false);
          return;
        }
      }

      saveLocalLaporan({
        id: `local-${Date.now()}`,
        kode: generatedKode,
        judul: cleanJudul,
        deskripsi: cleanDeskripsi,
        kategori,
        lokasi: cleanLokasi,
        status: "Baru",
        dukungan: 0,
        pelapor: cleanPelapor || "Anonim",
        tanggal: tanggalLabel,
      });

      setSubmittedKode(generatedKode);
      setJudul("");
      setLokasi("");
      setPelapor("");
      setDeskripsi("");
    } catch {
      setErrorMsg("Terjadi kesalahan saat mengirim laporan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-[#f8f9fb] text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-7 px-4 py-7 sm:px-8 lg:px-12 lg:py-9">
        <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="border-l-[5px] border-[#9e1b24] pl-5 text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
              Buat Laporan Fasilitas
            </h1>
            <p className="mt-1.5 text-sm text-neutral-600 sm:text-base lg:text-lg">
              Laporkan kerusakan sarana atau prasarana sekolah agar segera
              ditindaklanjuti.
            </p>
          </div>

          <Link
            href="/laporan"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-neutral-800 shadow-2xs transition hover:bg-neutral-50 sm:text-base"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Daftar Laporan</span>
          </Link>
        </div>

        {submittedKode && (
          <div className="w-full rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900 shadow-2xs sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-extrabold sm:text-lg">
                  Laporan berhasil dikirim! Kode: {submittedKode}
                </p>
                <p className="mt-1 text-sm text-emerald-800">
                  Laporan sudah tersimpan dan siap dilihat di Daftar Laporan atau
                  dilacak lewat kode.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/lacak"
                  className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
                >
                  Lacak Kode
                </Link>
                <Link
                  href="/laporan"
                  className="rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 hover:bg-emerald-100/60"
                >
                  Lihat Daftar
                </Link>
              </div>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="w-full rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-none space-y-6 rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs sm:p-8 lg:p-10"
        >
          <div className="w-full">
            <label
              htmlFor="judul-laporan"
              className="block text-sm font-bold text-neutral-800 sm:text-base"
            >
              Judul Laporan
            </label>
            <input
              id="judul-laporan"
              type="text"
              value={judul}
              onChange={(e) => setJudul(readFieldValue(e.currentTarget))}
              placeholder="Contoh: Proyektor lab komputer 1 buram"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#9e1b24] focus:bg-white focus:outline-none sm:text-base"
            />
          </div>

          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            <div>
              <label
                htmlFor="kategori-fasilitas"
                className="block text-sm font-bold text-neutral-800 sm:text-base"
              >
                Kategori Fasilitas
              </label>
              <select
                id="kategori-fasilitas"
                value={kategori}
                onChange={(e) => setKategori(readFieldValue(e.currentTarget))}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800 focus:border-[#9e1b24] focus:outline-none sm:text-base"
              >
                {KATEGORI_FASILITAS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="lokasi-fasilitas"
                className="block text-sm font-bold text-neutral-800 sm:text-base"
              >
                Lokasi Fasilitas
              </label>
              <input
                id="lokasi-fasilitas"
                type="text"
                value={lokasi}
                onChange={(e) => setLokasi(readFieldValue(e.currentTarget))}
                placeholder="Contoh: Lab Komputer 1"
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#9e1b24] focus:bg-white focus:outline-none sm:text-base"
              />
            </div>
          </div>

          <div className="w-full">
            <label
              htmlFor="nama-pelapor"
              className="block text-sm font-bold text-neutral-800 sm:text-base"
            >
              Nama Pelapor
            </label>
            <input
              id="nama-pelapor"
              type="text"
              value={pelapor}
              onChange={(e) => setPelapor(readFieldValue(e.currentTarget))}
              placeholder="Contoh: Budi Santoso / XII RPL 1"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#9e1b24] focus:bg-white focus:outline-none sm:text-base"
            />
          </div>

          <div className="w-full">
            <label
              htmlFor="deskripsi-kerusakan"
              className="block text-sm font-bold text-neutral-800 sm:text-base"
            >
              Deskripsi Kerusakan
            </label>
            <textarea
              id="deskripsi-kerusakan"
              rows={5}
              value={deskripsi}
              onChange={(e) => setDeskripsi(readFieldValue(e.currentTarget))}
              placeholder="Jelaskan kondisi fasilitas secara detail..."
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#9e1b24] focus:bg-white focus:outline-none sm:text-base"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-5">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-xl bg-[#9e1b24] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#82151d] disabled:opacity-60 sm:text-base"
            >
              {submitting ? "Mengirim..." : "Kirim Laporan"}
            </button>

            <span className="text-xs text-neutral-500 sm:text-sm">
              Pastikan lokasi dan detail kerusakan ditulis dengan jelas.
            </span>
          </div>
        </form>

        <footer className="mt-auto w-full max-w-none border-t border-neutral-200 pt-7 pb-4 text-center">
          <div className="flex w-full flex-col items-center gap-2.5 text-sm">
            <nav className="flex flex-wrap items-center justify-center gap-5 font-medium text-red-700">
              <Link href="/" className="hover:underline">
                Beranda
              </Link>
              <Link href="/laporan" className="hover:underline">
                Daftar Laporan
              </Link>
              <Link href="/lacak" className="hover:underline">
                Lacak Kode
              </Link>
              <Link href="/login" className="hover:underline">
                Login Admin
              </Link>
            </nav>

            <p className="text-xs text-neutral-500">
              &copy; 2026 LaporKu - Sekolah Anda. All Rights Reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}