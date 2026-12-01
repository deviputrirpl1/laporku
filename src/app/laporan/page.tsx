"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

type StatusLaporan = "Baru" | "Sedang Diproses" | "Selesai";

interface LaporanItem {
  id: string;
  kode: string;
  judul: string;
  deskripsi: string;
  kategori: string;
  lokasi: string;
  status: StatusLaporan;
  dukungan: number;
}

const INITIAL_LAPORAN: LaporanItem[] = [
  {
    id: "1",
    kode: "LP-010",
    judul: "Saluran air toilet siswa tersumbat",
    deskripsi:
      "Genangan air muncul di lantai dekat bilik kedua toilet siswa karena saluran pembuangan tersumbat.",
    kategori: "Air & Sanitasi",
    lokasi: "Toilet Siswa Lantai 1",
    status: "Selesai",
    dukungan: 7,
  },
  {
    id: "2",
    kode: "LP-009",
    judul: "Proyektor lab komputer buram",
    deskripsi:
      "Gambar dari proyektor utama di lab komputer terlihat buram dan warna memudar saat digunakan.",
    kategori: "Proyektor & Audio",
    lokasi: "Lab Komputer 1",
    status: "Baru",
    dukungan: 5,
  },
  {
    id: "3",
    kode: "LP-008",
    judul: "Stop kontak dinding kelas 8B longgar",
    deskripsi:
      "Stop kontak di dekat papan tulis kelas 8B longgar sehingga steker charger mudah terlepas.",
    kategori: "Pencahayaan & Listrik",
    lokasi: "Ruang Kelas 8B",
    status: "Selesai",
    dukungan: 4,
  },
  {
    id: "4",
    kode: "LP-007",
    judul: "AC ruang aula bunyi berisik",
    deskripsi:
      "Kompresor AC di sudut belakang ruang aula mengeluarkan suara bergetar cukup keras saat dinyalakan.",
    kategori: "AC & Pendingin",
    lokasi: "Ruang Aula",
    status: "Selesai",
    dukungan: 2,
  },
  {
    id: "5",
    kode: "LP-006",
    judul: "Kursi lipat ruang guru goyang",
    deskripsi:
      "Salah satu kursi lipat di barisan tengah ruang guru bautnya kelihatan longgar dan tidak stabil.",
    kategori: "Meja & Kursi",
    lokasi: "Ruang Guru",
    status: "Baru",
    dukungan: 1,
  },
  {
    id: "6",
    kode: "LP-005",
    judul: "AC ruang kelas 7A tidak dingin",
    deskripsi:
      "Unit AC dinding di sisi depan ruang 7A menyala tetapi udara yang keluar tidak dingin sejak pagi.",
    kategori: "AC & Pendingin",
    lokasi: "Ruang Kelas 7A",
    status: "Baru",
    dukungan: 3,
  },
  {
    id: "7",
    kode: "LP-004",
    judul: "Keran wastafel kantin menetes terus",
    deskripsi:
      "Keran air nomor dua di area wastafel kantin tidak bisa tertutup rapat sehingga air terbuang.",
    kategori: "Air & Sanitasi",
    lokasi: "Kantin Utara",
    status: "Sedang Diproses",
    dukungan: 4,
  },
  {
    id: "8",
    kode: "LP-003",
    judul: "Meja baca perpustakaan tergores dalam",
    deskripsi:
      "Permukaan meja baca kayu di sudut perpustakaan tergores cukup dalam dan perlu perapian.",
    kategori: "Meja & Kursi",
    lokasi: "Perpustakaan",
    status: "Sedang Diproses",
    dukungan: 0,
  },
  {
    id: "9",
    kode: "LP-002",
    judul: "Speaker ruang rapat tidak ada suara",
    deskripsi:
      "Speaker aktif yang terhubung ke meja presenter di ruang rapat tidak mengeluarkan suara.",
    kategori: "Proyektor & Audio",
    lokasi: "Ruang Rapat",
    status: "Baru",
    dukungan: 2,
  },
  {
    id: "10",
    kode: "LP-001",
    judul: "Lampu lorong lantai 2 mati dua titik",
    deskripsi:
      "Dua lampu TL di koridor menuju ruang perpustakaan lantai 2 padam sehingga lorong redup.",
    kategori: "Pencahayaan & Listrik",
    lokasi: "Koridor Lantai 2",
    status: "Sedang Diproses",
    dukungan: 6,
  },
];

function readFieldValue(target: unknown): string {
  if (!target || typeof target !== "object") return "";
  const rawValue = Reflect.get(target, "value");
  return typeof rawValue === "string" ? rawValue : String(rawValue ?? "");
}

function normalizeStatus(raw: unknown): StatusLaporan {
  const val = String(raw ?? "").toLowerCase();
  if (val.includes("selesai") || val.includes("done")) return "Selesai";
  if (val.includes("proses") || val.includes("progress")) return "Sedang Diproses";
  return "Baru";
}

function StatusBadge({ status }: { status: StatusLaporan }) {
  if (status === "Selesai") {
    return (
      <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 sm:text-sm">
        Selesai
      </span>
    );
  }
  if (status === "Sedang Diproses") {
    return (
      <span className="inline-flex shrink-0 items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 sm:text-sm">
        Sedang Diproses
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 sm:text-sm">
      Baru
    </span>
  );
}

export default function DaftarLaporanPage() {
  const [laporanList, setLaporanList] = useState<LaporanItem[]>(INITIAL_LAPORAN);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKategori, setSelectedKategori] = useState("Semua Kategori");
  const [selectedStatus, setSelectedStatus] = useState("Semua Status");
  const [urutkanDukungan, setUrutkanDukungan] = useState(false);
  const [didukungIds, setDidukungIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;

    const supabase = createClient(url, key);
    let active = true;

    async function loadFromSupabase() {
      const { data, error } = await supabase
        .from("laporan")
        .select("*")
        .order("created_at", { ascending: false });

      if (!active || error || !data || data.length === 0) return;

      const mapped: LaporanItem[] = data.map((row, index) => ({
        id: String(row.id ?? index + 1),
        kode: String(
          row.kode ??
            row.code ??
            `LP-${String(data.length - index).padStart(3, "0")}`
        ),
        judul: String(row.judul ?? row.title ?? "Laporan Fasilitas"),
        deskripsi: String(row.deskripsi ?? row.description ?? ""),
        kategori: String(row.kategori ?? row.category ?? "Umum"),
        lokasi: String(row.lokasi ?? row.location ?? "Area Sekolah"),
        status: normalizeStatus(row.status),
        dukungan: Number(row.dukungan ?? row.votes ?? row.likes ?? 0),
      }));

      setLaporanList(mapped);
    }

    loadFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const kategoriOptions = useMemo(() => {
    const set = new Set<string>(INITIAL_LAPORAN.map((item) => item.kategori));
    laporanList.forEach((item) => {
      if (item.kategori) set.add(item.kategori);
    });
    return ["Semua Kategori", ...Array.from(set)];
  }, [laporanList]);

  const stats = useMemo(() => {
    const total = laporanList.length;
    const baru = laporanList.filter((item) => item.status === "Baru").length;
    const selesai = laporanList.filter(
      (item) => item.status === "Selesai"
    ).length;
    return { total, baru, selesai };
  }, [laporanList]);

  const filteredLaporan = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = laporanList.filter((item) => {
      const matchKategori =
        selectedKategori === "Semua Kategori" ||
        item.kategori === selectedKategori;
      const matchStatus =
        selectedStatus === "Semua Status" || item.status === selectedStatus;
      const matchSearch =
        !q ||
        item.judul.toLowerCase().includes(q) ||
        item.deskripsi.toLowerCase().includes(q) ||
        item.kode.toLowerCase().includes(q) ||
        item.lokasi.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q);

      return matchKategori && matchStatus && matchSearch;
    });

    if (urutkanDukungan) {
      return [...list].sort((a, b) => b.dukungan - a.dukungan);
    }
    return list;
  }, [
    laporanList,
    searchQuery,
    selectedKategori,
    selectedStatus,
    urutkanDukungan,
  ]);

  function handleToggleDukungan(id: string) {
    const sudahDidukung = Boolean(didukungIds[id]);
    setDidukungIds((prev) => ({ ...prev, [id]: !sudahDidukung }));
    setLaporanList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              dukungan: Math.max(0, item.dukungan + (sudahDidukung ? -1 : 1)),
            }
          : item
      )
    );
  }

  function handleResetFilter() {
    setSearchQuery("");
    setSelectedKategori("Semua Kategori");
    setSelectedStatus("Semua Status");
    setUrutkanDukungan((prev) => !prev);
  }

  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-[#f8f9fb] text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-7 px-4 py-7 sm:px-8 lg:px-12 lg:py-9">
        {/* 1. Judul di Kiri */}
        <div className="w-full text-left">
          <div className="border-l-[5px] border-[#9e1b24] pl-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
              Daftar Laporan Fasilitas
            </h1>
            <p className="mt-1.5 text-sm text-neutral-600 sm:text-base lg:text-lg">
              Manajemen laporan fasilitas dengan mudah dan transparan.
            </p>
          </div>
        </div>

        {/* 2. Tiga Kartu Statistik di Tengah */}
        <div className="flex w-full justify-center">
          <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
            <div className="flex items-center justify-center gap-4 rounded-2xl border border-neutral-200/85 bg-white px-6 py-4.5 shadow-2xs">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path
                    d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-[26px]">
                  {stats.total}
                </p>
                <p className="text-xs font-semibold text-neutral-500 sm:text-sm">
                  Total Laporan
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 rounded-2xl border border-neutral-200/85 bg-white px-6 py-4.5 shadow-2xs">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    d="M12 7v5l3 2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-[26px]">
                  {stats.baru}
                </p>
                <p className="text-xs font-semibold text-neutral-500 sm:text-sm">
                  Laporan Baru
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 rounded-2xl border border-neutral-200/85 bg-white px-6 py-4.5 shadow-2xs">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    d="m8.5 12.5 2.5 2.5 4.5-5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-[26px]">
                  {stats.selesai}
                </p>
                <p className="text-xs font-semibold text-neutral-500 sm:text-sm">
                  Laporan Selesai
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Search, Filter Kategori, Filter Status & Tombol Filter di Bawah 3 Kartu */}
        <div className="w-full rounded-2xl border border-neutral-200/85 bg-white p-4 shadow-2xs sm:p-5">
          <div className="grid w-full grid-cols-1 gap-3.5 md:grid-cols-12 md:items-center lg:gap-4">
            <div className="relative md:col-span-6">
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-neutral-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(readFieldValue(e.currentTarget))}
                placeholder="Cari laporan..."
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50/60 py-3 pr-4 pl-11 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#9e1b24] focus:bg-white focus:outline-none sm:text-base"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedKategori}
                onChange={(e) =>
                  setSelectedKategori(readFieldValue(e.currentTarget))
                }
                aria-label="Filter Kategori"
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 focus:border-[#9e1b24] focus:outline-none sm:text-base"
              >
                {kategoriOptions.map((kat) => (
                  <option key={kat} value={kat}>
                    {kat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(readFieldValue(e.currentTarget))
                }
                aria-label="Filter Status"
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 focus:border-[#9e1b24] focus:outline-none sm:text-base"
              >
                <option value="Semua Status">Semua Status</option>
                <option value="Baru">Baru</option>
                <option value="Sedang Diproses">Sedang Diproses</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 md:col-span-2">
              <button
                type="button"
                onClick={handleResetFilter}
                title="Urutkan berdasarkan dukungan / reset filter"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition sm:text-base ${
                  urutkanDukungan
                    ? "bg-[#9e1b24] text-white hover:bg-[#82151d]"
                    : "bg-[#111827] text-white hover:bg-neutral-800"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{urutkanDukungan ? "Terpopuler" : "Filter"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grid Kartu Laporan Penuh Kanan-Kiri */}
        {filteredLaporan.length === 0 ? (
          <div className="w-full rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center">
            <p className="text-lg font-bold text-neutral-800">
              Tidak ada laporan yang cocok dengan filter
            </p>
            <p className="mt-1.5 text-sm text-neutral-500 sm:text-base">
              Coba ubah kata kunci pencarian atau pilih kategori/status lain.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedKategori("Semua Kategori");
                  setSelectedStatus("Semua Status");
                  setUrutkanDukungan(false);
                }}
                className="rounded-xl border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
              >
                Reset Filter
              </button>
              <Link
                href="/lapor"
                className="rounded-xl bg-[#9e1b24] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#82151d]"
              >
                + Buat Laporan
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredLaporan.map((item) => {
              const aktifDukungan = Boolean(didukungIds[item.id]);
              return (
                <article
                  key={item.id}
                  className="flex min-h-[215px] flex-col justify-between rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs transition hover:border-rose-200 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-neutral-400 sm:text-sm">
                        {item.kode}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>

                    <h2 className="mt-3 text-lg font-bold leading-snug text-neutral-900 sm:text-xl">
                      {item.judul}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                      {item.deskripsi}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-100 pt-4 text-xs sm:text-sm">
                    <div className="flex min-w-0 items-center gap-2 text-neutral-500">
                      <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                      <span className="truncate font-semibold text-neutral-700">
                        {item.kategori}
                      </span>
                      <span aria-hidden="true">&bull;</span>
                      <span className="truncate">{item.lokasi}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleDukungan(item.id)}
                      aria-label={`Dukung laporan ${item.judul}`}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                        aktifDukungan
                          ? "bg-amber-100 text-amber-800"
                          : "bg-amber-50/70 text-amber-700 hover:bg-amber-100/80"
                      }`}
                    >
                      <span aria-hidden="true">&#128077;</span>
                      <span>{item.dukungan}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Footer */}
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