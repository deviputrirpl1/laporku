"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

type StatusLaporan = "Baru" | "Sedang Diproses" | "Selesai";
type ModeTampilanAdmin = "kelola" | "daftar";

interface AdminLaporanItem {
  id: string;
  kode: string;
  judul: string;
  deskripsi: string;
  kategori: string;
  lokasi: string;
  pelapor: string;
  tanggal: string;
  status: StatusLaporan;
  catatan: string;
}

const STORAGE_KEY = "laporku_custom_laporan_v1";

const INITIAL_ADMIN_LAPORAN: AdminLaporanItem[] = [
  {
    id: "1",
    kode: "LP-010",
    judul: "Saluran air toilet siswa tersumbat",
    deskripsi:
      "Genangan air muncul di lantai dekat bilik kedua toilet siswa karena saluran pembuangan tersumbat.",
    kategori: "Air & Sanitasi",
    lokasi: "Toilet Siswa Lantai 1",
    pelapor: "Budi Santoso - XI RPL",
    tanggal: "28 Nov 2026",
    status: "Selesai",
    catatan: "Saluran pembuangan sudah dibersihkan dan aliran air kembali normal.",
  },
  {
    id: "2",
    kode: "LP-009",
    judul: "Proyektor lab komputer buram",
    deskripsi:
      "Gambar dari proyektor utama di lab komputer terlihat buram dan warna memudar saat digunakan.",
    kategori: "Proyektor & Audio",
    lokasi: "Lab Komputer 1",
    pelapor: "Siti Aminah - XII TKJ",
    tanggal: "29 Nov 2026",
    status: "Baru",
    catatan: "Laporan diterima dan menunggu pengecekan teknisi.",
  },
];

function readFieldValue(target: unknown): string {
  if (!target || typeof target !== "object") return "";
  const raw = Reflect.get(target, "value");
  return typeof raw === "string" ? raw : String(raw ?? "");
}

function normalizeStatus(raw: unknown): StatusLaporan {
  const val = String(raw ?? "").toLowerCase();
  if (val.includes("selesai") || val.includes("done")) return "Selesai";
  if (val.includes("proses") || val.includes("progress")) return "Sedang Diproses";
  return "Baru";
}

function badgeStatusClass(status: StatusLaporan): string {
  if (status === "Selesai") {
    return "border-emerald-200 bg-emerald-50 text-emerald-800";
  }
  if (status === "Sedang Diproses") {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }
  return "border-rose-200 bg-rose-50 text-[#9e1b24]";
}

function readLocalLaporan(): AdminLaporanItem[] {
  try {
    const raw = Reflect.get(globalThis, "localStorage");
    if (!raw || typeof raw !== "object") return [];
    const getItem = Reflect.get(raw, "getItem");
    if (typeof getItem !== "function") return [];
    const str = String(getItem.call(raw, STORAGE_KEY) ?? "[]");
    const parsed = JSON.parse(str);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((row, index) => ({
      id: String(row?.id ?? `local-${index}`),
      kode: String(row?.kode ?? `LP-NEW-${index + 1}`).toUpperCase(),
      judul: String(row?.judul ?? "Laporan Fasilitas"),
      deskripsi: String(row?.deskripsi ?? ""),
      kategori: String(row?.kategori ?? "Umum"),
      lokasi: String(row?.lokasi ?? "Area Sekolah"),
      pelapor: String(row?.pelapor ?? "Anonim"),
      tanggal: String(row?.tanggal ?? "01 Des 2026"),
      status: normalizeStatus(row?.status),
      catatan: String(row?.catatan ?? ""),
    }));
  } catch {
    return [];
  }
}

function writeLocalLaporan(items: AdminLaporanItem[]) {
  try {
    const raw = Reflect.get(globalThis, "localStorage");
    if (!raw || typeof raw !== "object") return;
    const setItem = Reflect.get(raw, "setItem");
    if (typeof setItem !== "function") return;
    setItem.call(raw, STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Abaikan jika storage tidak tersedia
  }
}

function gabungkanLaporan(
  localData: AdminLaporanItem[],
  supaData: AdminLaporanItem[]
): AdminLaporanItem[] {
  const localKodes = new Set(localData.map((x) => x.kode));
  const supaFiltered = supaData.filter((x) => !localKodes.has(x.kode));
  const baseFiltered = INITIAL_ADMIN_LAPORAN.filter(
    (x) => !localKodes.has(x.kode) && !supaFiltered.some((s) => s.kode === x.kode)
  );
  return [...localData, ...supaFiltered, ...baseFiltered];
}

export default function AdminPanelPage() {
  const [items, setItems] = useState<AdminLaporanItem[]>(INITIAL_ADMIN_LAPORAN);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [modeTampilan, setModeTampilan] = useState<ModeTampilanAdmin>("kelola");
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    let active = true;
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    async function sinkronkanData() {
      const localData = readLocalLaporan();
      if (!url || !key) {
        if (active && localData.length > 0) {
          setItems(gabungkanLaporan(localData, []));
        }
        return;
      }

      const supabase = createClient(url, key);
      const { data, error } = await supabase.from("laporan").select("*");
      if (!active) return;

      if (error || !data || data.length === 0) {
        if (localData.length > 0) {
          setItems(gabungkanLaporan(localData, []));
        }
        return;
      }

      const mapped: AdminLaporanItem[] = data.map((row, idx) => ({
        id: String(row.id ?? idx + 1),
        kode: String(row.kode ?? `LP-${idx + 1}`).toUpperCase(),
        judul: String(row.judul ?? "Laporan Fasilitas"),
        deskripsi: String(row.deskripsi ?? ""),
        kategori: String(row.kategori ?? "Umum"),
        lokasi: String(row.lokasi ?? "Area Sekolah"),
        pelapor: String(row.pelapor ?? "Anonim"),
        tanggal: row.created_at
          ? new Date(String(row.created_at)).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "01 Des 2026",
        status: normalizeStatus(row.status),
        catatan: String(row.catatan ?? ""),
      }));

      setItems(gabungkanLaporan(readLocalLaporan(), mapped));
    }

    void sinkronkanData();
    return () => {
      active = false;
    };
  }, []);

  const visibleItems = useMemo(() => {
    if (filterStatus === "Semua") return items;
    return items.filter((item) => item.status === filterStatus);
  }, [items, filterStatus]);

  const ringkasan = useMemo(() => {
    const total = items.length;
    const baru = items.filter((i) => i.status === "Baru").length;
    const diproses = items.filter((i) => i.status === "Sedang Diproses").length;
    const selesai = items.filter((i) => i.status === "Selesai").length;
    return { total, baru, diproses, selesai };
  }, [items]);

  async function handleUpdateItem(
    kode: string,
    nextStatus: StatusLaporan,
    nextCatatan: string
  ) {
    setSavedNotice("");
    const updatedList = items.map((item) =>
      item.kode === kode
        ? { ...item, status: nextStatus, catatan: nextCatatan }
        : item
    );
    setItems(updatedList);

    const localOnly = updatedList.filter(
      (item) => !INITIAL_ADMIN_LAPORAN.some((base) => base.kode === item.kode)
    );
    writeLocalLaporan(localOnly);

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) {
      const supabase = createClient(url, key);
      await supabase
        .from("laporan")
        .update({ status: nextStatus, catatan: nextCatatan })
        .eq("kode", kode);
    }

    setSavedNotice(`Perubahan untuk kode ${kode} berhasil disimpan.`);
  }

  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-[#f8f9fb] text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-7 px-4 py-7 sm:px-8 lg:px-12 lg:py-9">
        {/* Header Admin */}
        <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="border-l-[5px] border-[#9e1b24] pl-5 text-left">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
              Panel Admin LaporKu
            </h1>
            <p className="mt-1.5 text-sm text-neutral-600 sm:text-base lg:text-lg">
              Kelola status penanganan dan catatan tindak lanjut laporan
              fasilitas.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5 xl:flex xl:w-auto xl:flex-wrap xl:items-center xl:gap-3">
            <select
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(readFieldValue(e.currentTarget))
              }
              className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-bold text-neutral-800 xl:w-auto"
            >
              <option value="Semua">Semua Status</option>
              <option value="Baru">Baru</option>
              <option value="Sedang Diproses">Sedang Diproses</option>
              <option value="Selesai">Selesai</option>
            </select>

            <button
              type="button"
              onClick={() =>
                setModeTampilan((prev) =>
                  prev === "kelola" ? "daftar" : "kelola"
                )
              }
              className={`w-full rounded-xl border px-4 py-3 text-sm font-bold whitespace-nowrap transition xl:w-auto xl:px-5 ${
                modeTampilan === "daftar"
                  ? "border-[#9e1b24] bg-[#9e1b24] text-white"
                  : "border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-50"
              }`}
            >
              {modeTampilan === "daftar"
                ? "Kembali Kelola"
                : "Daftar Khusus Admin"}
            </button>
          </div>
        </div>

        {/* Ringkasan Cepat Khusus Admin */}
        <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-neutral-200/85 bg-white p-5 shadow-2xs">
            <p className="text-xs font-bold uppercase tracking-wide text-neutral-500">
              Total Laporan
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              {ringkasan.total}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200/85 bg-white p-5 shadow-2xs">
            <p className="text-xs font-bold uppercase tracking-wide text-[#9e1b24]">
              Status Baru
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              {ringkasan.baru}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200/85 bg-white p-5 shadow-2xs">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
              Sedang Diproses
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              {ringkasan.diproses}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200/85 bg-white p-5 shadow-2xs">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
              Selesai
            </p>
            <p className="mt-1.5 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              {ringkasan.selesai}
            </p>
          </div>
        </div>

        {savedNotice && (
          <div className="w-full rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-bold text-emerald-800">
            {savedNotice}
          </div>
        )}

        {modeTampilan === "daftar" ? (
          /* Daftar Rekap Khusus Admin (Tetap di /admin) */
          <div className="w-full overflow-x-auto rounded-2xl border border-neutral-200/85 bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-extrabold text-neutral-900">
                  Daftar Rekap Laporan Khusus Admin
                </h2>
                <p className="text-xs text-neutral-500 sm:text-sm">
                  Pantauan internal petugas beserta catatan tindak lanjut.
                </p>
              </div>
              <span className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-[#9e1b24]">
                {visibleItems.length} Laporan Ditampilkan
              </span>
            </div>

            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/80 text-xs font-bold uppercase tracking-wide text-neutral-500">
                  <th className="px-5 py-3.5">Kode</th>
                  <th className="px-5 py-3.5">Laporan & Lokasi</th>
                  <th className="px-5 py-3.5">Pelapor</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Catatan Admin</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {visibleItems.map((item) => (
                  <tr key={item.id} className="hover:bg-neutral-50/60">
                    <td className="px-5 py-4 font-extrabold text-neutral-900 whitespace-nowrap">
                      {item.kode}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-neutral-900">{item.judul}</p>
                      <p className="text-xs text-neutral-500">
                        {item.kategori} &bull; {item.lokasi} &bull; {item.tanggal}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-neutral-700 whitespace-nowrap">
                      {item.pelapor}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${badgeStatusClass(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-neutral-600">
                      {item.catatan || (
                        <span className="italic text-neutral-400">
                          Belum ada catatan
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setModeTampilan("kelola")}
                        className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold text-neutral-800 hover:bg-neutral-50"
                      >
                        Ubah Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Mode Kelola & Edit Per Laporan */
          <div className="flex w-full flex-col space-y-5">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="w-full rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-lg bg-neutral-100 px-3 py-1 text-xs font-extrabold text-neutral-800 sm:text-sm">
                      {item.kode}
                    </span>
                    <span className="text-xs font-semibold text-neutral-500 sm:text-sm">
                      {item.kategori} &bull; {item.lokasi} &bull; {item.pelapor}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-neutral-400 sm:text-sm">
                    {item.tanggal}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-extrabold text-neutral-900">
                  {item.judul}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {item.deskripsi}
                </p>

                <div className="mt-5 grid w-full grid-cols-1 gap-4 border-t border-neutral-100 pt-5 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-3">
                    <label className="block text-xs font-bold uppercase tracking-wide text-neutral-500">
                      Status Penanganan
                    </label>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleUpdateItem(
                          item.kode,
                          normalizeStatus(readFieldValue(e.currentTarget)),
                          item.catatan
                        )
                      }
                      className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm font-bold text-neutral-800"
                    >
                      <option value="Baru">Baru</option>
                      <option value="Sedang Diproses">Sedang Diproses</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </div>

                  <div className="md:col-span-9">
                    <label className="block text-xs font-bold uppercase tracking-wide text-neutral-500">
                      Catatan Penanganan
                    </label>
                    <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                      <input
                        type="text"
                        value={item.catatan}
                        onChange={(e) => {
                          const val = readFieldValue(e.currentTarget);
                          setItems((prev) =>
                            prev.map((row) =>
                              row.kode === item.kode
                                ? { ...row, catatan: val }
                                : row
                            )
                          );
                        }}
                        placeholder="Tulis catatan tindak lanjut..."
                        className="w-full flex-1 rounded-xl border border-neutral-200 bg-neutral-50/60 px-4 py-2.5 text-sm text-neutral-900"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateItem(item.kode, item.status, item.catatan)
                        }
                        className="shrink-0 rounded-xl bg-[#9e1b24] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#82151d]"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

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