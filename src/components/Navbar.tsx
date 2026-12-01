import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/laporan", label: "Daftar Laporan" },
  { href: "/lacak", label: "Lacak Kode" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#8f1622] via-[#b81d2b] to-[#c81e2b] text-white shadow-sm">
      <div className="flex h-20 w-full max-w-none items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-6 md:gap-9 lg:gap-11">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-3 transition hover:opacity-95"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-base font-black tracking-tight text-[#9e1b24] shadow-xs">
              LK
            </span>
            <span className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              LaporKu
            </span>
          </Link>

          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-6 text-base font-medium text-white/95 md:flex lg:gap-8 lg:text-[17px]"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition hover:text-white hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-4 sm:gap-6">
          <Link
            href="/login"
            className="whitespace-nowrap text-sm font-medium text-white/95 transition hover:text-white hover:underline underline-offset-4 sm:text-base lg:text-[17px]"
          >
            Login Admin
          </Link>

          <Link
            href="/lapor"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#9e1b24] shadow-xs transition hover:bg-red-50 sm:px-5 sm:py-3 sm:text-base"
          >
            + Buat Laporan
          </Link>
        </div>
      </div>

      <nav
        aria-label="Navigasi Mobile"
        className="flex w-full items-center justify-between border-t border-white/15 px-4 py-2.5 text-sm font-medium text-white/95 md:hidden"
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="hover:underline underline-offset-4"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;