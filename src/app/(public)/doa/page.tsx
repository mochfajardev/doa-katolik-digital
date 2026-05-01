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
  title: "Semua Doa - Doa Katolik Digital",
  description: "Daftar lengkap semua doa Katolik",
};

async function getAllPrayers(): Promise<PrayerRow[]> {
  const db = getDb();
  return db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p 
       JOIN categories c ON p.category_id = c.id 
       ORDER BY c.name ASC, p.order_index ASC`
    )
    .all() as PrayerRow[];
}

export default async function DoaPage() {
  const prayers = await getAllPrayers();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Semua Doa
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto mb-8">
          Temukan doa yang Anda butuhkan dari koleksi lengkap doa Katolik kami
        </p>
        <div className="max-w-xl mx-auto">
          <SearchBar />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm text-gray-500 mb-6">
          Menampilkan {prayers.length} doa
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prayers.map((prayer) => (
            <PrayerCard key={prayer.id} {...prayer} />
          ))}
        </div>
      </div>
    </div>
  );
}
