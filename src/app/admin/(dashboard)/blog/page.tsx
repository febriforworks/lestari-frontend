'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { adminApi } from '@/lib/api';

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: '', content: '', excerpt: '', category: 'umum', status: 'draft', thumbnailUrl: '' });

  const load = () => adminApi.getAllBlogPosts().then((r) => setPosts(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ title: '', content: '', excerpt: '', category: 'umum', status: 'draft', thumbnailUrl: '' }); setEditing(null); setShowForm(false); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) await adminApi.updateBlogPost(editing.id, form);
      else await adminApi.createBlogPost(form);
      resetForm();
      load();
    } catch (err: any) { alert(err.message); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold">Kelola Blog</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-5 py-2.5 bg-primary text-white rounded-lg font-medium flex items-center gap-2 text-sm hover:bg-primary-dark">
          <Plus size={18} /> Tulis Artikel
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={resetForm}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold">{editing ? 'Edit Artikel' : 'Tulis Artikel'}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Judul *</label>
                <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Kategori</label>
                  <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" placeholder="Contoh: edukasi" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none">
                    <option value="draft">Draft</option>
                    <option value="published">Publish</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Thumbnail URL</label>
                <input type="text" value={form.thumbnailUrl} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ringkasan (Excerpt)</label>
                <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Konten (HTML)</label>
                <textarea required rows={8} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none resize-none font-mono text-sm" placeholder="<p>Gunakan tag HTML untuk format text...</p>" />
              </div>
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
              <th className="px-4 py-3 font-semibold">Judul</th>
              <th className="px-4 py-3 font-semibold">Kategori</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {posts.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{p.title}</td>
                <td className="px-4 py-3 capitalize">{p.category}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${p.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => { setForm({ title: p.title, content: p.content, excerpt: p.excerpt || '', category: p.category || 'umum', status: p.status, thumbnailUrl: p.thumbnailUrl || '' }); setEditing(p); setShowForm(true); }} className="p-1.5 text-blue-600 mr-1"><Pencil size={16} /></button>
                  <button onClick={async () => { if (confirm('Hapus artikel?')) { await adminApi.deleteBlogPost(p.id); load(); } }} className="p-1.5 text-red-600"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
