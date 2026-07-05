import { setRequestLocale } from 'next-intl/server';
import Background3D from '@/components/three/Background3D';
import Navbar from '@/components/site/Navbar';
import Hero from '@/components/site/Hero';
import About from '@/components/site/About';
import ExperienceSection from '@/components/site/ExperienceSection';
import ProjectsSection from '@/components/site/ProjectsSection';
import GitHubSection from '@/components/site/GitHubSection';
import SkillsSection from '@/components/site/SkillsSection';
import WebsitesSection from '@/components/site/WebsitesSection';
import ContactSection from '@/components/site/ContactSection';
import Footer from '@/components/site/Footer';
import { getSettings, pick, pickLocalized } from '@/lib/settings';
import {
  getExperiences,
  getProjects,
  getSkills,
  getWebsites,
  parseTechnologies
} from '@/lib/content';
import { fetchGitHubRepos } from '@/lib/github';

// ISR: içerik admin panelinden değiştiğinde revalidatePath ile anında,
// dış etkenlerde en geç 5 dakikada tazelenir.
export const revalidate = 300;

export default async function Home({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [settings, projects, experiences, skills, websites, repos] =
    await Promise.all([
      getSettings(),
      getProjects(),
      getExperiences(),
      getSkills(),
      getWebsites(),
      fetchGitHubRepos()
    ]);

  const isTr = locale === 'tr';
  const name = pick(settings, 'personal.name', 'İbrahim Hulusi Oflaz');
  const github = pick(settings, 'personal.github', 'ihoflaz');
  const linkedin = pick(settings, 'personal.linkedin', 'ihoflaz');
  const email = pick(settings, 'personal.email', 'info@ihoflaz.com');

  let languages: { name: string; level: string }[] = [];
  try {
    const raw = JSON.parse(pick(settings, 'about.languages', '[]'));
    languages = raw.map((l: any) => ({
      name: isTr ? l.tr : l.en,
      level: isTr ? l.levelTr : l.levelEn
    }));
  } catch {
    // bozuk JSON → dil listesi gösterilmez
  }

  const careerStart = 2021;
  const yearsExp = Math.max(1, new Date().getFullYear() - careerStart);

  return (
    <>
      <Background3D />
      <Navbar name={name} github={github} linkedin={linkedin} />

      <main>
        <Hero
          name={name}
          title={pickLocalized(settings, 'personal.title', locale)}
          tagline={pickLocalized(settings, 'hero.tagline', locale)}
          github={github}
          linkedin={linkedin}
          email={email}
        />

        <About
          bio={pickLocalized(settings, 'about.bio', locale)}
          location={pickLocalized(settings, 'personal.location', locale)}
          university={pick(settings, 'education.university')}
          degree={pickLocalized(settings, 'education.degree', locale)}
          eduDate={pick(settings, 'education.date')}
          languages={languages}
          stats={{
            yearsExp,
            projectCount: projects.length,
            techCount: skills.length
          }}
        />

        <ExperienceSection
          items={experiences.map((e) => ({
            id: e.id,
            title: isTr ? e.titleTr : e.titleEn,
            company: e.company,
            date: isTr ? e.dateTr : e.dateEn,
            description: isTr ? e.descTr : e.descEn,
            technologies: parseTechnologies(e.technologies)
          }))}
        />

        <ProjectsSection
          items={projects.map((p) => ({
            id: p.id,
            slug: p.slug,
            title: isTr ? p.titleTr : p.titleEn,
            description: isTr ? p.descTr : p.descEn,
            technologies: parseTechnologies(p.technologies),
            githubUrl: p.githubUrl,
            liveUrl: p.liveUrl,
            icon: p.icon,
            accent: p.accent,
            featured: p.featured
          }))}
        />

        <GitHubSection repos={repos} username={pick(settings, 'github.username', github)} />

        <SkillsSection
          items={skills.map((s) => ({ id: s.id, name: s.name, category: s.category }))}
        />

        <WebsitesSection
          items={websites.map((w) => ({ id: w.id, url: w.url, label: w.label }))}
        />

        <ContactSection
          email={email}
          phone={pick(settings, 'personal.phone')}
          location={pickLocalized(settings, 'personal.location', locale)}
          github={github}
          linkedin={linkedin}
        />
      </main>

      <Footer name={name} />
    </>
  );
}
