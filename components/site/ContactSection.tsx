import { useTranslations } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import PixelIcon from './PixelIcon';

export default function ContactSection({
  email,
  phone,
  location,
  github,
  linkedin
}: {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
}) {
  const t = useTranslations('contact');

  const cards = [
    { icon: 'mail', label: t('email'), value: email, href: `mailto:${email}` },
    {
      icon: 'phone',
      label: t('phone'),
      value: phone,
      href: `tel:${phone.replace(/\s/g, '')}`
    },
    { icon: 'pin', label: t('location'), value: location, href: undefined }
  ];

  return (
    <section id="contact" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      <div className="grid gap-5 sm:grid-cols-3">
        {cards.map((card, i) => {
          const inner = (
            <>
              <PixelIcon name={card.icon} size={36} className="shrink-0" />
              <div className="min-w-0">
                <p className="font-mono text-base uppercase tracking-widest text-shell-dim">
                  {card.label}
                </p>
                <p className="mt-1 break-all text-xl text-shell-soft">{card.value}</p>
              </div>
            </>
          );
          return (
            <Reveal key={card.label} delay={Math.min(i * 0.07, 0.25)}>
              {card.href ? (
                <a
                  href={card.href}
                  className="focus-ring glass flex h-full items-center gap-4 p-6 transition-colors duration-200 hover:border-shell-green/60"
                >
                  {inner}
                </a>
              ) : (
                <div className="glass flex h-full items-center gap-4 p-6">{inner}</div>
              )}
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-6 font-mono text-xl">
        <a
          href={`https://github.com/${github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring text-shell-mid transition-colors hover:text-shell-green"
        >
          [github/{github}]
        </a>
        <a
          href={`https://linkedin.com/in/${linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring text-shell-mid transition-colors hover:text-shell-green"
        >
          [linkedin/{linkedin}]
        </a>
      </Reveal>
    </section>
  );
}
