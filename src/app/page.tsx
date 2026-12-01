import Link from "next/link";

const LAYANAN_CARDS = [
  {
    nomor: "1",
    judul: "1. Laporkan Kerusakan",
    deskripsi:
      "Isi formulir laporan dengan detail kerusakan sarana atau prasarana yang Anda temukan di lingkungan sekolah.",
    badgeClass: "bg-red-50 text-red-700 border-red-200/80",
    topBorderClass: "border-t-4 border-t-red-600",
  },
  {
    nomor: "2",
    judul: "2. Pantau Proses",
    deskripsi:
      "Dapatkan kode pelacakan unik untuk memantau status perbaikan oleh tim sarana prasarana secara real-time.",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200/80",
    topBorderClass: "border-t-4 border-t-amber-500",
  },
  {
    nomor: "3",
    judul: "3. Dukungan Bersama",
    deskripsi:
      "Bantu menjaga fasilitas sekolah tetap aman dan nyaman melalui partisipasi dan kepedulian aktif seluruh warga sekolah.",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200/80",
    topBorderClass: "border-t-4 border-t-rose-500",
  },
];

const KATEGORI_FASILITAS = [
  {
    nama: "Ruang Kelas & Perabot",
    keterangan: "Meja, kursi, papan tulis, pintu, jendela, dan kipas/AC kelas.",
    tag: "Kelas & Ruang",
    tagClass: "bg-red-50 text-red-700 border-red-200/70",
    dotClass: "bg-red-500",
  },
  {
    nama: "Laboratorium & Perangkat IT",
    keterangan: "Komputer, proyektor, jaringan internet, dan alat praktikum.",
    tag: "Teknologi & Lab",
    tagClass: "bg-sky-50 text-sky-700 border-sky-200/70",
    dotClass: "bg-sky-500",
  },
  {
    nama: "Sanitasi & Air Bersih",
    keterangan: "Toilet, keran air, wastafel, dan saluran pembuangan.",
    tag: "Air & Sanitasi",
    tagClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    dotClass: "bg-emerald-500",
  },
  {
    nama: "Kelistrikan & Pencahayaan",
    keterangan: "Lampu ruangan, stop kontak, saklar, dan instalasi listrik.",
    tag: "Listrik & Lampu",
    tagClass: "bg-amber-50 text-amber-800 border-amber-200/70",
    dotClass: "bg-amber-500",
  },
  {
    nama: "Lingkungan & Fasilitas Umum",
    keterangan:
      "Halaman, koridor, pagar, perpustakaan, kantin, dan area olahraga.",
    tag: "Area Sekolah",
    tagClass: "bg-violet-50 text-violet-700 border-violet-200/70",
    dotClass: "bg-violet-500",
  },
  {
    nama: "Keamanan & Keselamatan",
    keterangan:
      "Pagar pengaman, pegangan tangga, dan perlengkapan keselamatan.",
    tag: "Keselamatan",
    tagClass: "bg-rose-50 text-rose-700 border-rose-200/70",
    dotClass: "bg-rose-500",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-neutral-50 text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-10 px-4 py-6 sm:px-8 lg:px-12 lg:py-8">
        {/* Hero Banner Full Width */}
        <section className="w-full rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-rose-600 px-6 py-12 text-white shadow-sm sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="w-full max-w-none">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Layanan Pengaduan Sarana &amp; Prasarana Sekolah
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-red-50 sm:text-xl">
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
        <section
          aria-labelledby="cara-kerja-dukungan"
          className="w-full max-w-none space-y-6"
        >
          <div className="flex items-center gap-3">
            <span className="h-7 w-1.5 rounded-full bg-red-600" />
            <h2
              id="cara-kerja-dukungan"
              className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
            >
              Cara Kerja &amp; Dukungan
            </h2>
          </div>

          <div className="grid w-full max-w-none grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {LAYANAN_CARDS.map((item) => (
              <div
                key={item.nomor}
                className={`w-full rounded-2xl border border-neutral-200 bg-white p-7 shadow-2xs transition hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm sm:p-8 ${item.topBorderClass}`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-extrabold ${item.badgeClass}`}
                >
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

        {/* Cakupan Fasilitas & Dukungan Layanan */}
        <section
          aria-labelledby="cakupan-layanan"
          className="w-full max-w-none space-y-6"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-7 w-1.5 rounded-full bg-rose-600" />
                <h2
                  id="cakupan-layanan"
                  className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
                >
                  Cakupan Fasilitas &amp; Komitmen Layanan
                </h2>
              </div>
              <p className="mt-1.5 pl-4 text-sm text-neutral-600 sm:text-base">
                Layanan ini membantu mendata kebutuhan perbaikan fasilitas
                sekolah secara terstruktur dan terbuka.
              </p>
            </div>
          </div>

          <div className="grid w-full max-w-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {KATEGORI_FASILITAS.map((kat) => (
              <div
                key={kat.nama}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-2xs transition hover:border-neutral-300 hover:shadow-sm"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${kat.tagClass}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${kat.dotClass}`} />
                    {kat.tag}
                  </span>

                  <h3 className="mt-3.5 text-base font-bold text-neutral-900 sm:text-lg">
                    {kat.nama}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {kat.keterangan}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-red-200/70 bg-gradient-to-r from-red-50/90 via-white to-amber-50/70 p-6 shadow-2xs sm:p-7">
            <div className="flex items-start gap-3.5">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-red-600" />
              <div>
                <h3 className="text-lg font-bold text-neutral-900">
                  Dukungan Warga Sekolah untuk Fasilitas Bersama
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  Setiap laporan yang masuk membantu pihak sekolah memetakan
                  prioritas perbaikan lebih cepat. Simpan kode pelacakan
                  laporanmu untuk memantau tindak lanjutnya, dan berikan
                  dukungan pada laporan yang berdampak luas bagi kegiatan belajar
                  sehari-hari.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto w-full max-w-none border-t border-neutral-200 pt-8 pb-4 text-center">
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