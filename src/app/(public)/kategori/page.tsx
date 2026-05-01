import { getDb } from "@/lib/db";
import CategoryCard from "../../components/CategoryCard";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  prayer_count: number;
}

export const metadata = {
  title: "Kategori Doa - Doa Katolik Digital",
  description: "Jelajahi berbagai kategori doa Katolik",
};

async function getCategories(): Promise<CategoryRow[]> {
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

export default async function KategoriPage() {
  const categories = await getCategories();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Kategori Doa
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          Pilih kategori doa yang ingin Anda baca. Setiap kategori berisi
          kumpulan doa yang relevan.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <CategoryCard key={category.id} {...category} />
        ))}
      </div>
    </div>
  );
}
