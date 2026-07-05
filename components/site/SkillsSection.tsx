import { useTranslations } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import TermWindow from './TermWindow';
import PixelIcon from './PixelIcon';

export interface SkillItem {
  id: number;
  name: string;
  category: string;
}

const categoryIcons: Record<string, string> = {
  frontend: 'crt',
  backend: 'terminal',
  mobile: 'phone',
  database: 'floppy',
  tools: 'keyboard',
  ai: 'chip'
};

const categoryOrder = ['frontend', 'backend', 'mobile', 'database', 'tools', 'ai'];

export default function SkillsSection({ items }: { items: SkillItem[] }) {
  const t = useTranslations('skills');

  const grouped = categoryOrder
    .map((cat) => ({
      cat,
      skills: items.filter((s) => s.category === cat)
    }))
    .filter((g) => g.skills.length > 0);

  return (
    <section id="skills" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      <div className="grid gap-5 md:grid-cols-2">
        {grouped.map((group, i) => (
          <Reveal key={group.cat} delay={Math.min(i * 0.06, 0.3)}>
            <TermWindow title={`pkg/${t(group.cat as 'frontend')}`} className="h-full">
              <div className="flex items-center gap-3">
                <PixelIcon name={categoryIcons[group.cat] ?? 'terminal'} size={28} />
                <p className="font-mono text-shell-dim">{group.skills.length} pkg</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill.id} className="chip">
                    {skill.name}
                  </span>
                ))}
              </div>
            </TermWindow>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
