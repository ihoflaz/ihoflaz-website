'use client';

import { LogOut } from 'lucide-react';

export default function LogoutButton() {
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  }

  return (
    <button
      type="button"
      onClick={logout}
      className="focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-surface hover:text-white"
    >
      <LogOut size={16} /> Çıkış
    </button>
  );
}
