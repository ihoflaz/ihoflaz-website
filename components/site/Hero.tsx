'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import PixelIcon from './PixelIcon';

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
  const reduced = useReducedMotion();

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: 'easeOut' as const }
        };

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-center px-5 pb-24 pt-28 sm:px-8"
    >
      <div className="w-full max-w-3xl">
        {/* Açılış satırları */}
        <motion.div {...fade(0.05)} className="font-mono text-shell-dim">
          <p>{t('loginLine')}</p>
          <p>
            <span className="text-shell-mid">[ ok ]</span> {t('sysOk')}
          </p>
        </motion.div>

        {/* whoami */}
        <motion.p {...fade(0.2)} className="prompt-line mt-6">
          <span className="host">ihoflaz@web:~$</span>{' '}
          <span className="cmd">whoami</span>
        </motion.p>

        <motion.h1
          {...fade(0.35)}
          className="gradient-text mt-3 font-mono text-5xl leading-none sm:text-7xl"
        >
          {name}
          <span className="cursor-block" />
        </motion.h1>

        <motion.p {...fade(0.5)} className="mt-4 font-display text-base text-shell-bright sm:text-lg">
          <span className="text-shell-dim"># </span>
          {title}
        </motion.p>

        <motion.p {...fade(0.62)} className="mt-6 max-w-2xl text-2xl leading-relaxed text-shell-mid">
          {tagline}
        </motion.p>

        <motion.div {...fade(0.75)} className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#projects" className="btn-shell-solid">
            {t('viewProjects')}
          </a>
          <a href="#contact" className="btn-shell">
            {t('contactMe')}
          </a>
        </motion.div>

        <motion.div {...fade(0.85)} className="mt-7 flex items-center gap-5 font-mono text-lg">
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
        </motion.div>
      </div>

      {/* Dekoratif piksel donanım — büyük ekranlarda köşede */}
      <motion.div
        {...fade(1)}
        className="pointer-events-none absolute bottom-16 right-10 hidden opacity-70 xl:block"
        aria-hidden="true"
      >
        <div className="flex items-end gap-4">
          <PixelIcon name="keyboard" size={72} />
          <PixelIcon name="crt" size={88} />
          <PixelIcon name="mouse" size={40} />
        </div>
      </motion.div>

      <a
        href="#about"
        aria-label={t('scroll')}
        className="focus-ring absolute bottom-7 font-mono text-shell-dim transition-colors hover:text-shell-green"
      >
        <span className={reduced ? '' : 'inline-block animate-bounce'}>▼</span>
      </a>
    </section>
  );
}
