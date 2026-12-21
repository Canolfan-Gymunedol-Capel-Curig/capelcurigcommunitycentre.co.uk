import type { Lang, PageKey } from './ui';

interface Meta {
  title: string;
  description?: string;
}

const meetingDescription =
  'Meeting rooms for conference or presentations available in Capel Curig Snowdonia.';

/** Page titles follow the pattern "Capel Curig: <menu label>". */
export const meta: Record<Lang, Record<PageKey, Meta>> = {
  en: {
    index: { title: 'Capel Curig: Home', description: meetingDescription },
    funding: { title: 'Capel Curig: Funding' },
    facilities: { title: 'Capel Curig: Facilities' },
    bookings: { title: 'Capel Curig: Booking', description: meetingDescription },
    location: { title: 'Capel Curig: Location' },
    capel: { title: 'Capel Curig' },
    agm: { title: 'Capel Curig: AGMs', description: meetingDescription },
  },
  cy: {
    index: { title: 'Capel Curig: Hafan' },
    funding: { title: 'Capel Curig: Cronfa' },
    facilities: { title: 'Capel Curig: Cyfleusterau' },
    bookings: { title: 'Capel Curig: Bwcio' },
    location: { title: 'Capel Curig: Lleoliad' },
    capel: { title: 'Capel Curig' },
    agm: { title: 'Capel Curig: AGMs' },
  },
};
