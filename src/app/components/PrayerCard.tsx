import Link from "next/link";

interface PrayerCardProps {
  id: string;
  title: string;
  content: string;
  category_name?: string;
  category_slug?: string;
}

export default function PrayerCard({
  id,
  title,
  content,
  category_name,
  category_slug,
}: PrayerCardProps) {
  return (
    <Link href={`/doa/${id}`}>
      <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-amber-200 transition-all duration-300">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-gray-900 group-hover:text-amber-700 transition-colors text-lg">
            {title}
          </h3>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-300 group-hover:text-amber-500 transition-colors flex-shrink-0 ml-2"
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
        {category_name && (
          <span className="inline-block text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full mb-3">
            {category_slug ? category_name : category_name}
          </span>
        )}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
          {content}
        </p>
      </div>
    </Link>
  );
}
