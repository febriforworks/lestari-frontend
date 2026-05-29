'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { api, formatPrice } from '@/lib/api';

const categories = [
  { value: '', label: 'Semua' },
  { value: 'domba', label: 'Domba' },
  { value: 'kambing', label: 'Kambing' },
  { value: 'qurban', label: 'Qurban' },
  { value: 'bibit', label: 'Bibit' },
];

function ProdukContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    setLoading(true);
    api.getProducts({ limit: 20, category: activeCategory || undefined })
      .then((r) => setProducts(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [activeCategory]);

  return (
    <>
      <section className="bg-gradient-hero text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold mb-4">Katalog Produk</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Pilih ternak berkualitas sesuai kebutuhan Anda.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat.value
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-surface text-neutral hover:bg-accent-light hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-20 text-neutral-light">Memuat produk...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-neutral-light">Belum ada produk untuk kategori ini.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((p) => (
                <Link key={p.id} href={`/produk/${p.slug}`} className="block bg-surface rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300 border border-transparent hover:border-accent/30">
                  <div className="h-52 bg-accent-light flex items-center justify-center relative overflow-hidden">
                    {p.imageUrl ? (
                      <Image src={p.imageUrl} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="text-6xl">{p.category === 'kambing' ? '🐐' : '🐑'}</span>
                    )}
                    <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full capitalize">{p.category}</span>
                    {p.isAvailable && <span className="absolute top-3 right-3 px-3 py-1 bg-success text-white text-xs font-semibold rounded-full">Tersedia</span>}
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors">{p.name}</h3>
                    <p className="text-sm text-neutral-light mb-1">{p.weightRange} · {p.ageRange}</p>
                    <p className="text-sm text-neutral line-clamp-2 mb-3">{p.description}</p>
                    <p className="text-primary font-bold text-lg">
                      {formatPrice(p.priceMin)}{p.priceMax ? ` - ${formatPrice(p.priceMax)}` : ''}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function ProdukPage() {
  return (
    <Suspense fallback={<div className="text-center py-32 text-neutral">Memuat halaman produk...</div>}>
      <ProdukContent />
    </Suspense>
  );
}
