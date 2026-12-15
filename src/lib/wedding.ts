import type { Language } from '../types.ts';

export function initialLanguage(search: string, saved: string | null): Language {
  const requested = new URLSearchParams(search).get('lang');
  if (requested === 'en' || requested === 'ms') return requested;
  return saved === 'ms' ? 'ms' : 'en';
}

export function invitationId(search: string): string | null {
  return new URLSearchParams(search).get('invite') || null;
}

export function googleFormUrls(value: string | null): { embed: string; external: string } | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || url.port || url.username || url.password) return null;
    if (!/^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[a-zA-Z0-9_-]+\/viewform\/?$/.test(url.pathname)) return null;
    url.hash = '';
    url.searchParams.delete('embedded');
    const external = url.toString();
    url.searchParams.set('embedded', 'true');
    return { external, embed: url.toString() };
  } catch {
    return null;
  }
}

// Require a timezone offset so the RSVP cutoff is identical on guests' devices.
export function parseInstant(value: string | null): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return null;
  const [year, month, day, hour, minute] = value.slice(0, 16).split(/[-T:]/).map(Number);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth || hour > 23 || minute > 59) return null;
  const result = new Date(value);
  return Number.isNaN(result.getTime()) ? null : result;
}

export function deadlinePassed(deadline: string | null, now: number): boolean {
  const parsed = parseInstant(deadline);
  return parsed !== null && now >= parsed.getTime();
}

export function safeExternalUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.toString() : null;
  } catch {
    return null;
  }
}

export function phoneHref(value?: string): string | null {
  if (!value || !/^\+?[\d\s()-]{5,25}$/.test(value)) return null;
  return `tel:${value.replace(/[\s()-]/g, '')}`;
}

export function emailHref(value?: string): string | null {
  return value && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value) ? `mailto:${value}` : null;
}

export function formatDate(value: string | null, language: Language, timeZone: string, options: Intl.DateTimeFormatOptions): string | null {
  const date = parseInstant(value);
  if (!date) return null;
  try {
    return new Intl.DateTimeFormat(language === 'ms' ? 'ms-MY' : 'en-MY', { ...options, timeZone }).format(date);
  } catch {
    return null;
  }
}
