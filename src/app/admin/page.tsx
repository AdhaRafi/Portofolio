'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getFirebaseDb } from '@/lib/firebase';
import { ref, onValue, remove, update } from 'firebase/database';
import { INITIAL_TESTIMONIALS, TestimonialItem } from '@/data/testimonials';
import { ArrowLeft, CheckCircle2, Lock, LogOut, ShieldAlert, Star, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'approved' | 'pending'>('all');

  const VALID_PASSWORDS = ['rafikuy2026', 'Rafikuy2026', 'adha2026', 'Adha2026', '2026', 'admin123'];

  useEffect(() => {
    // Check session
    const isAuth = sessionStorage.getItem('rafikuy_admin_auth');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const STORAGE_KEY = 'rafikuy_testimonials_list';
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setTestimonials(JSON.parse(stored));
      } else {
        setTestimonials(INITIAL_TESTIMONIALS);
      }
    } catch (e) {}

    // Attach Firebase listener
    try {
      const db = getFirebaseDb();
      if (db) {
        const testiRef = ref(db, 'testimonials_messages');
        const unsubscribe = onValue(testiRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            const list: TestimonialItem[] = Object.keys(data).map((key) => ({
              id: key,
              ...data[key],
            }));
            list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
            setTestimonials(list);
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            } catch (e) {}
          }
        });
        return () => unsubscribe();
      }
    } catch (err) {
      console.warn("Admin offline listener warning:", err);
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (VALID_PASSWORDS.includes(password.trim())) {
      setIsAuthenticated(true);
      sessionStorage.setItem('rafikuy_admin_auth', 'true');
      setErrorMsg('');
    } else {
      setErrorMsg('Password salah! Silakan coba lagi.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('rafikuy_admin_auth');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah kamu yakin ingin menghapus ulasan ini?')) return;

    // Delete from Firebase
    try {
      const db = getFirebaseDb();
      if (db) {
        const itemRef = ref(db, `testimonials_messages/${id}`);
        await remove(itemRef);
      }
    } catch (err) {
      console.warn("Delete error:", err);
    }

    // Delete from local
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);
    try {
      localStorage.setItem('rafikuy_testimonials_list', JSON.stringify(updated));
    } catch (e) {}
  };

  const handleToggleApprove = async (id: string, currentStatus?: boolean) => {
    const newStatus = !currentStatus;

    // Update in Firebase
    try {
      const db = getFirebaseDb();
      if (db) {
        const itemRef = ref(db, `testimonials_messages/${id}`);
        await update(itemRef, { approved: newStatus });
      }
    } catch (err) {
      console.warn("Update status error:", err);
    }

    // Update in local
    const updated = testimonials.map((t) => (t.id === id ? { ...t, approved: newStatus } : t));
    setTestimonials(updated);
    try {
      localStorage.setItem('rafikuy_testimonials_list', JSON.stringify(updated));
    } catch (e) {}
  };

  const filtered =
    filter === 'all'
      ? testimonials
      : filter === 'approved'
      ? testimonials.filter((t) => t.approved !== false)
      : testimonials.filter((t) => t.approved === false);

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-[#09090c] text-white">
        <div className="w-full max-w-md p-8 rounded-3xl bg-neutral-900 border border-white/10 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 mb-3 border border-amber-500/20">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-serif font-bold tracking-tight">Admin Console</h1>
            <p className="text-xs font-mono text-neutral-400 mt-1">
              RafiKuy • Moderasi & Manajemen Testimoni
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                Password Admin
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Masukkan password admin..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-neutral-950 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <Lock className="w-4 h-4 absolute right-4 top-3.5 text-neutral-500" />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-400 font-mono text-center">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-medium text-sm font-mono transition-all shadow-md"
            >
              Masuk Console
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Website Portfolio</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#09090c] text-white p-6 sm:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <img
                src="/assets/images/tree-logo.png"
                alt=""
                aria-hidden="true"
                className="w-5 h-5 object-contain invert"
              />
              <h1 className="text-2xl font-serif font-bold">RafiKuy Admin Console</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Live Sync
              </span>
            </div>
            <p className="text-xs font-mono text-neutral-400 mt-1">
              Panel kontrol ulasan & pesan masuk website portfolio
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono border border-white/10 hover:bg-white/5 text-neutral-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Lihat Website</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10">
            <span className="text-xs font-mono text-neutral-400 uppercase">Total Testimoni</span>
            <div className="text-3xl font-serif font-bold text-white mt-1">
              {testimonials.length}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10">
            <span className="text-xs font-mono text-neutral-400 uppercase">Status Moderasi</span>
            <div className="text-3xl font-serif font-bold text-emerald-400 mt-1">
              {testimonials.filter((t) => t.approved !== false).length} Disetujui
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-neutral-900 border border-white/10">
            <span className="text-xs font-mono text-neutral-400 uppercase">Rata-rata Rating</span>
            <div className="text-3xl font-serif font-bold text-amber-400 mt-1 flex items-center gap-1">
              <Star className="w-6 h-6 fill-amber-400" />
              <span>
                {testimonials.length > 0
                  ? (testimonials.reduce((a, b) => a + (b.rating || 5), 0) / testimonials.length).toFixed(1)
                  : '5.0'}
              </span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          {(['all', 'approved', 'pending'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono capitalize transition-all ${
                filter === tab
                  ? 'bg-emerald-500 text-neutral-950 font-bold'
                  : 'bg-white/5 text-neutral-400 hover:text-white'
              }`}
            >
              {tab === 'all' ? 'Semua' : tab === 'approved' ? 'Tampil di Web' : 'Tertunda'}
            </button>
          ))}
        </div>

        {/* Testimonials List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-neutral-900/50 rounded-2xl border border-white/5 text-neutral-500 text-sm font-mono">
              Tidak ada data testimoni pada filter ini.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-neutral-900 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-white/20 transition-all"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base text-white">{item.name}</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/5 text-neutral-400 border border-white/5">
                      {item.role}
                    </span>
                    <div className="flex text-amber-400">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500">
                      • {formatDate(item.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-300 leading-relaxed italic">
                    "{item.message}"
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleToggleApprove(item.id, item.approved)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition-all ${
                      item.approved !== false
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                        : 'border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{item.approved !== false ? 'Aktif' : 'Nonaktif'}</span>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition-all"
                    title="Hapus Testimoni"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </main>
  );
}
