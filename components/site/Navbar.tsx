'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import PixelIcon from './PixelIcon';

const sections = [
  'about',
  'experience',
  'projects',
  'github',
  'skills',
  'websites',
  'contact'
] as const;

export default function Navbar({
  name,
  github,
  linkedin
}: {
  name: string;
  github: string;
  linkedin: string;
}) {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const otherLocale = locale === 'tr' ? 'en' : 'tr';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-line bg-void/90 backdrop-blur-sm' : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="focus-ring font-mono text-shell-green" aria-label={name}>
          <span className="text-shell-mid">ihoflaz@web</span>
          <span className="text-shell-dim">:~$</span>
          <span className="cursor-block" />
        </a>

        {/* Masaüstü menü */}
        <div className="hidden items-center gap-5 lg:flex">
          {sections.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="focus-ring font-mono text-shell-mid transition-colors hover:text-shell-green"
            >
              <span className="text-shell-dim">./</span>
              {t(s)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring hidden font-mono text-shell-mid transition-colors hover:text-shell-green sm:block"
          >
            [gh]
          </a>
          <a
            href={`https://linkedin.com/in/${linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring hidden font-mono text-shell-mid transition-colors hover:text-shell-green sm:block"
          >
            [in]
          </a>

          <Link
            href={pathname}
            locale={otherLocale}
            className="focus-ring border border-shell-dim px-2 py-0.5 font-mono text-sm uppercase text-shell-mid transition-colors hover:border-shell-green hover:text-shell-green"
          >
            {otherLocale}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="focus-ring flex h-8 w-8 items-center justify-center border border-shell-dim transition-colors hover:border-shell-green lg:hidden"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
          >
            <PixelIcon name={open ? 'close' : 'menu'} size={16} />
          </button>
        </div>
      </nav>

      {/* Mobil menü */}
      {open && (
        <div className="border-t border-line bg-void/95 backdrop-blur-sm lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {sections.map((s) => (
              <a
                key={s}
                href={`#${s}`}
                onClick={() => setOpen(false)}
                className="focus-ring px-2 py-2.5 font-mono text-shell-mid transition-colors hover:text-shell-green"
              >
                <span className="text-shell-dim">./</span>
                {t(s)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
