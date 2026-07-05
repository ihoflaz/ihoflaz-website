import { cache } from 'react';
import { prisma } from './prisma';

export const getProjects = cache(async () =>
  prisma.project.findMany({
    where: { visible: true },
    orderBy: { order: 'asc' }
  })
);

export const getExperiences = cache(async () =>
  prisma.experience.findMany({
    where: { visible: true },
    orderBy: { order: 'asc' }
  })
);

export const getSkills = cache(async () =>
  prisma.skill.findMany({
    where: { visible: true },
    orderBy: { order: 'asc' }
  })
);

export const getWebsites = cache(async () =>
  prisma.website.findMany({
    where: { visible: true },
    orderBy: { order: 'asc' }
  })
);

export function parseTechnologies(json: string): string[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}
