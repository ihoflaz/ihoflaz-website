import { useTranslations } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import TermWindow from './TermWindow';

export interface WebsiteItem {
  id: number;
  url: string;
  label: string | null;
}

export default function WebsitesSection({ items }: { items: WebsiteItem[] }) {
  const t = useTranslations('websites');

  return (
    <section id="websites" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      <Reveal>
        <TermWindow title="ping — stdout">
          <ul className="divide-y divide-line font-mono">
            {items.map((site) => {
              const host = site.url.replace(/^https?:\/\//, '');
              return (
                <li key={site.id}>
                  <a
                    href={`https://${host}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring group flex flex-wrap items-center gap-x-3 gap-y-1 px-1 py-3 transition-colors hover:bg-shell-dark/30"
                  >
                    <span className="text-shell-dim">&gt;</span>
                    <span className="flex-1 truncate text-xl text-shell-soft group-hover:text-shell-green">
                      {site.label || host}
                    </span>
                    <span className="text-base text-shell-green">200 OK</span>
                    <span className="text-base text-shell-dim group-hover:text-shell-mid">
                      [ ↗ ]
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </TermWindow>
      </Reveal>
    </section>
  );
}
