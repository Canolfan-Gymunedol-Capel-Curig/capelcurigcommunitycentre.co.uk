export const langs = ['en', 'cy'] as const;
export type Lang = (typeof langs)[number];

/** Pages that appear in the menu, in menu order. Each key is also the page's URL segment. */
export const menuPages = [
  'index',
  'facilities',
  'bookings',
  'location',
  'agm',
] as const;
export type PageKey = (typeof menuPages)[number];

/** English lives at the root, Welsh under /cy/. Mirrors the files in src/pages. */
export function pagePath(lang: Lang, page: PageKey): string {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return page === 'index' ? `${prefix}/` : `${prefix}/${page}/`;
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
    close: 'Close',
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
    close: 'Cau',
    centreName: 'Canolfan Gymunedol Capel Curig',
    footer: {
      copyright: 'Hawlfraint',
      companyNumber: 'Rhif cwmni',
      charityNumber: 'Rhif elusen gofrestredig',
    },
  },
} as const;
