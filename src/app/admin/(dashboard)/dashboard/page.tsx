'use client';

import { useEffect, useState } from 'react';
import { Package, FileText, MessageSquare, Star, AlertCircle } from 'lucide-react';
import { adminApi } from '@/lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    adminApi.getStats().then((r) => setStats(r.data)).catch(() => {});
  }, []);

  const cards = stats ? [
    { label: 'Total Produk', value: stats.totalProducts, icon: Package, color: 'bg-blue-500' },
    { label: 'Artikel Blog', value: stats.totalBlogPosts, icon: FileText, color: 'bg-green-500' },
    { label: 'Testimoni', value: stats.totalTestimonials, icon: Star, color: 'bg-yellow-500' },
    { label: 'Pesan Masuk', value: stats.totalMessages, icon: MessageSquare, color: 'bg-purple-500' },
    { label: 'Belum Dibaca', value: stats.unreadMessages, icon: AlertCircle, color: 'bg-red-500' },
  ] : [];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold mb-6">Dashboard</h1>

      {!stats ? (
        <p className="text-neutral-light">Memuat statistik...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {cards.map((card) => (
            <div key={card.label} className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center mb-4`}>
                <card.icon size={22} className="text-white" />
              </div>
              <p className="text-3xl font-extrabold font-heading">{card.value}</p>
              <p className="text-sm text-neutral-light mt-1">{card.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border">
        <h2 className="font-heading text-lg font-bold mb-4">Selamat Datang di Admin Panel! 🐑</h2>
        <p className="text-neutral leading-relaxed">
          Gunakan menu di sidebar untuk mengelola konten website Lestari Farm. Anda bisa menambah produk, menulis artikel blog, mengelola testimoni, dan membaca pesan dari pelanggan.
        </p>
      </div>
    </div>
  );
}
