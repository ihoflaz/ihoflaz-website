import { cache } from 'react';
import { prisma } from './prisma';

export type SettingsMap = Record<string, string>;

/** Tüm ayarları tek sorguda okur; aynı istek içinde tekrar çağrılırsa cache'ten döner. */
export const getSettings = cache(async (): Promise<SettingsMap> => {
  const rows = await prisma.setting.findMany();
  const map: SettingsMap = {};
  for (const row of rows) map[row.key] = row.value;
  return map;
});

export function pick(settings: SettingsMap, key: string, fallback = ''): string {
  const value = settings[key];
  return value === undefined || value === '' ? fallback : value;
}

/** Locale'e göre Tr/En sonekli ayarı seçer. */
export function pickLocalized(
  settings: SettingsMap,
  baseKey: string,
  locale: string,
  fallback = ''
): string {
  const suffix = locale === 'en' ? 'En' : 'Tr';
  return pick(settings, `${baseKey}${suffix}`, fallback);
}
