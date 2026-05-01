"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminSidebar from "../../components/AdminSidebar";

interface Prayer {
  id: string;
  title: string;
  content: string;
  category_name: string;
  category_slug: string;
}

export default function AdminDoaPage() {
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      const authRes = await fetch("/api/auth/me");
      if (!authRes.ok) {
        router.push("/admin/login");
        return;
      }
      const res = await fetch("/api/prayers");
      const data = await res.json();
      setPrayers(data);
      setLoading(false);
    }
    loadData();
  }, [router]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Hapus doa "${title}"?`)) return;
    await fetch(`/api/prayers/${id}`, { method: "DELETE" });
    setPrayers(prayers.filter((p) => p.id !== id));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-gray-400">Memuat...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Doa</h1>
            <p className="text-gray-500 mt-1">
              Kelola semua doa ({prayers.length} doa)
            </p>
          </div>
          <Link
            href="/admin/doa/baru"
            className="bg-amber-700 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-amber-800 transition-colors text-sm"
          >
            + Tambah Doa
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Judul
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Kategori
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Preview
                </th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {prayers.map((prayer) => (
                <tr key={prayer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">
                      {prayer.title}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                      {prayer.category_name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-500 truncate max-w-xs">
                      {prayer.content.substring(0, 80)}...
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/doa/${prayer.id}`}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(prayer.id, prayer.title)}
                        className="text-sm text-red-500 hover:text-red-700 font-medium"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {prayers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">Belum ada doa</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
