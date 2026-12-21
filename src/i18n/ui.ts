export const langs = ['en', 'cy'] as const;
export type Lang = (typeof langs)[number];

/** Pages that appear in the side menu, in menu order. */
export const menuPages = [
  'index',
  'funding',
  'facilities',
  'bookings',
  'location',
  'capel',
  'agm',
] as const;
export type PageKey = (typeof menuPages)[number];

/** URL segment of each page. English lives at the root, Welsh under /cy/. */
const slugs: Record<PageKey, string> = {
  index: '',
  funding: 'funding',
  facilities: 'facilities',
  bookings: 'bookings',
  location: 'location',
  capel: 'capel',
  agm: 'agm',
};

export function pagePath(lang: Lang, page: PageKey): string {
  const slug = slugs[page];
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export const ui = {
  en: {
    name: 'English',
    code: 'EN',
    menu: {
      index: 'About us',
      funding: 'Funding',
      facilities: 'Facilities',
      bookings: 'Booking',
      location: 'Location',
      capel: 'Capel Curig',
      agm: 'AGMs',
    } satisfies Record<PageKey, string>,
    header: { find: 'Find Us', contact: 'Contact Us', about: 'About Us' },
    centreName: 'Capel Curig Community Centre',
  },
  cy: {
    name: 'Cymraeg',
    code: 'CY',
    menu: {
      index: 'Amdanom ni',
      funding: 'Cronfa',
      facilities: 'Cyfleusterau',
      bookings: 'Bwcio',
      location: 'Lleoliad',
      capel: 'Capel Curig',
      agm: 'AGMs',
    } satisfies Record<PageKey, string>,
    header: { find: 'Ffeindiwch ni', contact: 'Cysylltwch â ni', about: 'Amdanom ni' },
    centreName: 'Canolfan Gymunedol Capel Curig',
  },
} as const;

export const address = {
  lines: ['Capel Curig', 'Betws y Coed', 'LL24 0EE'],
  email: 'gwyb@capelcurigcommunitycentre.co.uk',
};
