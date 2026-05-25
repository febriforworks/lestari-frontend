'use client';

import { useEffect, useState } from 'react';
import { Trash2, CheckCircle2 } from 'lucide-react';
import { adminApi } from '@/lib/api';

export default function AdminPesanPage() {
  const [messages, setMessages] = useState<any[]>([]);

  const load = () => adminApi.getMessages().then((r) => setMessages(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleMarkRead = async (id: string) => {
    await adminApi.markMessageRead(id).catch(() => {});
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus pesan ini?')) return;
    await adminApi.deleteMessage(id).catch(() => {});
    load();
  };

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold mb-6">Pesan Masuk</h1>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Nama / Kontak</th>
              <th className="px-4 py-3 font-semibold">Pesan</th>
              <th className="px-4 py-3 font-semibold">Waktu</th>
              <th className="px-4 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {messages.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-neutral-light">Tidak ada pesan.</td></tr>
            )}
            {messages.map((m) => (
              <tr key={m.id} className={`hover:bg-gray-50 ${!m.isRead ? 'bg-blue-50/50' : ''}`}>
                <td className="px-4 py-4 align-top">
                  <p className={`font-medium ${!m.isRead ? 'text-black' : 'text-neutral'}`}>{m.name}</p>
                  <p className="text-xs text-neutral-light mt-1">{m.email}</p>
                  {m.phone && <p className="text-xs text-neutral-light">{m.phone}</p>}
                </td>
                <td className="px-4 py-4 align-top">
                  <p className={!m.isRead ? 'font-medium' : 'text-neutral'}>{m.message}</p>
                </td>
                <td className="px-4 py-4 align-top text-neutral-light text-xs whitespace-nowrap">
                  {new Date(m.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                </td>
                <td className="px-4 py-4 align-top text-right whitespace-nowrap">
                  {!m.isRead && (
                    <button onClick={() => handleMarkRead(m.id)} className="p-1.5 text-green-600 mr-1" title="Tandai sudah dibaca">
                      <CheckCircle2 size={16} />
                    </button>
                  )}
                  <button onClick={() => handleDelete(m.id)} className="p-1.5 text-red-600" title="Hapus pesan">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
