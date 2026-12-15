import type { WeddingConfig } from '../types';

// This configuration is public in the browser. Invitation links are greetings, not access control.
export const wedding: WeddingConfig = {
  partners: [null, null],
  startsAt: null,
  timeZone: 'Asia/Kuala_Lumpur',
  venue: { name: null, address: null, mapsUrl: null },
  schedule: [],
  dressCode: null,
  hosts: [],
  rsvp: { formUrl: null, deadline: null },
  invitations: {
    preview: {
      greeting: { en: 'Dear invited guests', ms: 'Buat tetamu undangan kami' },
      members: [],
    },
  },
};
