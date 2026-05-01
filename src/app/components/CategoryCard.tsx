import Link from "next/link";

interface CategoryCardProps {
  name: string;
  slug: string;
  description: string;
  icon: string;
  prayer_count: number;
}

export default function CategoryCard({
  name,
  slug,
  description,
  icon,
  prayer_count,
}: CategoryCardProps) {
  return (
    <Link href={`/kategori/${slug}`}>
      <div className="group bg-white rounded-2xl p-6 border border-amber-100 shadow-sm hover:shadow-lg hover:border-amber-300 transition-all duration-300 hover:-translate-y-1">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="font-bold text-lg text-gray-900 group-hover:text-amber-700 transition-colors mb-2">
          {name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center text-amber-600 text-sm font-medium">
          <span>{prayer_count} doa</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform"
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
        </div>
      </div>
    </Link>
  );
}
