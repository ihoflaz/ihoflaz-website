import { useTranslations } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  date: string;
  description: string;
  technologies: string[];
}

export default function ExperienceSection({ items }: { items: ExperienceItem[] }) {
  const t = useTranslations('experience');

  return (
    <section id="experience" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      <div className="relative ml-2 border-l-2 border-shell-dim/40 pl-7 sm:ml-4">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={Math.min(i * 0.07, 0.35)} className="relative pb-11 last:pb-0">
            {/* Zaman çizgisi düğümü */}
            <span
              className="absolute -left-[37px] top-1.5 h-3 w-3 bg-shell-green"
              style={{ boxShadow: '0 0 8px rgba(0,255,65,0.7)' }}
              aria-hidden="true"
            />

            <p className="font-mono text-shell-green">
              <span className="text-shell-dim">[</span>
              {item.date}
              <span className="text-shell-dim">]</span>
            </p>
            <h3 className="mt-1.5 font-display text-base uppercase leading-snug tracking-wide text-shell-soft sm:text-lg">
              {item.title}
            </h3>
            <p className="mt-0.5 font-mono text-shell-mid">
              <span className="text-shell-dim">@</span> {item.company}
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-shell-mid">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
