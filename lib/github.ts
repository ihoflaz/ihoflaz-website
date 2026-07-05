import { getSettings, pick } from './settings';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  topics?: string[];
}

/**
 * GitHub repolarını çeker. Sonuç 1 saat boyunca Next fetch cache'inde tutulur,
 * bu yüzden rate limit'e takılmaz. Token varsa (admin panelinden veya env'den)
 * kimlikli istek atar.
 */
export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const settings = await getSettings();
  const username = pick(settings, 'github.username', 'ihoflaz');
  const token = pick(settings, 'github.token') || process.env.GITHUB_TOKEN || '';
  const count = Math.min(parseInt(pick(settings, 'github.repoCount', '6'), 10) || 6, 24);
  const excludeForks = pick(settings, 'github.excludeForks', '1') === '1';

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ihoflaz-website'
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`,
      { headers, next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];

    let repos = (await res.json()) as GitHubRepo[];
    if (excludeForks) repos = repos.filter((r) => !r.fork);
    repos = repos.filter((r) => !r.archived);

    // Önce yıldıza, eşitse son push tarihine göre sırala
    repos.sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    });

    return repos.slice(0, count);
  } catch {
    return [];
  }
}
