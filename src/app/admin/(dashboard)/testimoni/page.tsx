'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { adminApi } from '@/lib/api';

export default function AdminTestimoniPage() {
  const [items, setItems] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', message: '', rating: 5, isVisible: true });

  const load = () => adminApi.getAllTestimonials().then((r) => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ name: '', message: '', rating: 5, isVisible: true }); setEditing(null); setShowForm(false); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) await adminApi.updateTestimonial(editing.id, form);
      else await adminApi.createTestimonial(form);
      resetForm();
      load();
    } catch (err: any) { alert(err.message); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold">Kelola Testimoni</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-5 py-2.5 bg-primary text-white rounded-lg font-medium flex items-center gap-2 text-sm hover:bg-primary-dark">
          <Plus size={18} /> Tambah Testimoni
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={resetForm}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold">{editing ? 'Edit Testimoni' : 'Tambah Testimoni'}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nama *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Rating (1-5)</label>
                <input type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pesan *</label>
                <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none resize-none" />
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.isVisible} onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} className="rounded" />
                <span className="text-sm">Tampilkan di website</span>
              </label>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium">Simpan</button>
                <button type="button" onClick={resetForm} className="px-6 py-2.5 bg-gray-100 rounded-lg font-medium">Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Nama</th>
              <th className="px-4 py-3 font-semibold">Rating</th>
              <th className="px-4 py-3 font-semibold">Pesan</th>
              <th className="px-4 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{t.name}</td>
                <td className="px-4 py-3">{'⭐'.repeat(t.rating)}</td>
                <td className="px-4 py-3 text-neutral-light line-clamp-2">{t.message}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => { setForm({ name: t.name, message: t.message, rating: t.rating, isVisible: t.isVisible }); setEditing(t); setShowForm(true); }} className="p-1.5 text-blue-600 mr-1"><Pencil size={16} /></button>
                  <button onClick={async () => { if (confirm('Hapus testimoni?')) { await adminApi.deleteTestimonial(t.id); load(); } }} className="p-1.5 text-red-600"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
