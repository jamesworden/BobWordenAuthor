export const SITE_URL = 'https://www.bobworden.com';
export const EMAIL = 'bob@bobworden.com';
export const AMAZON_URL = 'https://www.amazon.com/dp/1917505639';
export const NAM_URL = 'https://www.namadr.com/neutrals/bob-worden-esq/';
/** The "Schedule this Neutral" link on Bob's NAM profile. */
export const NAM_SCHEDULE_URL = 'https://www.namadr.com/new-matter/?schedule=bob-worden-esq';
export const SUPER_LAWYERS_URL =
  'https://profiles.superlawyers.com/new-york/melville/lawyer/robert-p-worden/2002b209-2407-432d-b0bd-5eec0cc0383f.html';
export const LAW_FIRM_URL = 'https://pvrklaw.com/attorney/robert-worden/';

const PERSON_ID = `${SITE_URL}/about#bob-worden`;
const BOOK_ID = `${SITE_URL}/book#book`;

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Bob Worden',
  alternateName: 'Robert P. Worden',
  honorificSuffix: 'Esq.',
  jobTitle: ['Author', 'Mediator', 'Arbitrator'],
  description:
    'New York mediator and arbitrator, and author of How to Stop Wars and Save the World.',
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/bob-worden.jpg`,
  sameAs: [NAM_URL, LAW_FIRM_URL, SUPER_LAWYERS_URL]
};

/** Short reference to `person`, for pages that only credit Bob as the author. */
export const author = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  url: person.url
};

export const book = {
  '@type': 'Book',
  '@id': BOOK_ID,
  name: 'How to Stop Wars and Save the World: Lessons in Negotiation, Settlement and Leadership',
  author,
  isbn: '9781917505635',
  bookFormat: 'https://schema.org/Paperback',
  inLanguage: 'en',
  url: `${SITE_URL}/book`,
  image: `${SITE_URL}/images/book-cover.jpg`,
  sameAs: AMAZON_URL
};

export function breadcrumbs(...items: [name: string, path: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: SITE_URL + path
    }))
  };
}
