export const langs = ['en', 'cy'] as const;
export type Lang = (typeof langs)[number];

/** Pages that appear in the side menu, in menu order. */
export const menuPages = [
  'index',
  'facilities',
  'bookings',
  'location',
  'agm',
] as const;
export type PageKey = (typeof menuPages)[number];

/** URL segment of each page. English lives at the root, Welsh under /cy/. */
const slugs: Record<PageKey, string> = {
  index: '',
  facilities: 'facilities',
  bookings: 'bookings',
  location: 'location',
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
      facilities: 'Facilities',
      bookings: 'Booking',
      location: 'Location',
      agm: 'AGMs',
    } satisfies Record<PageKey, string>,
    backToTop: 'Back to top',
    centreName: 'Capel Curig Community Centre',
    footer: {
      copyright: 'Copyright',
      companyNumber: 'Company number',
      charityNumber: 'Registered charity number',
    },
  },
  cy: {
    name: 'Cymraeg',
    code: 'CY',
    menu: {
      index: 'Hafan',
      facilities: 'Cyfleusterau',
      bookings: 'Bwcio',
      location: 'Lleoliad',
      agm: 'CCB',
    } satisfies Record<PageKey, string>,
    backToTop: "Yn ôl i'r brig",
    centreName: 'Canolfan Gymunedol Capel Curig',
    footer: {
      copyright: 'Hawlfraint',
      companyNumber: 'Rhif cwmni',
      charityNumber: 'Rhif elusen gofrestredig',
    },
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

/** The registered charity, as listed by the Charity Commission for England and Wales. */
export const charity = {
  number: '1103527',
  url: 'https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/4007611',
};
