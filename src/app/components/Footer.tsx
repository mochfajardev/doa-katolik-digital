import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">✝️</span>
              <span className="font-bold text-lg text-white">Doa Katolik Digital</span>
            </div>
            <p className="text-amber-200 text-sm leading-relaxed">
              Kumpulan doa-doa Katolik dalam format digital untuk membantu umat
              beriman dalam kehidupan doa sehari-hari.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Navigasi</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-amber-200 hover:text-white text-sm transition-colors"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/kategori"
                  className="text-amber-200 hover:text-white text-sm transition-colors"
                >
                  Kategori Doa
                </Link>
              </li>
              <li>
                <Link
                  href="/doa"
                  className="text-amber-200 hover:text-white text-sm transition-colors"
                >
                  Semua Doa
                </Link>
              </li>
              <li>
                <Link
                  href="/cari"
                  className="text-amber-200 hover:text-white text-sm transition-colors"
                >
                  Cari Doa
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Tentang</h3>
            <p className="text-amber-200 text-sm leading-relaxed">
              Website ini dibuat sebagai sarana digital untuk memudahkan umat
              Katolik dalam berdoa kapan saja dan di mana saja.
            </p>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8 text-center">
          <p className="text-amber-300 text-sm">
            &copy; {new Date().getFullYear()} Doa Katolik Digital. Dibuat dengan
            ❤️ untuk kemuliaan Tuhan.
          </p>
        </div>
      </div>
    </footer>
  );
}
