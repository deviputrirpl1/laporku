import { createPublicSupabaseClient, createServerSupabaseClient } from "./supabase";
import type { Kategori, Laporan } from "./types";

export async function getDaftarKategori(): Promise<Kategori[]> {
  "use cache";
  const supabase = createPublicSupabaseClient();
  const { data, error } = await supabase
    .from("kategori")
    .select("id, nama")
    .order("nama", { ascending: true });

  if (error) {
    throw new Error(`Gagal memuat kategori: ${error.message}`);
  }

  return data ?? [];
}

export async function getDaftarLaporan(options?: {
  status?: string;
  kategoriId?: number;
  q?: string;
}): Promise<Laporan[]> {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("laporan")
    .select(
      "id, kode, kategori_id, judul, deskripsi, lokasi, pelapor, status, tanggapan, dukungan, dibuat, diperbarui, kategori(nama)"
    )
    .order("dibuat", { ascending: false });

  if (options?.status && ["baru", "diproses", "selesai"].includes(options.status)) {
    query = query.eq("status", options.status);
  }

  if (options?.kategoriId && !Number.isNaN(options.kategoriId)) {
    query = query.eq("kategori_id", options.kategoriId);
  }

  if (options?.q && options.q.trim().length > 0) {
    const keyword = options.q.trim().replace(/[%_,]/g, "");
    if (keyword.length > 0) {
      query = query.or(
        `judul.ilike.%${keyword}%,deskripsi.ilike.%${keyword}%,lokasi.ilike.%${keyword}%,kode.ilike.%${keyword}%`
      );
    }
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Gagal memuat laporan: ${error.message}`);
  }

  return (data ?? []) as unknown as Laporan[];
}

export async function getLaporanByKode(kode: string): Promise<Laporan | null> {
  const cleaned = kode.trim().toUpperCase();
  if (!cleaned) return null;

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("laporan")
    .select(
      "id, kode, kategori_id, judul, deskripsi, lokasi, pelapor, status, tanggapan, dukungan, dibuat, diperbarui, kategori(nama)"
    )
    .eq("kode", cleaned)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat detail laporan: ${error.message}`);
  }

  return (data as unknown as Laporan | null) ?? null;
}

export async function getLaporanByIdAdmin(id: number): Promise<Laporan | null> {
  if (!Number.isInteger(id) || id <= 0) return null;

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("laporan")
    .select(
      "id, kode, kategori_id, judul, deskripsi, lokasi, pelapor, status, tanggapan, dukungan, dibuat, diperbarui, kategori(nama)"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat laporan admin: ${error.message}`);
  }

  return (data as unknown as Laporan | null) ?? null;
}

export async function getSemuaLaporanAdmin(): Promise<Laporan[]> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("laporan")
    .select(
      "id, kode, kategori_id, judul, deskripsi, lokasi, pelapor, status, tanggapan, dukungan, dibuat, diperbarui, kategori(nama)"
    )
    .order("dibuat", { ascending: false });

  if (error) {
    throw new Error(`Gagal memuat daftar laporan admin: ${error.message}`);
  }

  return (data ?? []) as unknown as Laporan[];
}