'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import PixelIcon from './PixelIcon';

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  icon: string | null;
  accent: string | null;
  featured: boolean;
}

function ProjectCard({ project, large }: { project: ProjectItem; large?: boolean }) {
  const t = useTranslations('projects');

  return (
    <article className="glass group flex h-full flex-col transition-colors duration-200 hover:border-shell-green/60">
      {/* Pencere başlığı */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-void/60 px-4 py-2">
        <span className="truncate font-mono text-sm text-shell-mid">
          {project.slug}.sh
        </span>
        {project.featured && (
          <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-shell-amber">
            <PixelIcon name="star" size={12} /> {t('featured')}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-4">
          <PixelIcon name={project.icon} size={large ? 44 : 36} className="shrink-0" />
          <h3
            className={`font-display leading-relaxed text-shell-soft group-hover:text-shell-green ${
              large ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
            }`}
          >
            {project.title}
          </h3>
        </div>

        <p className="mt-3 flex-1 leading-relaxed text-shell-mid">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, large ? 8 : 5).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 font-mono">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-shell-green transition-colors hover:text-shell-bright"
            >
              {t('viewCode')}
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-shell-mid transition-colors hover:text-shell-bright"
            >
              {t('viewLive')}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection({ items }: { items: ProjectItem[] }) {
  const t = useTranslations('projects');
  const [expanded, setExpanded] = useState(false);

  const featured = items.filter((p) => p.featured);
  const rest = items.filter((p) => !p.featured);
  const visibleRest = expanded ? rest : rest.slice(0, 6);

  return (
    <section id="projects" className="section-pad scroll-mt-14">
      <SectionHeader command={t('cmd')} title={t('title')} subtitle={t('subtitle')} />

      {featured.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i * 0.06, 0.3)}>
              <ProjectCard project={p} large />
            </Reveal>
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRest.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i * 0.04, 0.25)}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>

          {rest.length > 6 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="focus-ring font-mono text-lg text-shell-green transition-colors hover:text-shell-bright"
              >
                {expanded ? t('showLess') : t('showMore')}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
