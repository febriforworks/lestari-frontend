'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { adminApi, formatPrice } from '@/lib/api';

export default function AdminProdukPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', description: '', category: 'domba', priceMin: 0, priceMax: 0, imageUrl: '', weightRange: '', ageRange: '', isAvailable: true });

  const load = () => adminApi.getAllProducts().then((r) => setProducts(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ name: '', description: '', category: 'domba', priceMin: 0, priceMax: 0, imageUrl: '', weightRange: '', ageRange: '', isAvailable: true }); setEditing(null); setShowForm(false); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await adminApi.updateProduct(editing.id, form);
      } else {
        await adminApi.createProduct(form);
      }
      resetForm();
      load();
    } catch (err: any) { alert(err.message); }
  };

  const handleEdit = (p: any) => {
    setForm({ name: p.name, description: p.description, category: p.category, priceMin: p.priceMin, priceMax: p.priceMax || 0, imageUrl: p.imageUrl || '', weightRange: p.weightRange || '', ageRange: p.ageRange || '', isAvailable: p.isAvailable });
    setEditing(p);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus produk ini?')) return;
    await adminApi.deleteProduct(id).catch(() => {});
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold">Kelola Produk</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-5 py-2.5 bg-primary text-white rounded-lg font-medium flex items-center gap-2 hover:bg-primary-dark transition-colors text-sm">
          <Plus size={18} /> Tambah Produk
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => resetForm()}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold">{editing ? 'Edit Produk' : 'Tambah Produk'}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Produk *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Kategori *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none">
                  <option value="domba">Domba</option>
                  <option value="kambing">Kambing</option>
                  <option value="qurban">Qurban</option>
                  <option value="bibit">Bibit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Deskripsi</label>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Harga Min (Rp) *</label>
                  <input type="number" required value={form.priceMin} onChange={(e) => setForm({ ...form, priceMin: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Harga Max (Rp)</label>
                  <input type="number" value={form.priceMax} onChange={(e) => setForm({ ...form, priceMax: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Berat</label>
                  <input type="text" value={form.weightRange} onChange={(e) => setForm({ ...form, weightRange: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" placeholder="30-45 kg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Umur</label>
                  <input type="text" value={form.ageRange} onChange={(e) => setForm({ ...form, ageRange: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" placeholder="8-14 bulan" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL Gambar</label>
                <input type="text" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" placeholder="https://..." />
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} className="rounded" />
                <span className="text-sm">Tersedia</span>
              </label>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                  {editing ? 'Simpan Perubahan' : 'Tambah Produk'}
                </button>
                <button type="button" onClick={resetForm} className="px-6 py-2.5 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition-colors">Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-3 font-semibold">Nama</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold">Harga</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 capitalize">{p.category}</td>
                  <td className="px-4 py-3">{formatPrice(p.priceMin)}{p.priceMax ? ` - ${formatPrice(p.priceMax)}` : ''}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${p.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.isAvailable ? 'Tersedia' : 'Habis'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(p)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600 mr-1"><Pencil size={16} /></button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
