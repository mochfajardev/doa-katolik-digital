import { getDb } from "@/lib/db";
import PrayerCard from "../../../components/PrayerCard";
import Link from "next/link";
import { notFound } from "next/navigation";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

interface PrayerRow {
  id: string;
  title: string;
  content: string;
  category_name: string;
  category_slug: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = getDb();
  const category = db
    .prepare("SELECT * FROM categories WHERE slug = ?")
    .get(slug) as CategoryRow | undefined;

  if (!category) return { title: "Kategori tidak ditemukan" };

  return {
    title: `${category.name} - Doa Katolik Digital`,
    description: category.description,
  };
}

export default async function KategoriDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = getDb();
  const category = db
    .prepare("SELECT * FROM categories WHERE slug = ?")
    .get(slug) as CategoryRow | undefined;

  if (!category) {
    notFound();
  }

  const prayers = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM prayers p 
       JOIN categories c ON p.category_id = c.id 
       WHERE c.slug = ? 
       ORDER BY p.order_index ASC`
    )
    .all(slug) as PrayerRow[];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-amber-700">
          Beranda
        </Link>
        <span>/</span>
        <Link href="/kategori" className="hover:text-amber-700">
          Kategori
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{category.name}</span>
      </nav>

      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{category.icon}</span>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {category.name}
            </h1>
            <p className="text-gray-500 mt-1">{category.description}</p>
          </div>
        </div>
        <p className="text-sm text-amber-700 font-medium">
          {prayers.length} doa tersedia
        </p>
      </div>

      {prayers.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">
            Belum ada doa dalam kategori ini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prayers.map((prayer) => (
            <PrayerCard key={prayer.id} {...prayer} />
          ))}
        </div>
      )}
    </div>
  );
}
