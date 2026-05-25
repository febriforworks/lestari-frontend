'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/api';

export default function WhatsAppFloat() {
  return (
    <Link
      href={getWhatsAppUrl('Halo Lestari Farm, saya ingin bertanya tentang produk ternak.')}
      target="_blank"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white pl-5 pr-6 py-3 rounded-full shadow-2xl shadow-green-500/30 transition-all duration-300 hover:scale-105 hover:shadow-green-500/40 animate-pulse-glow group"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle size={22} className="group-hover:rotate-12 transition-transform" />
      <span className="text-sm font-semibold hidden sm:inline">Chat WhatsApp</span>
    </Link>
  );
}
