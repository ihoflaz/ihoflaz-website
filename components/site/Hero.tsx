import { useTranslations } from 'next-intl';
import PixelIcon from './PixelIcon';

/* Hero, JS beklemeden görünmesi için framer-motion yerine saf CSS
   animasyonu kullanır (yavaş bağlantıda boş ekran kalmasın diye).
   Kademeli giriş animationDelay ile verilir; reduced-motion'da
   animasyon hiç oynamaz, içerik direkt görünür. */

function Fade({
  delay,
  className,
  children
}: {
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`motion-safe:animate-fade-up ${className ?? ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default function Hero({
  name,
  title,
  tagline,
  github,
  linkedin,
  email
}: {
  name: string;
  title: string;
  tagline: string;
  github: string;
  linkedin: string;
  email: string;
}) {
  const t = useTranslations('hero');

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-center px-5 pb-24 pt-28 sm:px-8"
    >
      <div className="w-full max-w-3xl">
        {/* Açılış satırları */}
        <Fade delay={0.05} className="font-mono text-shell-dim">
          <p>{t('loginLine')}</p>
          <p>
            <span className="text-shell-mid">[ ok ]</span> {t('sysOk')}
          </p>
        </Fade>

        {/* whoami */}
        <Fade delay={0.2}>
          <p className="prompt-line mt-6">
            <span className="host">ihoflaz@web:~$</span>{' '}
            <span className="cmd">whoami</span>
          </p>
        </Fade>

        <Fade delay={0.35}>
          <h1 className="gradient-text mt-3 font-mono text-5xl leading-none sm:text-7xl">
            {name}
            <span className="cursor-block" />
          </h1>
        </Fade>

        <Fade delay={0.5}>
          <p className="mt-4 font-display text-base text-shell-bright sm:text-lg">
            <span className="text-shell-dim"># </span>
            {title}
          </p>
        </Fade>

        <Fade delay={0.62}>
          <p className="mt-6 max-w-2xl text-2xl leading-relaxed text-shell-mid">
            {tagline}
          </p>
        </Fade>

        <Fade delay={0.75} className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#projects" className="btn-shell-solid">
            {t('viewProjects')}
          </a>
          <a href="#contact" className="btn-shell">
            {t('contactMe')}
          </a>
        </Fade>

        <Fade delay={0.85} className="mt-7 flex items-center gap-5 font-mono text-lg">
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-shell-mid transition-colors hover:text-shell-green"
          >
            [github]
          </a>
          <a
            href={`https://linkedin.com/in/${linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-shell-mid transition-colors hover:text-shell-green"
          >
            [linkedin]
          </a>
          <a
            href={`mailto:${email}`}
            className="focus-ring text-shell-mid transition-colors hover:text-shell-green"
          >
            [mail]
          </a>
        </Fade>
      </div>

      {/* Dekoratif piksel donanım — büyük ekranlarda köşede */}
      <Fade
        delay={1}
        className="pointer-events-none absolute bottom-16 right-10 hidden opacity-70 xl:block"
      >
        <div className="flex items-end gap-4" aria-hidden="true">
          <PixelIcon name="keyboard" size={72} />
          <PixelIcon name="crt" size={88} />
          <PixelIcon name="mouse" size={40} />
        </div>
      </Fade>

      <a
        href="#about"
        aria-label={t('scroll')}
        className="focus-ring absolute bottom-7 font-mono text-shell-dim transition-colors hover:text-shell-green"
      >
        <span className="inline-block motion-safe:animate-bounce">▼</span>
      </a>
    </section>
  );
}
