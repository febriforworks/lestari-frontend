'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { adminApi, formatPrice } from '@/lib/api';

const categories = {
  income: [
    { value: 'penjualan_ternak', label: 'Penjualan Ternak' },
    { value: 'penjualan_bibit', label: 'Penjualan Bibit' },
    { value: 'penjualan_qurban', label: 'Penjualan Qurban' },
    { value: 'produk_sampingan', label: 'Produk Sampingan' },
    { value: 'pemasukan_lainnya', label: 'Pemasukan Lainnya' },
  ],
  expense: [
    { value: 'pakan', label: 'Pakan' },
    { value: 'kesehatan', label: 'Kesehatan (Obat/Vitamin)' },
    { value: 'operasional', label: 'Operasional' },
    { value: 'pembelian_bibit', label: 'Pembelian Bibit' },
    { value: 'gaji', label: 'Gaji / Upah' },
    { value: 'pengeluaran_lainnya', label: 'Pengeluaran Lainnya' },
  ]
};

export default function KeuanganPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  
  const currentDate = new Date();
  const [filterMonth, setFilterMonth] = useState((currentDate.getMonth() + 1).toString());
  const [filterYear, setFilterYear] = useState(currentDate.getFullYear().toString());
  const [filterType, setFilterType] = useState(''); // '' means all

  const [form, setForm] = useState({
    type: 'income',
    category: 'penjualan_ternak',
    amount: 0,
    description: '',
    date: new Date().toISOString().substring(0, 10),
  });

  const loadData = () => {
    const params = {
      month: filterMonth || undefined,
      year: filterYear || undefined,
      type: filterType || undefined,
      limit: 100 // load up to 100 for simplicity
    };
    adminApi.getTransactions(params).then((r) => setTransactions(r.data)).catch(() => {});
    adminApi.getTransactionSummary({ month: filterMonth, year: filterYear }).then((r) => setSummary(r.data)).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, [filterMonth, filterYear, filterType]);

  const resetForm = () => {
    setForm({
      type: 'income',
      category: 'penjualan_ternak',
      amount: 0,
      description: '',
      date: new Date().toISOString().substring(0, 10),
    });
    setEditing(null);
    setShowForm(false);
  };

  const handleTypeChange = (newType: string) => {
    setForm({
      ...form,
      type: newType,
      category: newType === 'income' ? 'penjualan_ternak' : 'pakan'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        date: new Date(form.date).toISOString()
      };
      
      if (editing) {
        await adminApi.updateTransaction(editing.id, payload);
      } else {
        await adminApi.createTransaction(payload);
      }
      resetForm();
      loadData();
    } catch (err: any) { alert(err.message); }
  };

  const handleEdit = (t: any) => {
    setForm({
      type: t.type,
      category: t.category,
      amount: t.amount,
      description: t.description,
      date: new Date(t.date).toISOString().substring(0, 10),
    });
    setEditing(t);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus transaksi ini?')) return;
    await adminApi.deleteTransaction(id).catch(() => {});
    loadData();
  };

  const getCategoryLabel = (type: string, val: string) => {
    const list = type === 'income' ? categories.income : categories.expense;
    return list.find(c => c.value === val)?.label || val;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold">Arus Kas (Keuangan)</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="px-5 py-2.5 bg-primary text-white rounded-lg font-medium flex items-center gap-2 hover:bg-primary-dark transition-colors text-sm">
          <Plus size={18} /> Catat Transaksi
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
              <TrendingUp size={20} />
            </div>
            <p className="text-sm font-medium text-neutral-light">Pemasukan</p>
          </div>
          <p className="text-2xl font-bold text-neutral-dark">{formatPrice(summary.totalIncome)}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
              <TrendingDown size={20} />
            </div>
            <p className="text-sm font-medium text-neutral-light">Pengeluaran</p>
          </div>
          <p className="text-2xl font-bold text-neutral-dark">{formatPrice(summary.totalExpense)}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <DollarSign size={20} />
            </div>
            <p className="text-sm font-medium text-neutral-light">Saldo Bersih</p>
          </div>
          <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            {formatPrice(summary.balance)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border">
        <div>
          <label className="block text-xs font-medium text-neutral-light mb-1">Bulan</label>
          <select value={filterMonth} onChange={e => setFilterMonth(e.target.value)} className="px-3 py-2 border rounded-lg text-sm outline-none focus:border-primary">
            <option value="">Semua Bulan</option>
            {Array.from({length: 12}, (_, i) => i + 1).map(m => (
              <option key={m} value={m}>{new Date(2000, m - 1).toLocaleString('id-ID', { month: 'long' })}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-neutral-light mb-1">Tahun</label>
          <select value={filterYear} onChange={e => setFilterYear(e.target.value)} className="px-3 py-2 border rounded-lg text-sm outline-none focus:border-primary">
            <option value="">Semua Tahun</option>
            {[2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-neutral-light mb-1">Tipe</label>
          <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-3 py-2 border rounded-lg text-sm outline-none focus:border-primary">
            <option value="">Semua Tipe</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => resetForm()}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold">{editing ? 'Edit Transaksi' : 'Catat Transaksi'}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-4">
                <label className="flex-1 cursor-pointer">
                  <div className={`text-center py-3 rounded-lg border-2 font-medium transition-all ${form.type === 'income' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`} onClick={() => handleTypeChange('income')}>
                    Uang Masuk
                  </div>
                </label>
                <label className="flex-1 cursor-pointer">
                  <div className={`text-center py-3 rounded-lg border-2 font-medium transition-all ${form.type === 'expense' ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`} onClick={() => handleTypeChange('expense')}>
                    Uang Keluar
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Tanggal</label>
                <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Kategori *</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none">
                  {(form.type === 'income' ? categories.income : categories.expense).map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Nominal (Rp) *</label>
                <input type="number" required min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Keterangan</label>
                <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border focus:border-primary outline-none resize-none" placeholder="Detail transaksi..." />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                  {editing ? 'Simpan Perubahan' : 'Catat'}
                </button>
                <button type="button" onClick={resetForm} className="px-6 py-2.5 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition-colors">Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left border-b">
              <tr>
                <th className="px-4 py-3 font-semibold">Tanggal</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold">Keterangan</th>
                <th className="px-4 py-3 font-semibold">Pemasukan</th>
                <th className="px-4 py-3 font-semibold">Pengeluaran</th>
                <th className="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-neutral-light">Tidak ada transaksi ditemukan.</td>
                </tr>
              ) : transactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{new Date(t.date).toLocaleDateString('id-ID')}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {getCategoryLabel(t.type, t.category)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral">{t.description}</td>
                  <td className="px-4 py-3 text-green-600 font-medium">
                    {t.type === 'income' ? formatPrice(t.amount) : '-'}
                  </td>
                  <td className="px-4 py-3 text-red-600 font-medium">
                    {t.type === 'expense' ? formatPrice(t.amount) : '-'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleEdit(t)} className="p-1.5 hover:bg-blue-50 rounded text-blue-600 mr-1"><Pencil size={16} /></button>
                    <button onClick={() => handleDelete(t.id)} className="p-1.5 hover:bg-red-50 rounded text-red-600"><Trash2 size={16} /></button>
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
