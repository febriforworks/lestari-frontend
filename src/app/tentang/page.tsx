import type { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Leaf, Target, Users, MapPin } from 'lucide-react';

export const metadata: Metadata = { title: 'Tentang Kami' };

export default function TentangPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-accent text-sm font-medium rounded-full mb-4">Tentang Kami</span>
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold mb-4">Farmhaus Ternak Lestari</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Peternakan modern berbasis desa yang mengangkat potensi lokal dan bersinergi bersama masyarakat Desa Somokaton, Ngluwar, Magelang.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-80 lg:h-[400px] rounded-2xl overflow-hidden bg-accent-light flex items-center justify-center">
              <Image src="/logo-light.png" alt="Lestari Farm" width={200} height={200} className="object-contain opacity-50" />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold mb-6">Kisah Kami</h2>
              <div className="space-y-4 text-neutral leading-relaxed">
                <p>Farmhaus Ternak Lestari (Lestari Farm) lahir dari keinginan sederhana: membuktikan bahwa desa memiliki potensi luar biasa yang bisa dikembangkan melalui peternakan modern.</p>
                <p>Berlokasi di Desa Somokaton, Kecamatan Ngluwar, Kabupaten Magelang, Jawa Tengah — sebuah desa yang dikelilingi lahan hijau subur dan udara segar pegunungan — kami membangun peternakan domba dan kambing dengan pendekatan yang menggabungkan kearifan lokal dan metode modern.</p>
                <p>Kami percaya bahwa peternakan bukan hanya soal memelihara ternak, tetapi juga membangun ekosistem yang memberdayakan masyarakat sekitar dan menjaga kelestarian lingkungan.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <Target size={26} className="text-primary" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">Visi</h3>
              <p className="text-neutral leading-relaxed">Menjadi peternakan domba dan kambing terdepan di Jawa Tengah yang mengangkat potensi desa, memberdayakan masyarakat lokal, dan berkontribusi pada ketahanan pangan nasional.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <Heart size={26} className="text-primary" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4">Misi</h3>
              <ul className="text-neutral leading-relaxed space-y-3">
                <li className="flex items-start gap-2"><Leaf size={16} className="text-success mt-1 flex-shrink-0" /> Menyediakan ternak domba & kambing berkualitas dengan harga yang transparan.</li>
                <li className="flex items-start gap-2"><Users size={16} className="text-success mt-1 flex-shrink-0" /> Bermitra dengan masyarakat desa untuk menciptakan lapangan kerja lokal.</li>
                <li className="flex items-start gap-2"><MapPin size={16} className="text-success mt-1 flex-shrink-0" /> Menerapkan peternakan ramah lingkungan dengan konsep integrated farming.</li>
                <li className="flex items-start gap-2"><Heart size={16} className="text-success mt-1 flex-shrink-0" /> Mendampingi peternak pemula hingga mandiri melalui edukasi dan konsultasi.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold mb-8">Lokasi Kami</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0!2d110.3!3d-7.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzYnMDAuMCJTIDExMMKwMTgnMDAuMCJF!5e0!3m2!1sid!2sid!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-4 text-neutral">Somokaton RT 04, RW 01, Somokaton, Ngluwar, Magelang, Jawa Tengah</p>
        </div>
      </section>
    </>
  );
}
