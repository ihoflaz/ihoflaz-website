import { useTranslations } from 'next-intl';

export default function Footer({ name }: { name: string }) {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-7">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 font-mono text-shell-dim sm:flex-row sm:px-8">
        <p>
          <span className="text-shell-mid">©</span> {year} {name} · {t('rights')}
        </p>
        <p>
          {t('builtWith')}
          <span className="cursor-block" />
        </p>
      </div>
    </footer>
  );
}
