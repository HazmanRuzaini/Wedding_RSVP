export type Language = 'en' | 'ms';
export type Localized = Record<Language, string>;

export interface WeddingConfig {
  partners: [Localized | null, Localized | null];
  startsAt: string | null;
  timeZone: string;
  venue: { name: Localized | null; address: Localized | null; mapsUrl: string | null };
  schedule: { id: string; time: Localized | null; title: Localized }[];
  dressCode: Localized | null;
  hosts: { name: string; email?: string; phone?: string }[];
  rsvp: { formUrl: string | null; deadline: string | null };
  invitations: Record<string, { greeting: Localized; members: string[] }>;
}
