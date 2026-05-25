'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { api } from '@/lib/api';

export default function KontakPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message);
    }
  };

  return (
    <>
      <section className="bg-gradient-hero text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold mb-4">Hubungi Kami</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Ada pertanyaan atau ingin berkonsultasi? Jangan ragu untuk menghubungi kami.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">Kirim Pesan</h2>
              {status === 'success' ? (
                <div className="bg-success/10 text-success p-8 rounded-2xl text-center">
                  <CheckCircle size={48} className="mx-auto mb-4" />
                  <p className="font-semibold text-lg">Pesan Terkirim!</p>
                  <p className="text-sm mt-2">Terima kasih, kami akan segera menghubungi Anda.</p>
                  <button onClick={() => setStatus('idle')} className="mt-4 text-sm underline">Kirim pesan lagi</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Nama Lengkap *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Nama Anda" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Email *</label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="email@contoh.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">No. Telepon</label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="08xxxxxxxxxx" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Pesan *</label>
                    <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" placeholder="Tulis pesan Anda..." />
                  </div>
                  {status === 'error' && <p className="text-danger text-sm">{errorMsg}</p>}
                  <button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-60">
                    <Send size={18} /> {status === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-2xl font-bold mb-6">Informasi Kontak</h2>
              <div className="space-y-6 mb-10">
                {[
                  { icon: MapPin, label: 'Alamat', value: 'Somokaton RT 04, RW 01, Somokaton, Ngluwar, Magelang, Jawa Tengah' },
                  { icon: Phone, label: 'WhatsApp', value: '087-8394-93744', href: 'https://wa.me/6287839493744' },
                  { icon: Mail, label: 'Email', value: 'info@lestarifarm.com', href: 'mailto:info@lestarifarm.com' },
                  { icon: Clock, label: 'Jam Operasional', value: 'Senin - Sabtu: 08:00 - 17:00 WIB' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-4 bg-surface rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon size={22} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-light">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target="_blank" className="font-semibold text-neutral-dark hover:text-primary transition-colors">{item.value}</a>
                      ) : (
                        <p className="font-semibold text-neutral-dark">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl overflow-hidden h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0!2d110.3!3d-7.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzYnMDAuMCJTIDExMMKwMTgnMDAuMCJF!5e0!3m2!1sid!2sid!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
