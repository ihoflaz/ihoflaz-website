import { useTranslations, useFormatter } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import type { GitHubRepo } from '@/lib/github';

export default function GitHubSection({
  repos,
  username
}: {
  repos: GitHubRepo[];
  username: string;
}) {
  const t = useTranslations('github');
  const format = useFormatter();

  return (
    <section id="github" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      {repos.length === 0 ? (
        <p className="font-mono text-shell-dim">
          <span className="text-shell-amber">[ ! ]</span> {t('noRepos')}
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <Reveal key={repo.id} delay={Math.min(i * 0.05, 0.25)}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring glass group flex h-full flex-col p-5 transition-colors duration-200 hover:border-shell-green/60"
              >
                <h3 className="truncate font-mono text-xl text-shell-soft group-hover:text-shell-green">
                  <span className="text-shell-dim">drwxr-x </span>
                  {repo.name}/
                </h3>

                <p className="mt-2 flex-1 leading-relaxed text-shell-mid">
                  {repo.description ?? '—'}
                </p>

                <div className="mt-4 space-y-0.5 font-mono text-base text-shell-dim">
                  {repo.language && (
                    <p>
                      <span className="text-shell-mid">lang:</span> {repo.language}
                    </p>
                  )}
                  <p>
                    <span className="text-shell-mid">{t('stars')}:</span>{' '}
                    {repo.stargazers_count}{' '}
                    <span className="text-shell-mid">· {t('forks')}:</span> {repo.forks_count}
                  </p>
                  <p>
                    <span className="text-shell-mid">{t('updated')}:</span>{' '}
                    {format.dateTime(new Date(repo.pushed_at), {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      )}

      <Reveal className="mt-10 text-center">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring font-mono text-lg text-shell-green transition-colors hover:text-shell-bright"
        >
          {t('viewProfile')}
        </a>
      </Reveal>
    </section>
  );
}
