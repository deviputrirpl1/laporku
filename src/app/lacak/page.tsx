"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

type StatusLaporan = "Baru" | "Sedang Diproses" | "Selesai";

interface DataLacak {
  kode: string;
  judul: string;
  deskripsi: string;
  kategori: string;
  lokasi: string;
  status: StatusLaporan;
  catatan: string;
}

const STORAGE_KEY = "laporku_custom_laporan_v1";

const DATA_LACAK: DataLacak[] = [
  {
    kode: "LP-010",
    judul: "Saluran air toilet siswa tersumbat",
    deskripsi:
      "Genangan air muncul di lantai dekat bilik kedua toilet siswa karena saluran pembuangan tersumbat.",
    kategori: "Air & Sanitasi",
    lokasi: "Toilet Siswa Lantai 1",
    status: "Selesai",
    catatan: "Saluran pembuangan sudah dibersihkan dan aliran air kembali normal.",
  },
  {
    kode: "LP-009",
    judul: "Proyektor lab komputer buram",
    deskripsi:
      "Gambar dari proyektor utama di lab komputer terlihat buram dan warna memudar saat digunakan.",
    kategori: "Proyektor & Audio",
    lokasi: "Lab Komputer 1",
    status: "Baru",
    catatan: "Laporan diterima dan menunggu pengecekan teknisi.",
  },
  {
    kode: "LP-008",
    judul: "Stop kontak dinding kelas 8B longgar",
    deskripsi:
      "Stop kontak di dekat papan tulis kelas 8B longgar sehingga steker charger mudah terlepas.",
    kategori: "Pencahayaan & Listrik",
    lokasi: "Ruang Kelas 8B",
    status: "Selesai",
    catatan: "Stop kontak sudah dikencangkan dan diuji aman.",
  },
  {
    kode: "LP-007",
    judul: "AC ruang aula bunyi berisik",
    deskripsi:
      "Kompresor AC di sudut belakang ruang aula mengeluarkan suara bergetar cukup keras saat dinyalakan.",
    kategori: "AC & Pendingin",
    lokasi: "Ruang Aula",
    status: "Selesai",
    catatan: "Baut dudukan dan filter AC sudah dibersihkan serta diperiksa.",
  },
  {
    kode: "LP-006",
    judul: "Kursi lipat ruang guru goyang",
    deskripsi:
      "Salah satu kursi lipat di barisan tengah ruang guru bautnya kelihatan longgar dan tidak stabil.",
    kategori: "Meja & Kursi",
    lokasi: "Ruang Guru",
    status: "Baru",
    catatan: "Menunggu jadwal perbaikan engsel dan baut kursi.",
  },
  {
    kode: "LP-005",
    judul: "AC ruang kelas 7A tidak dingin",
    deskripsi:
      "Unit AC dinding di sisi depan ruang 7A menyala tetapi udara yang keluar tidak dingin sejak pagi.",
    kategori: "AC & Pendingin",
    lokasi: "Ruang Kelas 7A",
    status: "Baru",
    catatan: "Laporan masuk antrean pemeriksaan unit pendingin.",
  },
  {
    kode: "LP-004",
    judul: "Keran wastafel kantin menetes terus",
    deskripsi:
      "Keran air nomor dua di area wastafel kantin tidak bisa tertutup rapat sehingga air terbuang.",
    kategori: "Air & Sanitasi",
    lokasi: "Kantin Utara",
    status: "Sedang Diproses",
    catatan: "Sedang dilakukan penggantian seal/karet katup keran.",
  },
  {
    kode: "LP-003",
    judul: "Meja baca perpustakaan tergores dalam",
    deskripsi:
      "Permukaan meja baca kayu di sudut perpustakaan tergores cukup dalam dan perlu perapian.",
    kategori: "Meja & Kursi",
    lokasi: "Perpustakaan",
    status: "Sedang Diproses",
    catatan: "Sedang dijadwalkan perapian permukaan meja baca.",
  },
  {
    kode: "LP-002",
    judul: "Speaker ruang rapat tidak ada suara",
    deskripsi:
      "Speaker aktif yang terhubung ke meja presenter di ruang rapat tidak mengeluarkan suara.",
    kategori: "Proyektor & Audio",
    lokasi: "Ruang Rapat",
    status: "Baru",
    catatan: "Menunggu pengecekan kabel audio dan amplifier.",
  },
  {
    kode: "LP-001",
    judul: "Lampu lorong lantai 2 mati dua titik",
    deskripsi:
      "Dua lampu TL di koridor menuju ruang perpustakaan lantai 2 padam sehingga lorong redup.",
    kategori: "Pencahayaan & Listrik",
    lokasi: "Koridor Lantai 2",
    status: "Sedang Diproses",
    catatan: "Sedang disiapkan lampu pengganti dan pengecekan ballast.",
  },
];

const KODE_CONTOH = ["LP-010", "LP-009", "LP-008", "LP-004", "LP-001"];

function readInputValue(target: unknown): string {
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

function defaultCatatanByStatus(status: StatusLaporan): string {
  if (status === "Selesai") {
    return "Laporan telah selesai ditangani oleh petugas.";
  }
  if (status === "Sedang Diproses") {
    return "Laporan sedang dalam proses penanganan petugas fasilitas.";
  }
  return "Laporan telah diterima dan menunggu tindak lanjut.";
}

function readLocalLacak(): DataLacak[] {
  try {
    const raw = Reflect.get(globalThis, "localStorage");
    if (!raw || typeof raw !== "object") return [];
    const getItem = Reflect.get(raw, "getItem");
    if (typeof getItem !== "function") return [];
    const str = String(getItem.call(raw, STORAGE_KEY) ?? "[]");
    const parsed = JSON.parse(str);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((row, index) => {
      const status = normalizeStatus(row?.status);
      return {
        kode: String(row?.kode ?? `LP-NEW-${index + 1}`).toUpperCase(),
        judul: String(row?.judul ?? "Laporan Fasilitas"),
        deskripsi: String(row?.deskripsi ?? ""),
        kategori: String(row?.kategori ?? "Umum"),
        lokasi: String(row?.lokasi ?? "Area Sekolah"),
        status,
        catatan: String(row?.catatan ?? defaultCatatanByStatus(status)),
      };
    });
  } catch {
    return [];
  }
}

function gabungkanDataLacak(
  localItems: DataLacak[],
  supaItems: DataLacak[]
): DataLacak[] {
  const localKodes = new Set(localItems.map((x) => x.kode.toUpperCase()));
  const nonDuplicateSupa = supaItems.filter(
    (x) => !localKodes.has(x.kode.toUpperCase())
  );
  const existingKodes = new Set([
    ...localItems.map((x) => x.kode.toUpperCase()),
    ...nonDuplicateSupa.map((x) => x.kode.toUpperCase()),
  ]);
  const baseItems = DATA_LACAK.filter(
    (x) => !existingKodes.has(x.kode.toUpperCase())
  );
  return [...localItems, ...nonDuplicateSupa, ...baseItems];
}

function StatusBadge({ status }: { status: StatusLaporan }) {
  if (status === "Selesai") {
    return (
      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 sm:text-sm">
        Selesai
      </span>
    );
  }
  if (status === "Sedang Diproses") {
    return (
      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-700 sm:text-sm">
        Sedang Diproses
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-bold text-rose-600 sm:text-sm">
      Baru
    </span>
  );
}

export default function LacakKodePage() {
  const [daftarLacak, setDaftarLacak] = useState<DataLacak[]>(DATA_LACAK);
  const [kodeInput, setKodeInput] = useState("");
  const [kodeCari, setKodeCari] = useState("");

  useEffect(() => {
    let active = true;
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    async function loadFromSupabase() {
      const localItems = readLocalLacak();
      if (!url || !key) {
        if (active && localItems.length > 0) {
          setDaftarLacak(gabungkanDataLacak(localItems, []));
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
          setDaftarLacak(gabungkanDataLacak(localItems, []));
        }
        return;
      }

      const mapped: DataLacak[] = data.map((row, index) => {
        const status = normalizeStatus(row.status);
        return {
          kode: String(
            row.kode ??
              row.code ??
              `LP-${String(data.length - index).padStart(3, "0")}`
          ).toUpperCase(),
          judul: String(row.judul ?? row.title ?? "Laporan Fasilitas"),
          deskripsi: String(row.deskripsi ?? row.description ?? ""),
          kategori: String(row.kategori ?? row.category ?? "Umum"),
          lokasi: String(row.lokasi ?? row.location ?? "Area Sekolah"),
          status,
          catatan: String(
            row.catatan ?? row.note ?? defaultCatatanByStatus(status)
          ),
        };
      });

      setDaftarLacak(gabungkanDataLacak(readLocalLacak(), mapped));
    }

    void loadFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const hasil = useMemo(() => {
    const target = kodeCari.trim().toUpperCase();
    if (!target) return null;
    return (
      daftarLacak.find((item) => item.kode.toUpperCase() === target) ?? null
    );
  }, [daftarLacak, kodeCari]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setKodeCari(kodeInput.trim());
  }

  function handlePilihContoh(kode: string) {
    setKodeInput(kode);
    setKodeCari(kode);
  }

  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-[#f8f9fb] text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-7 px-4 py-7 sm:px-8 lg:px-12 lg:py-9">
        <div className="w-full text-left">
          <div className="border-l-[5px] border-[#9e1b24] pl-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
              Lacak Kode Laporan
            </h1>
            <p className="mt-1.5 text-sm text-neutral-600 sm:text-base lg:text-lg">
              Masukkan kode laporan (contoh: LP-010) untuk melihat status dan
              catatan penanganan terbaru.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full rounded-2xl border border-neutral-200/85 bg-white p-4 shadow-2xs sm:p-6"
        >
          <div className="flex w-full flex-col gap-3.5 sm:flex-row sm:items-center">
            <input
              type="text"
              value={kodeInput}
              onChange={(e) => setKodeInput(readInputValue(e.currentTarget))}
              placeholder="Masukkan kode laporan, misal LP-010..."
              className="w-full flex-1 rounded-xl border border-neutral-200 bg-neutral-50/60 px-4 py-3 text-sm font-semibold uppercase text-neutral-900 placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:border-[#9e1b24] focus:bg-white focus:outline-none sm:text-base"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#9e1b24] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#82151d] sm:text-base"
            >
              Lacak Kode
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-3.5 text-xs text-neutral-500 sm:text-sm">
            <span className="font-medium">Kode cepat:</span>
            {KODE_CONTOH.map((kode) => (
              <button
                key={kode}
                type="button"
                onClick={() => handlePilihContoh(kode)}
                className={`rounded-lg border px-3 py-1 text-xs font-bold transition sm:text-sm ${
                  kodeCari.toUpperCase() === kode
                    ? "border-[#9e1b24] bg-rose-50 text-[#9e1b24]"
                    : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-rose-200 hover:bg-rose-50/50"
                }`}
              >
                {kode}
              </button>
            ))}
          </div>
        </form>

        {kodeCari.trim() === "" ? (
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-sm font-extrabold text-[#9e1b24]">
                1
              </span>
              <h2 className="mt-3 text-base font-bold text-neutral-900 sm:text-lg">
                Masukkan Kode Laporan
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Ketik kode unik seperti <strong className="text-neutral-800">LP-010</strong> atau klik salah satu tombol kode cepat di atas.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-sm font-extrabold text-amber-700">
                2
              </span>
              <h2 className="mt-3 text-base font-bold text-neutral-900 sm:text-lg">
                Pantau Status Penanganan
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Cek apakah laporan berstatus <strong>Baru</strong>, <strong>Sedang Diproses</strong>, atau sudah <strong>Selesai</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm font-extrabold text-emerald-700">
                3
              </span>
              <h2 className="mt-3 text-base font-bold text-neutral-900 sm:text-lg">
                Lihat Catatan & Lokasi
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Informasi lokasi fasilitas dan catatan tindak lanjut tampil jelas dalam satu panel.
              </p>
            </div>
          </div>
        ) : hasil ? (
          <div className="w-full space-y-5 rounded-2xl border border-neutral-200/85 bg-white p-6 shadow-2xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-neutral-100 px-3.5 py-1.5 text-sm font-extrabold text-neutral-800">
                  {hasil.kode}
                </span>
                <span className="text-xs font-semibold text-neutral-500 sm:text-sm">
                  {hasil.kategori} &bull; {hasil.lokasi}
                </span>
              </div>
              <StatusBadge status={hasil.status} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-neutral-900 sm:text-2xl">
                {hasil.judul}
              </h2>
              {hasil.deskripsi && (
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {hasil.deskripsi}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-neutral-200/70 bg-[#f8f9fb] p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-neutral-400">
                Catatan Penanganan
              </p>
              <p className="mt-1.5 text-sm font-semibold text-neutral-800 sm:text-base">
                {hasil.catatan}
              </p>
            </div>
          </div>
        ) : (
          <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-600 shadow-2xs sm:p-7 sm:text-base">
            Kode <strong className="uppercase text-neutral-900">{kodeCari}</strong> belum ditemukan. Coba{" "}
            <button
              type="button"
              onClick={() => handlePilihContoh("LP-010")}
              className="font-bold text-[#9e1b24] underline"
            >
              LP-010
            </button>{" "}
            atau kembali ke{" "}
            <Link
              href="/laporan"
              className="font-bold text-[#9e1b24] underline"
            >
              Daftar Laporan
            </Link>
            .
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