'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutDashboard, Package, FileText, Star, MessageSquare, Image as ImageIcon, Settings, LogOut, Menu, X, Home, DollarSign } from 'lucide-react';
import { api } from '@/lib/api';

const sidebarLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/keuangan', label: 'Keuangan', icon: DollarSign },
  { href: '/admin/produk', label: 'Produk', icon: Package },
  { href: '/admin/blog', label: 'Blog', icon: FileText },
  { href: '/admin/testimoni', label: 'Testimoni', icon: Star },
  { href: '/admin/pesan', label: 'Pesan', icon: MessageSquare },
];

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('lestari_token');
    if (!token) { router.push('/admin/login'); return; }
    const stored = localStorage.getItem('lestari_user');
    if (stored) setUser(JSON.parse(stored));
    // Validate token
    api.getMe().catch(() => { localStorage.removeItem('lestari_token'); router.push('/admin/login'); });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('lestari_token');
    localStorage.removeItem('lestari_user');
    router.push('/admin/login');
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b flex items-center gap-3">
          <div className="relative w-10 h-10">
            <Image src="/logo-light.png" alt="Logo" fill className="object-contain" />
          </div>
          <div>
            <p className="font-heading font-bold text-sm">Lestari Farm</p>
            <p className="text-xs text-neutral-light">Admin Panel</p>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {sidebarLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${pathname === link.href ? 'bg-primary text-white' : 'text-neutral hover:bg-gray-100'}`}>
              <link.icon size={18} /> {link.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t space-y-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-neutral hover:bg-gray-100 transition-colors">
            <Home size={18} /> Lihat Website
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-danger hover:bg-red-50 transition-colors">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b px-4 sm:px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
            <Menu size={20} />
          </button>
          <div />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <span className="text-sm font-medium hidden sm:block">{user?.name}</span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
