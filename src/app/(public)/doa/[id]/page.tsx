import { getDb } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PrayerRow {
  id: string;
  title: string;
  content: string;
  latin_text: string;
  category_id: string;
  category_name: string;
  category_slug: string;
  order_index: number;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = getDb();
  const prayer = db
    .prepare(
      `SELECT p.*, c.name as category_name FROM prayers p 
       JOIN categories c ON p.category_id = c.id WHERE p.id = ?`
    )
    .get(id) as PrayerRow | undefined;

  if (!prayer) return { title: "Doa tidak ditemukan" };

  return {
    title: `${prayer.title} - Doa Katolik Digital`,
    description: prayer.content.substring(0, 160),
  };
}

export default async function DoaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = getDb();
  const prayer = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p 
       JOIN categories c ON p.category_id = c.id 
       WHERE p.id = ?`
    )
    .get(id) as PrayerRow | undefined;

  if (!prayer) {
    notFound();
  }

  const relatedPrayers = db
    .prepare(
      `SELECT p.id, p.title FROM prayers p 
       WHERE p.category_id = ? AND p.id != ? 
       ORDER BY p.order_index ASC`
    )
    .all(prayer.category_id, prayer.id) as { id: string; title: string }[];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 flex-wrap">
        <Link href="/" className="hover:text-amber-700">
          Beranda
        </Link>
        <span>/</span>
        <Link href="/kategori" className="hover:text-amber-700">
          Kategori
        </Link>
        <span>/</span>
        <Link
          href={`/kategori/${prayer.category_slug}`}
          className="hover:text-amber-700"
        >
          {prayer.category_name}
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{prayer.title}</span>
      </nav>

      {/* Prayer Content */}
      <article className="bg-white rounded-3xl border border-amber-100 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 sm:px-10 py-8 border-b border-amber-100">
          <span className="inline-block text-xs font-medium text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-4">
            {prayer.category_name}
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            {prayer.title}
          </h1>
        </div>

        <div className="px-6 sm:px-10 py-8">
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-amber-700 uppercase tracking-wider mb-4">
              Teks Doa
            </h2>
            <div className="prayer-content text-gray-800 text-lg leading-relaxed">
              {prayer.content}
            </div>
          </div>

          {prayer.latin_text && (
            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-sm font-semibold text-amber-700 uppercase tracking-wider mb-4">
                Teks Latin
              </h2>
              <div className="prayer-content text-gray-500 italic text-base leading-relaxed bg-amber-50/50 rounded-2xl p-6">
                {prayer.latin_text}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Related Prayers */}
      {relatedPrayers.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Doa Lainnya dalam {prayer.category_name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPrayers.map((related) => (
              <Link
                key={related.id}
                href={`/doa/${related.id}`}
                className="group flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all"
              >
                <span className="text-amber-600">🙏</span>
                <span className="text-gray-700 group-hover:text-amber-700 font-medium transition-colors">
                  {related.title}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-300 group-hover:text-amber-500 ml-auto transition-colors"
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
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
