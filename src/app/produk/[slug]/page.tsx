'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, MessageCircle, Scale, Calendar } from 'lucide-react';
import { api, formatPrice, getWhatsAppUrl } from '@/lib/api';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProduct(slug).then((r) => setProduct(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-20">Memuat...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center pt-20">Produk tidak ditemukan.</div>;

  return (
    <>
      <section className="bg-gradient-hero text-white pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/produk" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={18} /> Kembali ke Katalog
          </Link>
          <h1 className="font-heading text-3xl lg:text-4xl font-extrabold">{product.name}</h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="h-80 lg:h-[450px] rounded-2xl bg-accent-light flex items-center justify-center overflow-hidden relative">
              {product.imageUrl ? (
                <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
              ) : (
                <span className="text-8xl">{product.category === 'kambing' ? '🐐' : '🐑'}</span>
              )}
            </div>

            <div>
              <span className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full capitalize">{product.category}</span>
              <h2 className="font-heading text-3xl font-bold mt-4 mb-2">{product.name}</h2>
              <p className="text-3xl font-extrabold text-primary mb-6">
                {formatPrice(product.priceMin)}{product.priceMax ? ` - ${formatPrice(product.priceMax)}` : ''}
              </p>

              <div className="flex gap-6 mb-6">
                {product.weightRange && (
                  <div className="flex items-center gap-2 text-neutral"><Scale size={18} className="text-primary" /> {product.weightRange}</div>
                )}
                {product.ageRange && (
                  <div className="flex items-center gap-2 text-neutral"><Calendar size={18} className="text-primary" /> {product.ageRange}</div>
                )}
              </div>

              <p className="text-neutral leading-relaxed mb-8">{product.description}</p>

              <Link
                href={getWhatsAppUrl(`Halo Lestari Farm, saya tertarik dengan ${product.name}. Apakah masih tersedia?`)}
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-all hover:shadow-xl active:scale-95"
              >
                <MessageCircle size={20} /> Pesan via WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
