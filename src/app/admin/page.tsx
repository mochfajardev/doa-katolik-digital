"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "../components/AdminSidebar";

interface Stats {
  categories: number;
  prayers: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ categories: 0, prayers: 0 });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      const res = await fetch("/api/auth/me");
      if (!res.ok) {
        router.push("/admin/login");
        return;
      }

      const [catRes, prayerRes] = await Promise.all([
        fetch("/api/categories"),
        fetch("/api/prayers"),
      ]);
      const categories = await catRes.json();
      const prayers = await prayerRes.json();
      setStats({
        categories: categories.length,
        prayers: prayers.length,
      });
      setLoading(false);
    }
    checkAuth();
  }, [router]);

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
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Selamat datang di CMS Doa Katolik Digital
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
                📁
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Kategori</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.categories}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-2xl">
                📖
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Doa</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.prayers}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">
                🌐
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="text-lg font-bold text-green-600">Aktif</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Panduan Cepat
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-amber-600 mt-0.5">1.</span>
              <p className="text-gray-600 text-sm">
                Gunakan menu <strong>Kategori</strong> untuk menambah,
                mengubah, atau menghapus kategori doa.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-600 mt-0.5">2.</span>
              <p className="text-gray-600 text-sm">
                Gunakan menu <strong>Doa</strong> untuk mengelola semua
                doa. Setiap doa harus masuk ke dalam satu kategori.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-600 mt-0.5">3.</span>
              <p className="text-gray-600 text-sm">
                Klik <strong>Lihat Website</strong> di sidebar untuk
                melihat tampilan publik.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
