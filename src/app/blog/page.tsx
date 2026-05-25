'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { api } from '@/lib/api';

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBlogPosts({ limit: 12 }).then((r) => setPosts(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="bg-gradient-hero text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold mb-4">Blog & Artikel</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Insight, tips, dan panduan seputar peternakan domba & kambing.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {loading ? (
            <div className="text-center py-20 text-neutral-light">Memuat artikel...</div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 text-neutral-light">Belum ada artikel yang dipublikasikan.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="block bg-surface rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="h-52 bg-accent-light flex items-center justify-center relative">
                    {post.thumbnailUrl ? (
                      <Image src={post.thumbnailUrl} alt={post.title} fill className="object-cover" />
                    ) : (
                      <span className="text-5xl">📝</span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-primary font-semibold uppercase">{post.category}</span>
                      <span className="text-xs text-neutral-light">
                        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-neutral line-clamp-3">{post.excerpt}</p>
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
