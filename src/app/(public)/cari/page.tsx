import { getDb } from "@/lib/db";
import PrayerCard from "../../components/PrayerCard";
import SearchBar from "../../components/SearchBar";

interface PrayerRow {
  id: string;
  title: string;
  content: string;
  category_name: string;
  category_slug: string;
}

export const metadata = {
  title: "Cari Doa - Doa Katolik Digital",
  description: "Cari doa Katolik yang Anda butuhkan",
};

async function searchPrayers(query: string): Promise<PrayerRow[]> {
  if (!query) return [];
  const db = getDb();
  return db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p 
       JOIN categories c ON p.category_id = c.id 
       WHERE p.title LIKE ? OR p.content LIKE ? 
       ORDER BY p.title ASC`
    )
    .all(`%${query}%`, `%${query}%`) as PrayerRow[];
}

export default async function CariPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";
  const results = await searchPrayers(query);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Cari Doa
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto mb-8">
          Ketik kata kunci untuk menemukan doa yang Anda cari
        </p>
        <div className="max-w-xl mx-auto">
          <SearchBar initialQuery={query} large />
        </div>
      </div>

      {query && (
        <div className="mt-8">
          <p className="text-sm text-gray-500 mb-6">
            {results.length > 0
              ? `Ditemukan ${results.length} doa untuk "${query}"`
              : `Tidak ada hasil untuk "${query}"`}
          </p>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((prayer) => (
                <PrayerCard key={prayer.id} {...prayer} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Doa tidak ditemukan
              </h3>
              <p className="text-gray-400">
                Coba gunakan kata kunci yang berbeda
              </p>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🙏</div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Mulai mencari doa
          </h3>
          <p className="text-gray-400">
            Ketik kata kunci seperti &ldquo;Bapa Kami&rdquo;,
            &ldquo;Rosario&rdquo;, atau &ldquo;Novena&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
