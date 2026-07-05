'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        router.push('/admin');
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? 'Giriş başarısız');
      }
    } catch {
      setError('Bağlantı hatası');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-5">
      <form onSubmit={onSubmit} className="glass w-full max-w-sm rounded-2xl p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="rounded-xl bg-surface p-3 text-aurora-cyan">
            <Lock size={20} />
          </span>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Yönetim Paneli</h1>
            <p className="text-xs text-slate-400">ihoflaz.com</p>
          </div>
        </div>

        <label className="mb-4 block">
          <span className="mb-1 block text-xs font-medium text-slate-400">E-posta</span>
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-white"
          />
        </label>

        <label className="mb-6 block">
          <span className="mb-1 block text-xs font-medium text-slate-400">Şifre</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="focus-ring w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-white"
          />
        </label>

        {error && <p className="mb-4 text-sm text-rose-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="focus-ring w-full rounded-lg bg-gradient-to-r from-aurora-cyan to-aurora-violet py-2.5 text-sm font-semibold text-void transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Giriş yapılıyor…' : 'Giriş Yap'}
        </button>
      </form>
    </main>
  );
}
