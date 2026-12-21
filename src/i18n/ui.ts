export const langs = ['en', 'cy'] as const;
export type Lang = (typeof langs)[number];

/** Pages that appear in the side menu, in menu order. */
export const menuPages = [
  'index',
  'facilities',
  'bookings',
  'location',
  'capel',
  'funding',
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
      index: 'Home',
      funding: 'Funding',
      facilities: 'Facilities',
      bookings: 'Booking',
      location: 'Location',
      capel: 'Capel Curig',
      agm: 'AGMs',
    } satisfies Record<PageKey, string>,
    centreName: 'Capel Curig Community Centre',
    footer: { copyright: 'Copyright', companyNumber: 'Company number' },
  },
  cy: {
    name: 'Cymraeg',
    code: 'CY',
    menu: {
      index: 'Hafan',
      funding: 'Cronfa',
      facilities: 'Cyfleusterau',
      bookings: 'Bwcio',
      location: 'Lleoliad',
      capel: 'Capel Curig',
      agm: 'AGMs',
    } satisfies Record<PageKey, string>,
    centreName: 'Canolfan Gymunedol Capel Curig',
    footer: { copyright: 'Hawlfraint', companyNumber: 'Rhif cwmni' },
  },
} as const;

export const address = {
  lines: ['Capel Curig', 'Betws y Coed', 'LL24 0EE'],
  email: 'gwyb@capelcurigcommunitycentre.co.uk',
};

/** The registered company that owns the site. Name and number as shown at Companies House. */
export const company = {
  name: 'Canolfan Gymunedol Capel Curig Community Centre',
  number: '05012879',
  url: 'https://find-and-update.company-information.service.gov.uk/company/05012879',
};
