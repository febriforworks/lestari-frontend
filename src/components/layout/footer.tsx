import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14">
                <Image
                  src="/logo-dark.png"
                  alt="Lestari Farm Logo"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold">Lestari Farm</h3>
                <p className="text-sm text-white/60">Farmhaus Ternak Lestari</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Peternakan domba & kambing modern berbasis desa. Mengangkat potensi lokal
              dan bersinergi bersama masyarakat untuk membangun peternakan berkelanjutan.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors font-bold text-sm">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors font-bold text-sm">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors font-bold text-sm">
                YT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-accent">Menu</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Beranda' },
                { href: '/tentang', label: 'Tentang Kami' },
                { href: '/produk', label: 'Produk' },
                { href: '/blog', label: 'Blog' },
                { href: '/galeri', label: 'Galeri' },
                { href: '/kontak', label: 'Kontak' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-accent">Produk Kami</h4>
            <ul className="space-y-3">
              {[
                { href: '/produk?category=domba', label: 'Domba' },
                { href: '/produk?category=kambing', label: 'Kambing' },
                { href: '/produk?category=qurban', label: 'Qurban' },
                { href: '/produk?category=bibit', label: 'Bibit Ternak' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-accent">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  Somokaton RT 04, RW 01, Somokaton, Ngluwar, Magelang, Jawa Tengah
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a href="https://wa.me/6287839493744" className="text-white/70 hover:text-accent text-sm transition-colors">
                  087-8394-93744
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a href="mailto:info@lestarifarm.com" className="text-white/70 hover:text-accent text-sm transition-colors">
                  info@lestarifarm.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-accent flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  Senin - Sabtu: 08:00 - 17:00 WIB
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Farmhaus Ternak Lestari. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/admin/login" className="text-white/30 hover:text-white/50 text-xs transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
