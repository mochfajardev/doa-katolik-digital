import { getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";
import CategoryCard from "../components/CategoryCard";
import SearchBar from "../components/SearchBar";
import Link from "next/link";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  prayer_count: number;
}

interface PrayerRow {
  id: string;
  title: string;
  content: string;
  category_name: string;
}

async function getCategories(): Promise<CategoryRow[]> {
  await seedDatabase();
  const db = getDb();
  return db
    .prepare(
      `SELECT c.*, COUNT(p.id) as prayer_count 
       FROM categories c 
       LEFT JOIN prayers p ON p.category_id = c.id 
       GROUP BY c.id 
       ORDER BY c.name`
    )
    .all() as CategoryRow[];
}

async function getRecentPrayers(): Promise<PrayerRow[]> {
  const db = getDb();
  return db
    .prepare(
      `SELECT p.id, p.title, p.content, c.name as category_name 
       FROM prayers p 
       JOIN categories c ON p.category_id = c.id 
       ORDER BY p.created_at DESC 
       LIMIT 6`
    )
    .all() as PrayerRow[];
}

export default async function HomePage() {
  const [categories, recentPrayers] = await Promise.all([
    getCategories(),
    getRecentPrayers(),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">✝️</div>
          <div className="absolute bottom-10 right-10 text-8xl">🕊️</div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl opacity-5">
            ✝️
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span>🙏</span>
            <span>Kumpulan Doa Katolik Digital</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Berdoa Kapan Saja,
            <br />
            <span className="text-amber-700">Di Mana Saja</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Temukan kumpulan doa-doa Katolik lengkap dalam format digital.
            Dari doa harian hingga novena, semua tersedia untuk menemani
            perjalanan iman Anda.
          </p>
          <div className="max-w-xl mx-auto mb-8">
            <SearchBar large />
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/kategori"
              className="inline-flex items-center gap-2 bg-amber-700 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-800 transition-colors shadow-lg shadow-amber-200"
            >
              Jelajahi Kategori
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link
              href="/doa"
              className="inline-flex items-center gap-2 bg-white text-amber-700 border-2 border-amber-200 px-6 py-3 rounded-full font-medium hover:bg-amber-50 transition-colors"
            >
              Lihat Semua Doa
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Kategori Doa
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Pilih kategori doa sesuai kebutuhan Anda
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} {...category} />
          ))}
        </div>
      </section>

      {/* Recent Prayers Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Doa Populer
              </h2>
              <p className="text-gray-500">
                Doa-doa yang sering dibacakan umat Katolik
              </p>
            </div>
            <Link
              href="/doa"
              className="hidden sm:inline-flex items-center gap-1 text-amber-700 font-medium hover:text-amber-800 transition-colors"
            >
              Lihat Semua
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPrayers.map((prayer) => (
              <Link key={prayer.id} href={`/doa/${prayer.id}`}>
                <div className="group bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <span className="inline-block text-xs font-medium text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full mb-3">
                    {prayer.category_name}
                  </span>
                  <h3 className="font-bold text-gray-900 group-hover:text-amber-700 transition-colors text-lg mb-2">
                    {prayer.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {prayer.content}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/doa"
              className="inline-flex items-center gap-1 text-amber-700 font-medium"
            >
              Lihat Semua Doa →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-r from-amber-700 to-amber-900 rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Mulai Berdoa Sekarang
          </h2>
          <p className="text-amber-200 max-w-xl mx-auto mb-8">
            &ldquo;Berdoalah tanpa henti&rdquo; — 1 Tesalonika 5:17.
            Temukan doa yang tepat untuk setiap momen dalam hidup Anda.
          </p>
          <Link
            href="/kategori"
            className="inline-flex items-center gap-2 bg-white text-amber-800 px-8 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors"
          >
            Jelajahi Doa
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
