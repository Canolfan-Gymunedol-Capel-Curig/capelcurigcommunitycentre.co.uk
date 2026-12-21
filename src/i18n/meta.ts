import type { Lang, PageKey } from './ui';

interface Meta {
  title: string;
  description?: string;
}

const meetingTitle = 'Meeting and Conference facilities Capel Curig Snowdonia North Wales';
const meetingDescription =
  'Meeting rooms for conference or presentations available in Capel Curig Snowdonia.';

/** Titles and descriptions carried over unchanged from the original pages. */
export const meta: Record<Lang, Record<PageKey, Meta>> = {
  en: {
    index: { title: meetingTitle, description: meetingDescription },
    funding: { title: 'Capel Curig : Funding' },
    facilities: { title: 'Capel Curig : Facilities' },
    bookings: {
      title: 'Book Meeting and Conference facilities Capel Curig Snowdonia North Wales',
      description: meetingDescription,
    },
    location: { title: 'Capel Curig : Location' },
    capel: { title: 'Capel Curig : Capel' },
    agm: { title: meetingTitle, description: meetingDescription },
  },
  cy: {
    index: { title: 'Capel Curig : Home' },
    funding: { title: 'Capel Curig : Home' },
    facilities: { title: 'Capel Curig : Home' },
    bookings: { title: 'Capel Curig : Home' },
    location: { title: 'Capel Curig : Home' },
    capel: { title: 'Capel Curig : Y Pentref' },
    agm: { title: 'Capel Curig : Home' },
  },
};
