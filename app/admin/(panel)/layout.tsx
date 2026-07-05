import Link from 'next/link';
import {
  Briefcase,
  ExternalLink,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Settings,
  Wrench
} from 'lucide-react';
import LogoutButton from '@/components/admin/LogoutButton';

const nav = [
  { href: '/admin', label: 'Genel Bakış', icon: LayoutDashboard },
  { href: '/admin/projeler', label: 'Projeler', icon: FolderKanban },
  { href: '/admin/deneyimler', label: 'Deneyimler', icon: Briefcase },
  { href: '/admin/yetenekler', label: 'Yetenekler', icon: Wrench },
  { href: '/admin/siteler', label: 'Siteler', icon: Globe },
  { href: '/admin/ayarlar', label: 'Ayarlar', icon: Settings }
];

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-line bg-surface/70 backdrop-blur-md max-lg:hidden">
        <div className="border-b border-line px-5 py-5">
          <p className="font-display text-base font-bold text-white">
            <span className="gradient-text">iH</span> Panel
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-card hover:text-white"
              >
                <Icon size={16} /> {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-line p-3">
          <a
            href="/tr"
            target="_blank"
            className="focus-ring mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-surface hover:text-white"
          >
            <ExternalLink size={16} /> Siteyi Gör
          </a>
          <LogoutButton />
        </div>
      </aside>

      {/* Mobil üst bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center gap-1 overflow-x-auto border-b border-line bg-surface/90 px-3 py-2 backdrop-blur-md lg:hidden">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="focus-ring shrink-0 rounded-lg px-3 py-1.5 text-xs text-slate-300 hover:bg-card hover:text-white"
          >
            {item.label}
          </Link>
        ))}
        <div className="ml-auto shrink-0">
          <LogoutButton />
        </div>
      </div>

      <main className="w-full flex-1 px-5 py-8 pt-16 lg:ml-60 lg:px-10 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
