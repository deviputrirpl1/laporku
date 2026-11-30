export type StatusLaporan = "baru" | "diproses" | "selesai";

export interface Kategori {
  id: number;
  nama: string;
}

export interface Laporan {
  id: number;
  kode: string;
  kategori_id: number;
  judul: string;
  deskripsi: string;
  lokasi: string;
  pelapor: string;
  status: StatusLaporan;
  tanggapan: string | null;
  dukungan: number;
  dibuat: string;
  diperbarui: string;
  kategori?: { nama: string } | { nama: string }[] | null;
}

export function getNamaKategori(laporan: Laporan): string {
  if (!laporan.kategori) return "Umum";
  if (Array.isArray(laporan.kategori)) {
    return laporan.kategori[0]?.nama ?? "Umum";
  }
  return laporan.kategori.nama ?? "Umum";
}