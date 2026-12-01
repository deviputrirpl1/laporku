import Link from "next/link";

const HERO_IMAGE_SRC = "/image/gambarSmkBrantas.png";

const CARA_KERJA_ITEMS = [
  {
    id: "lacak",
    judul: "1. Lacak",
    deskripsi:
      "Pantau status laporan, pastikan laporan Anda sudah ditindaklanjuti.",
    icon: (
      <svg
        viewBox="0 0 44 44"
        className="h-12 w-12 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="5"
          y="9"
          width="22"
          height="24"
          rx="3"
          stroke="#7f1d1d"
          strokeWidth="2.4"
        />
        <line
          x1="10"
          y1="16"
          x2="22"
          y2="16"
          stroke="#7f1d1d"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="22"
          x2="18"
          y2="22"
          stroke="#7f1d1d"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M19 25L34.5 9.5a2.2 2.2 0 0 1 3.1 3.1L22.1 28.1l-5 1.9L19 25Z"
          fill="#f8fafc"
          stroke="#7f1d1d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "status-tracking",
    judul: "2. Status Tracking",
    deskripsi: "Periksa perkembangan laporan secara real-time.",
    icon: (
      <svg
        viewBox="0 0 44 44"
        className="h-12 w-12 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="19"
          cy="21"
          r="12"
          stroke="#7f1d1d"
          strokeWidth="2.4"
        />
        <path
          d="M19 14v7l4.8 3"
          stroke="#7f1d1d"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="32"
          cy="30"
          r="6.5"
          fill="#f8fafc"
          stroke="#7f1d1d"
          strokeWidth="2.2"
        />
        <path
          d="M29.8 30h4.4M32.3 27.8l2.2 2.2-2.2 2.2"
          stroke="#7f1d1d"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "hands-support",
    judul: "3. Hands & Support",
    deskripsi:
      "Hubungi tim kami jika membutuhkan bantuan atau informasi lebih lanjut.",
    icon: (
      <svg
        viewBox="0 0 44 44"
        className="h-12 w-12 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 18l7.5-4.5 7.5 4.8L29 13.5l8 4.5-5 11.5-7.5-2.8L17 30l-7.5-4L6 18Z"
          stroke="#7f1d1d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 23.5l5 4 5.5-4"
          stroke="#7f1d1d"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const CAKUPAN_FASILITAS = [
  {
    nama: "Gedung Sekolah",
    deskripsi: "Fasilitas sekolah yang nyaman dan modern.",
    icon: (
      <svg
        viewBox="0 0 100 84"
        className="h-20 w-24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="30"
          width="56"
          height="42"
          rx="3"
          fill="#fde68a"
          stroke="#1f2937"
          strokeWidth="2.6"
        />
        <polygon
          points="16,31 50,12 84,31"
          fill="#ef4444"
          stroke="#1f2937"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line
          x1="50"
          y1="4"
          x2="50"
          y2="12"
          stroke="#1f2937"
          strokeWidth="2.6"
        />
        <polygon points="50,4 63,8.5 50,13" fill="#ef4444" />
        <circle
          cx="50"
          cy="34"
          r="6.5"
          fill="#ffffff"
          stroke="#1f2937"
          strokeWidth="2"
        />
        <path
          d="M50 31v3l2.5 1.5"
          stroke="#1f2937"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect
          x="42"
          y="50"
          width="16"
          height="22"
          fill="#f59e0b"
          stroke="#1f2937"
          strokeWidth="2.4"
        />
        <rect
          x="27"
          y="37"
          width="9"
          height="9"
          fill="#7dd3fc"
          stroke="#1f2937"
          strokeWidth="2"
        />
        <rect
          x="64"
          y="37"
          width="9"
          height="9"
          fill="#7dd3fc"
          stroke="#1f2937"
          strokeWidth="2"
        />
        <rect
          x="27"
          y="51"
          width="9"
          height="9"
          fill="#7dd3fc"
          stroke="#1f2937"
          strokeWidth="2"
        />
        <rect
          x="64"
          y="51"
          width="9"
          height="9"
          fill="#7dd3fc"
          stroke="#1f2937"
          strokeWidth="2"
        />
        <line
          x1="12"
          y1="72"
          x2="88"
          y2="72"
          stroke="#1f2937"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    nama: "Laboratorium",
    deskripsi: "Laboratorium lengkap untuk mendukung pembelajaran.",
    icon: (
      <svg
        viewBox="0 0 100 84"
        className="h-20 w-24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="18"
          y="14"
          width="28"
          height="28"
          rx="4"
          fill="#fbbf24"
          stroke="#1f2937"
          strokeWidth="2.6"
        />
        <rect
          x="25.5"
          y="21.5"
          width="13"
          height="13"
          fill="#fecdd3"
          stroke="#1f2937"
          strokeWidth="2.2"
        />
        <path
          d="M23 9v5M32 9v5M41 9v5M23 42v5M32 42v5M41 42v5M13 19h5M13 28h5M13 37h5M46 19h5M46 28h5M46 37h5"
          stroke="#1f2937"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <rect
          x="44"
          y="29"
          width="40"
          height="28"
          rx="3.5"
          fill="#38bdf8"
          stroke="#1f2937"
          strokeWidth="2.6"
        />
        <rect
          x="50"
          y="35"
          width="28"
          height="16"
          fill="#e0f2fe"
          stroke="#1f2937"
          strokeWidth="2.2"
        />
        <path
          d="M57 57l-4 11h22l-4-11"
          fill="#e5e7eb"
          stroke="#1f2937"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line
          x1="46"
          y1="68"
          x2="82"
          y2="68"
          stroke="#1f2937"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    nama: "Area Publik",
    deskripsi: "Area publik yang aman dan nyaman.",
    icon: (
      <svg
        viewBox="0 0 100 84"
        className="h-20 w-24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 49h31M23 49v18M48 49v18M18 56.5h35"
          stroke="#1f2937"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="21.5"
          y="49"
          width="28"
          height="7.5"
          fill="#d97706"
          stroke="#1f2937"
          strokeWidth="2.2"
        />
        <line
          x1="69"
          y1="38"
          x2="69"
          y2="67"
          stroke="#1f2937"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle
          cx="69"
          cy="27"
          r="13.5"
          fill="#22c55e"
          stroke="#1f2937"
          strokeWidth="2.6"
        />
        <circle
          cx="80"
          cy="34.5"
          r="9.5"
          fill="#4ade80"
          stroke="#1f2937"
          strokeWidth="2.3"
        />
        <line
          x1="12"
          y1="67"
          x2="88"
          y2="67"
          stroke="#1f2937"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    nama: "Sanitasi",
    deskripsi: "Fasilitas sanitasi bersih untuk kesehatan bersama.",
    icon: (
      <svg
        viewBox="0 0 100 84"
        className="h-20 w-24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M37 11c0 0-8.5 9.5-8.5 15a8.5 8.5 0 0 0 17 0C45.5 20.5 37 11 37 11Z"
          fill="#38bdf8"
          stroke="#1f2937"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M64 14v10M59 19h10"
          stroke="#16a34a"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M19 60h19v-9.5a9.5 9.5 0 0 1 9.5-9.5H67v12.5H51a2.2 2.2 0 0 0-2.2 2.2V67H19v-7Z"
          fill="#cbd5e1"
          stroke="#1f2937"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line
          x1="14"
          y1="67"
          x2="86"
          y2="67"
          stroke="#1f2937"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full max-w-none flex-col bg-[#f8f9fb] text-neutral-900">
      <div className="flex w-full max-w-none flex-1 flex-col space-y-9 px-4 py-4 sm:px-8 lg:px-12 lg:py-6">
        {/* Hero Banner Merah */}
        <section className="w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#8f1622] via-[#b81d2b] to-[#d42a38] px-6 py-7 text-white shadow-sm sm:px-10 sm:py-8 lg:px-14 lg:py-9">
          <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]">
                Selamat Datang di Portal Laporku!
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-red-50/95 sm:text-lg lg:text-xl">
                Akses layanan sekolah dengan mudah, cepat dan terintegrasi.
              </p>

              <div className="mt-6">
                <Link
                  href="/laporan"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-white px-5 py-3 text-sm font-bold text-neutral-900 shadow-xs transition hover:bg-red-50 sm:text-base"
                >
                  <span>Lihat Laporan</span>
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_IMAGE_SRC}
                alt="Ilustrasi gedung sekolah isometrik SMK Brantas"
                className="max-h-[225px] w-auto object-contain drop-shadow-lg sm:max-h-[255px] lg:max-h-[275px]"
              />
            </div>
          </div>
        </section>

        {/* Bagian Cara Kerja & Dukungan */}
        <section
          aria-labelledby="cara-kerja-dukungan"
          className="w-full max-w-none space-y-6 text-center"
        >
          <h2
            id="cara-kerja-dukungan"
            className="text-center text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Cara Kerja &amp; Dukungan
          </h2>

          <div className="grid w-full max-w-none grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
            {CARA_KERJA_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-12 items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="mt-3 text-lg font-bold text-neutral-900 sm:text-xl">
                  {item.judul}
                </h3>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bagian Cakupan Fasilitas */}
        <section
          aria-labelledby="cakupan-fasilitas"
          className="w-full max-w-none space-y-5"
        >
          <h2
            id="cakupan-fasilitas"
            className="text-center text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Cakupan Fasilitas
          </h2>

          <div className="grid w-full max-w-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAKUPAN_FASILITAS.map((item) => (
              <div
                key={item.nama}
                className="flex min-h-[235px] flex-col items-center justify-center rounded-2xl border border-neutral-200/90 bg-white px-6 py-8 text-center shadow-2xs transition hover:border-red-200 hover:shadow-sm"
              >
                <div className="flex h-20 items-center justify-center">
                  {item.icon}
                </div>

                <h3 className="mt-4 text-lg font-bold text-neutral-900 sm:text-xl">
                  {item.nama}
                </h3>

                <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </section>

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