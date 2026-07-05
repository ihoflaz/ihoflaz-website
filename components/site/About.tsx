import { useTranslations } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import TermWindow from './TermWindow';
import PixelIcon from './PixelIcon';

export interface AboutProps {
  bio: string;
  location: string;
  university: string;
  degree: string;
  eduDate: string;
  languages: { name: string; level: string }[];
  stats: { yearsExp: number; projectCount: number; techCount: number };
}

export default function About(props: AboutProps) {
  const t = useTranslations('about');

  const stats = [
    { value: `${props.stats.yearsExp}+`, label: t('yearsExp'), icon: 'keyboard' },
    { value: `${props.stats.projectCount}+`, label: t('projectsDone'), icon: 'floppy' },
    { value: `${props.stats.techCount}+`, label: t('technologies'), icon: 'chip' }
  ];

  return (
    <section id="about" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      <div className="grid gap-6 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <TermWindow title={t('cmd')} className="h-full">
            <p className="text-2xl leading-relaxed text-shell-soft">{props.bio}</p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="border border-shell-dim/50 bg-void/50 p-3 text-center sm:p-4"
                >
                  <PixelIcon name={s.icon} size={28} className="mx-auto mb-2" />
                  <div className="gradient-text font-display text-lg sm:text-xl">{s.value}</div>
                  <div className="mt-1 font-mono text-sm text-shell-dim">{s.label}</div>
                </div>
              ))}
            </div>
          </TermWindow>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <TermWindow title="sysinfo" className="h-full">
            <dl className="space-y-5 font-mono">
              <div>
                <dt className="text-base uppercase tracking-widest text-shell-dim">
                  &gt; {t('education')}
                </dt>
                <dd className="mt-1 text-xl text-shell-soft">{props.university}</dd>
                <dd className="text-shell-mid">
                  {props.degree} · {props.eduDate}
                </dd>
              </div>

              <div>
                <dt className="text-base uppercase tracking-widest text-shell-dim">
                  &gt; {t('languages')}
                </dt>
                {props.languages.map((l) => (
                  <dd key={l.name} className="mt-1 text-shell-mid">
                    <span className="text-shell-soft">{l.name}</span>
                    <span className="text-shell-dim"> ── </span>
                    {l.level}
                  </dd>
                ))}
              </div>

              <div>
                <dt className="text-base uppercase tracking-widest text-shell-dim">
                  &gt; {t('location')}
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-shell-mid">
                  <PixelIcon name="pin" size={16} />
                  {props.location}
                </dd>
              </div>
            </dl>
          </TermWindow>
        </Reveal>
      </div>
    </section>
  );
}
