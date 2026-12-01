import Link from "next/link";

const HERO_IMAGE_SRC = "/image/gambarSmkBrantas.png";

const CARA_KERJA_ITEMS = [
  {
    id: "lacak",
    badge: "1",
    judul: "1. Lacak",
    deskripsi:
      "Pantau status laporan, pastikan laporan Anda sudah ditindaklanjuti.",
  },
  {
    id: "status-tracking",
    badge: "2",
    judul: "2. Status Tracking",
    deskripsi: "Periksa perkembangan laporan secara real-time.",
  },
  {
    id: "hands-support",
    badge: "3",
    judul: "3. Hands & Support",
    deskripsi:
      "Hubungi tim kami jika membutuhkan bantuan atau informasi lebih lanjut.",
  },
];

const CAKUPAN_FASILITAS = [
  {
    nama: "Gedung Sekolah",
    deskripsi: "Fasilitas sekolah yang nyaman dan modern.",
    accent: "bg-amber-100 text-red-700 border-amber-200",
    label: "GS",
  },
  {
    nama: "Laboratorium",
    deskripsi: "Laboratorium lengkap untuk mendukung pembelajaran.",
    accent: "bg-sky-100 text-sky-800 border-sky-200",
    label: "LAB",
  },
  {
    nama: "Area Publik",
    deskripsi: "Area publik yang aman dan nyaman.",
    accent: "bg-emerald-100 text-emerald-800 border-emerald-200",
    label: "PUB",
  },
  {
    nama: "Sanitasi",
    deskripsi: "Fasilitas sanitasi bersih untuk kesehatan bersama.",
    accent: "bg-rose-100 text-rose-800 border-rose-200",
    label: "SAN",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-[#f8f9fb] text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-8 px-4 py-4 sm:px-8 lg:px-12 lg:py-6">
        {/* Hero Banner Merah */}
        <section className="w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#8f1622] via-[#b81d2b] to-[#d42a38] px-6 py-6 text-white shadow-sm sm:px-10 sm:py-7 lg:px-12 lg:py-8">
          <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px]">
                Selamat Datang di Portal Laporku!
              </h1>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-red-50/95 sm:text-base">
                Akses layanan sekolah dengan mudah, cepat dan terintegrasi.
              </p>

              <div className="mt-5">
                <Link
                  href="/laporan"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-neutral-900 shadow-xs transition hover:bg-red-50"
                >
                  <span>Lihat Laporan</span>
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:col-span-7 lg:justify-end">
              <img
                src={HERO_IMAGE_SRC}
                alt="Ilustrasi gedung sekolah isometrik SMK Brantas"
                className="max-h-[220px] w-auto object-contain drop-shadow-lg sm:max-h-[250px] lg:max-h-[270px]"
              />
            </div>
          </div>
        </section>

        {/* Bagian Cara Kerja & Dukungan */}
        <section
          aria-labelledby="cara-kerja-dukungan"
          className="w-full max-w-none space-y-4"
        >
          <h2
            id="cara-kerja-dukungan"
            className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Cara Kerja &amp; Dukungan
          </h2>

          <div className="grid w-full max-w-none grid-cols-1 gap-6 md:grid-cols-3 lg:gap-10">
            {CARA_KERJA_ITEMS.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-sm font-extrabold text-rose-600">
                  {item.badge}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900">
                    {item.judul}
                  </h3>
                  <p className="mt-1 max-w-sm text-sm leading-relaxed text-neutral-600">
                    {item.deskripsi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bagian Cakupan Fasilitas */}
        <section
          aria-labelledby="cakupan-fasilitas"
          className="w-full max-w-none space-y-4"
        >
          <h2
            id="cakupan-fasilitas"
            className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Cakupan Fasilitas
          </h2>

          <div className="grid w-full max-w-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAKUPAN_FASILITAS.map((item) => (
              <div
                key={item.nama}
                className="flex min-h-[195px] flex-col items-center justify-center rounded-2xl border border-neutral-200/90 bg-white px-5 py-6 text-center shadow-2xs transition hover:border-red-200 hover:shadow-sm"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border text-sm font-extrabold ${item.accent}`}
                >
                  {item.label}
                </div>

                <h3 className="mt-3.5 text-lg font-bold text-neutral-900">
                  {item.nama}
                </h3>

                <p className="mt-1 max-w-[230px] text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto w-full max-w-none border-t border-neutral-200 pt-6 pb-4 text-center">
          <div className="flex w-full flex-col items-center gap-2 text-sm">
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