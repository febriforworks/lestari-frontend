'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { api } from '@/lib/api';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBlogPost(slug).then((r) => setPost(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center pt-20">Memuat...</div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center pt-20">Artikel tidak ditemukan.</div>;

  return (
    <>
      <section className="bg-gradient-hero text-white pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={18} /> Kembali ke Blog
          </Link>
          <span className="text-accent text-sm font-semibold uppercase">{post.category}</span>
          <h1 className="font-heading text-3xl lg:text-4xl font-extrabold mt-2">{post.title}</h1>
          <div className="flex items-center gap-6 mt-4 text-white/60 text-sm">
            <span className="flex items-center gap-2"><User size={14} /> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar size={14} /> {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}</span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <article className="prose-custom" dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </section>
    </>
  );
}
