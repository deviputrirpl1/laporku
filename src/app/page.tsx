import Link from "next/link";

const LAYANAN_CARDS = [
  {
    nomor: "1",
    judul: "1. Laporkan Kerusakan",
    deskripsi:
      "Isi formulir laporan dengan detail kerusakan sarana atau prasarana yang Anda temukan di lingkungan sekolah.",
  },
  {
    nomor: "2",
    judul: "2. Pantau Proses",
    deskripsi:
      "Dapatkan kode pelacakan unik untuk memantau status perbaikan oleh tim sarana prasarana secara real-time.",
  },
  {
    nomor: "3",
    judul: "3. Dukungan Bersama",
    deskripsi:
      "Bantu menjaga fasilitas sekolah tetap aman dan nyaman melalui partisipasi dan kepedulian aktif seluruh warga sekolah.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-neutral-50 text-neutral-900">
      <div className="w-full max-w-none space-y-10 px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
        {/* Hero Banner Lebar */}
        <section className="w-full rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-8 py-12 text-white shadow-sm sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[56px]">
              Layanan Pengaduan Sarana &amp; Prasarana Sekolah
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-red-50 sm:text-xl">
              Laporkan kerusakan sarana atau prasarana sekolah secara online
              untuk diproses oleh pihak sekolah.
            </p>

            <div className="mt-8">
              <Link
                href="/laporan"
                className="inline-flex items-center justify-center rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-red-700 shadow-xs transition hover:bg-red-50 sm:text-base"
              >
                Lihat Laporan
              </Link>
            </div>
          </div>
        </section>

        {/* Bagian Pengenalan & Dukungan */}
        <section aria-labelledby="cara-kerja-dukungan" className="w-full space-y-6">
          <h2
            id="cara-kerja-dukungan"
            className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Cara Kerja &amp; Dukungan
          </h2>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {LAYANAN_CARDS.map((item) => (
              <div
                key={item.nomor}
                className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-2xs transition hover:border-red-200 sm:p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-sm font-extrabold text-red-600">
                  {item.nomor}
                </div>

                <h3 className="mt-5 text-xl font-bold text-neutral-900">
                  {item.judul}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full border-t border-neutral-200 pt-8 pb-4 text-center">
          <div className="mx-auto flex flex-col items-center gap-2.5 text-sm">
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
    </main>
  );
}