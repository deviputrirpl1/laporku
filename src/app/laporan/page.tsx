"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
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
  pelapor?: string;
  tanggal?: string;
}

const STORAGE_KEY = "laporku_custom_laporan_v1";

const INITIAL_LAPORAN: LaporanItem[] = [
  {
    id: "1",
    kode: "LP-010",
    judul: "Saluran air toilet siswa tersumbat",
    deskripsi:
      "Genangan air muncul di lantai dekat bilik kedua toilet siswa karena saluran pembuangan tersumbat sisa kotoran dan kertas. Kondisi lantai menjadi licin sehingga perlu segera dibersihkan dan diperbaiki.",
    kategori: "Air & Sanitasi",
    lokasi: "Toilet Siswa Lantai 1",
    status: "Selesai",
    dukungan: 7,
    pelapor: "Budi Santoso - XI RPL",
    tanggal: "28 Nov 2026",
  },
  {
    id: "2",
    kode: "LP-009",
    judul: "Proyektor lab komputer buram",
    deskripsi:
      "Gambar dari proyektor utama di lab komputer terlihat buram dan warna memudar saat digunakan untuk presentasi serta praktik mata pelajaran produktif.",
    kategori: "Proyektor & Audio",
    lokasi: "Lab Komputer 1",
    status: "Baru",
    dukungan: 5,
    pelapor: "Siti Aminah - XII TKJ",
    tanggal: "29 Nov 2026",
  },
  {
    id: "3",
    kode: "LP-008",
    judul: "Stop kontak dinding kelas 8B longgar",
    deskripsi:
      "Stop kontak di dekat papan tulis kelas 8B longgar sehingga steker charger laptop atau proyektor mudah terlepas dan menimbulkan percikan kecil.",
    kategori: "Pencahayaan & Listrik",
    lokasi: "Ruang Kelas 8B",
    status: "Selesai",
    dukungan: 4,
    pelapor: "Rizky Pratama - XI RPL",
    tanggal: "26 Nov 2026",
  },
  {
    id: "4",
    kode: "LP-007",
    judul: "AC ruang aula bunyi berisik",
    deskripsi:
      "Kompresor AC di sudut belakang ruang aula mengeluarkan suara bergetar cukup keras saat dinyalakan sehingga mengganggu jalannya kegiatan.",
    kategori: "AC & Pendingin",
    lokasi: "Ruang Aula",
    status: "Selesai",
    dukungan: 2,
    pelapor: "Dian Kusuma - XII MM",
    tanggal: "25 Nov 2026",
  },
  {
    id: "5",
    kode: "LP-006",
    judul: "Kursi lipat ruang guru goyang",
    deskripsi:
      "Salah satu kursi lipat di barisan tengah ruang guru bautnya kelihatan longgar dan tidak stabil ketika diduduki.",
    kategori: "Meja & Kursi",
    lokasi: "Ruang Guru",
    status: "Baru",
    dukungan: 1,
    pelapor: "Pak Hendro - Staf TU",
    tanggal: "30 Nov 2026",
  },
  {
    id: "6",
    kode: "LP-005",
    judul: "AC ruang kelas 7A tidak dingin",
    deskripsi:
      "Unit AC dinding di sisi depan ruang 7A menyala tetapi udara yang keluar tidak dingin sejak pagi, membuat ruangan terasa panas saat siang hari.",
    kategori: "AC & Pendingin",
    lokasi: "Ruang Kelas 7A",
    status: "Baru",
    dukungan: 3,
    pelapor: "Nadia Putri - X RPL",
    tanggal: "30 Nov 2026",
  },
  {
    id: "7",
    kode: "LP-004",
    judul: "Keran wastafel kantin menetes terus",
    deskripsi:
      "Keran air nomor dua di area wastafel kantin tidak bisa tertutup rapat sehingga air menetes terus-menerus dan menggenang di bawah bak cuci.",
    kategori: "Air & Sanitasi",
    lokasi: "Kantin Utara",
    status: "Sedang Diproses",
    dukungan: 4,
    pelapor: "Fajar Nugroho - XI TKJ",
    tanggal: "27 Nov 2026",
  },
  {
    id: "8",
    kode: "LP-003",
    judul: "Meja baca perpustakaan tergores dalam",
    deskripsi:
      "Permukaan meja baca kayu di sudut perpustakaan tergores cukup dalam dan permukaannya kasar sehingga perlu diamplas dan dirapikan.",
    kategori: "Meja & Kursi",
    lokasi: "Perpustakaan",
    status: "Sedang Diproses",
    dukungan: 0,
    pelapor: "Ayu Lestari - XII RPL",
    tanggal: "24 Nov 2026",
  },
  {
    id: "9",
    kode: "LP-002",
    judul: "Speaker ruang rapat tidak ada suara",
    deskripsi:
      "Speaker aktif yang terhubung ke meja presenter di ruang rapat tidak mengeluarkan suara meskipun indikator daya menyala.",
    kategori: "Proyektor & Audio",
    lokasi: "Ruang Rapat",
    status: "Baru",
    dukungan: 2,
    pelapor: "Bagas Saputra - XI MM",
    tanggal: "01 Des 2026",
  },
  {
    id: "10",
    kode: "LP-001",
    judul: "Lampu lorong lantai 2 mati dua titik",
    deskripsi:
      "Dua lampu TL di koridor menuju ruang perpustakaan lantai 2 padam sehingga lorong redup saat cuaca mendung atau sore hari.",
    kategori: "Pencahayaan & Listrik",
    lokasi: "Koridor Lantai 2",
    status: "Sedang Diproses",
    dukungan: 6,
    pelapor: "Wahyu Hidayat - XII TKJ",
    tanggal: "23 Nov 2026",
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

function readLocalLaporan(): LaporanItem[] {
  try {
    const raw = Reflect.get(globalThis, "localStorage");
    if (!raw || typeof raw !== "object") return [];
    const getItem = Reflect.get(raw, "getItem");
    if (typeof getItem !== "function") return [];
    const str = String(getItem.call(raw, STORAGE_KEY) ?? "[]");
    const parsed = JSON.parse(str);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((row, index) => ({
      id: String(row?.id ?? `local-${index + 1}`),
      kode: String(row?.kode ?? `LP-NEW-${index + 1}`).toUpperCase(),
      judul: String(row?.judul ?? "Laporan Fasilitas"),
      deskripsi: String(row?.deskripsi ?? ""),
      kategori: String(row?.kategori ?? "Umum"),
      lokasi: String(row?.lokasi ?? "Area Sekolah"),
      status: normalizeStatus(row?.status),
      dukungan: Number(row?.dukungan ?? row?.votes ?? row?.likes ?? 0),
      pelapor: row?.pelapor ? String(row.pelapor) : undefined,
      tanggal: row?.tanggal ? String(row.tanggal) : "01 Des 2026",
    }));
  } catch {
    return [];
  }
}

function gabungkanLaporan(
  localItems: LaporanItem[],
  supaItems: LaporanItem[]
): LaporanItem[] {
  const localKodes = new Set(localItems.map((x) => x.kode.toUpperCase()));
  const nonDuplicateSupa = supaItems.filter(
    (x) => !localKodes.has(x.kode.toUpperCase())
  );
  const existingKodes = new Set([
    ...localItems.map((x) => x.kode.toUpperCase()),
    ...nonDuplicateSupa.map((x) => x.kode.toUpperCase()),
  ]);
  const baseFiltered = INITIAL_LAPORAN.filter(
    (x) => !existingKodes.has(x.kode.toUpperCase())
  );
  return [...localItems, ...nonDuplicateSupa, ...baseFiltered];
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
  const [selectedLaporanId, setSelectedLaporanId] = useState<string | null>(
    null
  );

  const selectedLaporan = useMemo(
    () => laporanList.find((item) => item.id === selectedLaporanId) ?? null,
    [laporanList, selectedLaporanId]
  );

  useEffect(() => {
    let active = true;
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    async function loadLaporan() {
      const localItems = readLocalLaporan();
      if (!url || !key) {
        if (active && localItems.length > 0) {
          setLaporanList(gabungkanLaporan(localItems, []));
        }
        return;
      }

      const supabase = createClient(url, key);
      const { data, error } = await supabase
        .from("laporan")
        .select("*")
        .order("created_at", { ascending: false });

      if (!active) return;

      if (error || !data || data.length === 0) {
        if (localItems.length > 0) {
          setLaporanList(gabungkanLaporan(localItems, []));
        }
        return;
      }

      const mapped: LaporanItem[] = data.map((row, index) => ({
        id: String(row.id ?? index + 1),
        kode: String(
          row.kode ??
            row.code ??
            `LP-${String(data.length - index).padStart(3, "0")}`
        ).toUpperCase(),
        judul: String(row.judul ?? row.title ?? "Laporan Fasilitas"),
        deskripsi: String(row.deskripsi ?? row.description ?? ""),
        kategori: String(row.kategori ?? row.category ?? "Umum"),
        lokasi: String(row.lokasi ?? row.location ?? "Area Sekolah"),
        status: normalizeStatus(row.status),
        dukungan: Number(row.dukungan ?? row.votes ?? row.likes ?? 0),
        pelapor: row.pelapor
          ? String(row.pelapor)
          : row.reporter
            ? String(row.reporter)
            : undefined,
        tanggal: row.created_at
          ? new Date(String(row.created_at)).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : undefined,
      }));

      setLaporanList(gabungkanLaporan(readLocalLaporan(), mapped));
    }

    void loadLaporan();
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
        item.kategori.toLowerCase().includes(q) ||
        (item.pelapor ? item.pelapor.toLowerCase().includes(q) : false);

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

  function handleToggleDukungan(
    id: string,
    event?: MouseEvent<HTMLButtonElement>
  ) {
    event?.stopPropagation();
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

  function handleTogglePopuler() {
    setUrutkanDukungan((prev) => !prev);
  }

  function handleResetSemuaFilter() {
    setSearchQuery("");
    setSelectedKategori("Semua Kategori");
    setSelectedStatus("Semua Status");
    setUrutkanDukungan(false);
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

        {/* 2. Search, Filter Kategori, Filter Status & Tombol Filter */}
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
                onClick={handleTogglePopuler}
                title="Urutkan berdasarkan dukungan terbanyak"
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

        {/* 3. Tiga Kartu Statistik Rata Kanan-Kiri */}
        <section
          aria-label="Ringkasan Statistik Laporan"
          className="grid w-full max-w-none grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200/85 bg-white px-6 py-5 shadow-2xs">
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
              <p className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-[28px]">
                {stats.total}
              </p>
              <p className="text-xs font-semibold text-neutral-500 sm:text-sm">
                Total Laporan
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200/85 bg-white px-6 py-5 shadow-2xs">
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
              <p className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-[28px]">
                {stats.baru}
              </p>
              <p className="text-xs font-semibold text-neutral-500 sm:text-sm">
                Laporan Baru
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-neutral-200/85 bg-white px-6 py-5 shadow-2xs">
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
              <p className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-[28px]">
                {stats.selesai}
              </p>
              <p className="text-xs font-semibold text-neutral-500 sm:text-sm">
                Laporan Selesai
              </p>
            </div>
          </div>
        </section>

        {/* Pemisah Jelas Antara Statistik & Daftar Card Laporan */}
        <div className="flex w-full items-center justify-between gap-4 border-t border-neutral-200/90 pt-5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9e1b24]" />
            <h2 className="text-base font-bold text-neutral-800 sm:text-lg">
              Daftar Laporan Masuk
            </h2>
          </div>
          <span className="text-xs font-semibold text-neutral-500 sm:text-sm">
            Menampilkan {filteredLaporan.length} dari {laporanList.length} laporan
          </span>
        </div>

        {/* 4. Grid Kartu Laporan (Klik Card Membuka Pop-up Detail) */}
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
                onClick={handleResetSemuaFilter}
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
                  onClick={() => setSelectedLaporanId(item.id)}
                  className="flex min-h-[215px] cursor-pointer flex-col justify-between rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-neutral-400 sm:text-sm">
                        {item.kode}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-neutral-900 sm:text-xl">
                      {item.judul}
                    </h3>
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
                      onClick={(e) => handleToggleDukungan(item.id, e)}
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

        {/* Pop-up Detail Laporan */}
        {selectedLaporan && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-laporan-judul"
            tabIndex={-1}
            onKeyDown={(e) => {
              const key = Reflect.get(e, "key");
              if (key === "Escape") {
                setSelectedLaporanId(null);
              }
            }}
            onClick={() => setSelectedLaporanId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-lg bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-700 sm:text-sm">
                    {selectedLaporan.kode}
                  </span>
                  <StatusBadge status={selectedLaporan.status} />
                  {selectedLaporan.tanggal && (
                    <span className="text-xs font-medium text-neutral-400 sm:text-sm">
                      {selectedLaporan.tanggal}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedLaporanId(null)}
                  aria-label="Tutup pop-up detail"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
                >
                  &#10005;
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <h3
                  id="detail-laporan-judul"
                  className="text-xl font-extrabold leading-snug text-neutral-900 sm:text-2xl"
                >
                  {selectedLaporan.judul}
                </h3>

                <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {selectedLaporan.deskripsi}
                </p>

                <div className="grid grid-cols-1 gap-3 rounded-2xl bg-[#f8f9fb] p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      Kategori
                    </p>
                    <p className="mt-1 text-sm font-bold text-neutral-800 sm:text-base">
                      {selectedLaporan.kategori}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                      Lokasi Fasilitas
                    </p>
                    <p className="mt-1 text-sm font-bold text-neutral-800 sm:text-base">
                      {selectedLaporan.lokasi}
                    </p>
                  </div>

                  {selectedLaporan.pelapor && (
                    <div className="sm:col-span-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
                        Dilaporkan Oleh
                      </p>
                      <p className="mt-1 text-sm font-semibold text-neutral-700 sm:text-base">
                        {selectedLaporan.pelapor}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-5">
                <button
                  type="button"
                  onClick={() => handleToggleDukungan(selectedLaporan.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    didukungIds[selectedLaporan.id]
                      ? "bg-amber-100 text-amber-800"
                      : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                  }`}
                >
                  <span aria-hidden="true">&#128077;</span>
                  <span>
                    {didukungIds[selectedLaporan.id] ? "Didukung" : "Dukung"} (
                    {selectedLaporan.dukungan})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedLaporanId(null)}
                  className="rounded-xl bg-[#9e1b24] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#82151d]"
                >
                  Tutup
                </button>
              </div>
            </div>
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