import Link from 'next/link';
import { Briefcase, FolderKanban, Globe, Settings, Wrench } from 'lucide-react';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [projects, experiences, skills, websites] = await Promise.all([
    prisma.project.count(),
    prisma.experience.count(),
    prisma.skill.count(),
    prisma.website.count()
  ]);

  const cards = [
    { href: '/admin/projeler', label: 'Proje', count: projects, icon: FolderKanban, color: 'text-aurora-cyan' },
    { href: '/admin/deneyimler', label: 'Deneyim', count: experiences, icon: Briefcase, color: 'text-aurora-violet' },
    { href: '/admin/yetenekler', label: 'Yetenek', count: skills, icon: Wrench, color: 'text-amber-400' },
    { href: '/admin/siteler', label: 'Site', count: websites, icon: Globe, color: 'text-emerald-400' }
  ];

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-white">Genel Bakış</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="focus-ring glass rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-aurora-cyan/50"
            >
              <Icon size={20} className={card.color} />
              <p className="mt-3 font-display text-3xl font-bold text-white">{card.count}</p>
              <p className="text-sm text-slate-400">{card.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="glass mt-8 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <Settings size={18} className="text-aurora-cyan" />
          <h2 className="font-display font-semibold text-white">Hızlı Notlar</h2>
        </div>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-slate-400">
          <li>
            Google Analytics, Meta Pixel gibi izleme kodlarını{' '}
            <Link href="/admin/ayarlar" className="text-aurora-cyan hover:underline">
              Ayarlar
            </Link>{' '}
            sayfasından girebilirsin — ID girildiği anda sitede aktif olur.
          </li>
          <li>SEO başlık ve açıklamaları da Ayarlar sayfasında, Türkçe ve İngilizce ayrı ayrı düzenlenir.</li>
          <li>GitHub repoları otomatik çekilir; kullanıcı adı ve gösterilecek repo sayısı Ayarlar → GitHub bölümünden değiştirilir.</li>
          <li>İçerik değişiklikleri kaydedildiği anda siteye yansır (önbellek otomatik temizlenir).</li>
        </ul>
      </div>
    </div>
  );
}
