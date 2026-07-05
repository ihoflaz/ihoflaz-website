import { z } from 'zod';
import { prisma } from './prisma';

// JSON dizi string'i bekleyen alan: hem dizi hem hazır JSON string kabul eder
const jsonList = z
  .union([z.array(z.string()), z.string()])
  .transform((v) => (Array.isArray(v) ? JSON.stringify(v) : v));

const projectSchema = z.object({
  slug: z.string().min(1),
  titleTr: z.string().min(1),
  titleEn: z.string().min(1),
  descTr: z.string().min(1),
  descEn: z.string().min(1),
  technologies: jsonList.default('[]'),
  githubUrl: z.string().nullable().optional(),
  liveUrl: z.string().nullable().optional(),
  icon: z.string().nullable().optional(),
  accent: z.string().nullable().optional(),
  featured: z.boolean().default(false),
  visible: z.boolean().default(true),
  order: z.number().int().default(0)
});

const experienceSchema = z.object({
  titleTr: z.string().min(1),
  titleEn: z.string().min(1),
  company: z.string().min(1),
  dateTr: z.string().min(1),
  dateEn: z.string().min(1),
  descTr: z.string().min(1),
  descEn: z.string().min(1),
  technologies: jsonList.default('[]'),
  visible: z.boolean().default(true),
  order: z.number().int().default(0)
});

const skillSchema = z.object({
  name: z.string().min(1),
  category: z.enum(['frontend', 'backend', 'mobile', 'database', 'tools', 'ai']),
  visible: z.boolean().default(true),
  order: z.number().int().default(0)
});

const websiteSchema = z.object({
  url: z.string().min(1),
  label: z.string().nullable().optional(),
  visible: z.boolean().default(true),
  order: z.number().int().default(0)
});

export const resources = {
  projects: { schema: projectSchema, delegate: () => prisma.project },
  experiences: { schema: experienceSchema, delegate: () => prisma.experience },
  skills: { schema: skillSchema, delegate: () => prisma.skill },
  websites: { schema: websiteSchema, delegate: () => prisma.website }
} as const;

export type ResourceName = keyof typeof resources;

export function getResource(name: string) {
  if (name in resources) return resources[name as ResourceName];
  return null;
}
