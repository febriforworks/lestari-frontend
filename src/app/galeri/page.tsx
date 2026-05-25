'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { api } from '@/lib/api';

export default function GaleriPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getGallery().then((r) => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="bg-gradient-hero text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold mb-4">Galeri</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Dokumentasi kegiatan dan koleksi ternak Lestari Farm.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {loading ? (
            <div className="text-center py-20 text-neutral-light">Memuat galeri...</div>
          ) : items.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">📸</span>
              <p className="text-neutral-light text-lg">Galeri masih kosong. Foto-foto akan segera hadir!</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="break-inside-avoid rounded-2xl overflow-hidden group relative">
                  <Image src={item.imageUrl} alt={item.title || 'Galeri Lestari Farm'} width={600} height={400} className="w-full h-auto group-hover:scale-105 transition-transform duration-500" />
                  {item.title && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white text-sm font-medium">{item.title}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
