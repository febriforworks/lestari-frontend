'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Shield, Heart, MapPin, Users, Star, ChevronLeft, ChevronRight, Leaf, Target, Handshake } from 'lucide-react';
import { api, formatPrice, getWhatsAppUrl } from '@/lib/api';

/* ============================================================
   Animation Variants
   ============================================================ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ============================================================
   Page Component
   ============================================================ */
export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);

  useEffect(() => {
    api.getProducts({ limit: 4 }).then((r) => setProducts(r.data)).catch(() => { });
    api.getTestimonials().then((r) => setTestimonials(r.data)).catch(() => { });
    api.getBlogPosts({ limit: 3 }).then((r) => setBlogs(r.data)).catch(() => { });
  }, []);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 bg-white/10 text-accent text-sm font-medium rounded-full mb-6 backdrop-blur-sm border border-white/10">
              🐑 Peternakan Modern Berbasis Desa
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Farmhaus Ternak{' '}
              <span className="text-accent">Lestari</span>
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              Mengangkat potensi lokal desa melalui peternakan domba & kambing modern.
              Bersinergi bersama masyarakat untuk membangun peternakan yang berkelanjutan
              di Desa Somokaton, Ngluwar, Magelang.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={getWhatsAppUrl('Halo Lestari Farm, saya tertarik dengan produk ternak Anda.')}
                target="_blank"
                className="px-8 py-3.5 bg-accent text-neutral-dark font-bold rounded-full hover:bg-accent-dark transition-all duration-300 hover:shadow-xl hover:shadow-accent/20 active:scale-95"
              >
                Hubungi Kami
              </Link>
              <Link
                href="/produk"
                className="px-8 py-3.5 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
              >
                Lihat Produk <ArrowRight size={18} />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { num: '100+', label: 'Ternak Terjual' },
                { num: '50+', label: 'Pelanggan Puas' },
                { num: '5+', label: 'Tahun Pengalaman' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-extrabold text-accent font-heading">{s.num}</p>
                  <p className="text-sm text-white/60">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-[450px] h-[450px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
              <Image src="/banner.jpg" alt="Lestari Farm" width={280} height={280} className="object-contain animate-float" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ TENTANG SINGKAT ============ */}
      <Section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <div className="relative h-80 lg:h-[420px] rounded-2xl overflow-hidden bg-accent-light flex items-center justify-center">
                <Image src="/logo-light.png" alt="Lestari Farm" width={240} height={240} className="object-contain opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Tentang Kami</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-neutral-dark mt-2 mb-6">
                Peternakan Modern,{' '}
                <span className="text-gradient">Semangat Desa</span>
              </h2>
              <p className="text-neutral leading-relaxed mb-4">
                Lestari Farm berdiri di Desa Somokaton, Kecamatan Ngluwar, Kabupaten Magelang — sebuah desa dengan
                potensi alam yang luar biasa. Kami percaya bahwa peternakan modern dan kearifan lokal bisa berjalan
                beriringan untuk menciptakan usaha yang berkelanjutan.
              </p>
              <p className="text-neutral leading-relaxed mb-8">
                Dengan fokus pada domba dan kambing, kami menyediakan ternak berkualitas mulai dari bibit unggul,
                ternak siap jual, hingga paket qurban. Seluruh proses dilakukan dengan standar kesehatan dan
                pengelolaan yang baik.
              </p>
              <Link href="/tentang" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Selengkapnya <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ============ KEUNGGULAN ============ */}
      <Section className="section-padding bg-gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={fadeUp}>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Mengapa Kami</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-neutral-dark mt-2 mb-4">
              Keunggulan Lestari Farm
            </h2>
            <p className="text-neutral max-w-2xl mx-auto mb-12">
              Kami berkomitmen memberikan produk dan layanan terbaik untuk para peternak dan pelanggan.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Ternak Sehat & Berkualitas', desc: 'Semua ternak mendapatkan perawatan rutin, vaksinasi, dan pakan berkualitas untuk menjamin kesehatan optimal.' },
              { icon: Handshake, title: 'Harga Transparan', desc: 'Harga jelas tanpa biaya tersembunyi. Kami percaya transparansi adalah kunci kepercayaan pelanggan.' },
              { icon: MapPin, title: 'Lokasi Strategis', desc: 'Terletak di Desa Somokaton, Ngluwar, Magelang — mudah diakses dan dikelilingi alam yang asri.' },
              { icon: Users, title: 'Pendampingan Peternak', desc: 'Kami tidak hanya menjual, tapi juga mendampingi Anda dalam memulai dan mengembangkan peternakan.' },
              { icon: Leaf, title: 'Ramah Lingkungan', desc: 'Menerapkan konsep integrated farming — limbah ternak diolah menjadi pupuk organik untuk pertanian.' },
              { icon: Target, title: 'Sinergi Desa', desc: 'Bermitra dengan masyarakat lokal untuk menciptakan ekosistem ekonomi yang saling menguntungkan.' },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border border-transparent hover:border-accent/30"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon size={26} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-neutral text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ============ PRODUK UNGGULAN ============ */}
      <Section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Katalog</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-neutral-dark mt-2 mb-4">Produk Unggulan</h2>
            <p className="text-neutral max-w-2xl mx-auto">Ternak pilihan dengan kualitas terbaik dari peternakan kami.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <motion.div key={product.id} variants={fadeUp}>
                <Link href={`/produk/${product.slug}`} className="block bg-surface rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300 border border-transparent hover:border-accent/30">
                  <div className="h-48 bg-accent-light flex items-center justify-center relative overflow-hidden">
                    {product.imageUrl ? (
                      <Image src={product.imageUrl} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="text-5xl">🐑</span>
                    )}
                    <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full capitalize">{product.category}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="text-sm text-neutral-light mb-2">{product.weightRange} · {product.ageRange}</p>
                    <p className="text-primary font-bold">
                      {formatPrice(product.priceMin)}
                      {product.priceMax ? ` - ${formatPrice(product.priceMax)}` : ''}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="text-center mt-10">
            <Link href="/produk" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all hover:shadow-lg active:scale-95">
              Lihat Semua Produk <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ============ TESTIMONI ============ */}
      {testimonials.length > 0 && (
        <Section className="section-padding bg-gradient-hero text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div variants={fadeUp}>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">Testimoni</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-2 mb-12">Apa Kata Mereka?</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((t) => (
                <motion.div key={t.id} variants={fadeUp} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-left border border-white/10">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">&ldquo;{t.message}&rdquo;</p>
                  <p className="font-semibold text-accent">{t.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ============ BLOG PREVIEW ============ */}
      {blogs.length > 0 && (
        <Section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Blog</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-neutral-dark mt-2 mb-4">Artikel Terbaru</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {blogs.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>
                  <Link href={`/blog/${post.slug}`} className="block bg-surface rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="h-48 bg-accent-light flex items-center justify-center">
                      {post.thumbnailUrl ? (
                        <Image src={post.thumbnailUrl} alt={post.title} fill className="object-cover" />
                      ) : (
                        <span className="text-4xl">📝</span>
                      )}
                    </div>
                    <div className="p-6">
                      <span className="text-xs text-primary font-semibold uppercase">{post.category}</span>
                      <h3 className="font-heading font-bold text-lg mt-1 mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-neutral line-clamp-3">{post.excerpt}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="text-center mt-10">
              <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Lihat Semua Artikel <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </Section>
      )}

      {/* ============ CTA ============ */}
      <Section className="section-padding bg-accent-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div variants={fadeUp}>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-neutral-dark mb-6">
              Siap Memulai Perjalanan Beternak Anda?
            </h2>
            <p className="text-neutral text-lg mb-8 max-w-2xl mx-auto">
              Konsultasikan kebutuhan ternak Anda langsung dengan tim kami. Kami siap membantu Anda
              memilih domba atau kambing terbaik sesuai kebutuhan.
            </p>
            <Link
              href={getWhatsAppUrl('Halo Lestari Farm, saya ingin berkonsultasi tentang peternakan.')}
              target="_blank"
              className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-white text-lg font-bold rounded-full hover:bg-primary-dark transition-all duration-300 hover:shadow-2xl hover:shadow-primary/25 active:scale-95"
            >
              Chat via WhatsApp <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
