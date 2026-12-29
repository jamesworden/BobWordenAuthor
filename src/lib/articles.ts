export interface Article {
  slug: string;
  title: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Set only when the text meaningfully changes, YYYY-MM-DD. */
  updated?: string;
  /** Search result description. */
  description: string;
  /** Teaser on the home and articles pages. */
  excerpt: string;
}

/** Sorted newest first. The home page, /articles and the sitemap all read this list. */
export const articles: Article[] = ([
  {
    slug: 'futility-of-violence',
    title: 'The Futility of Violence in the Quest for Change',
    date: '2026-10-02',
    description:
      'From the 1856 caning of Senator Charles Sumner to today, Bob Worden looks at political violence in America and argues for voting as the path to change.',
    excerpt:
      'Examining historical political violence in America and the power of voting as the true path to change. A look back at 150 years of American political conflict and what it teaches us today.'
  },
  {
    slug: 'french-revolution',
    title: 'Progressive Mistakes of the French Revolution',
    date: '2026-04-20',
    description:
      'Bob Worden examines the French Revolution and draws parallels to modern American politics.',
    excerpt:
      "Exploring the French Revolution's impractical reforms and drawing parallels to modern American politics. Why capable leadership matters more than ideology."
  }
] satisfies Article[]).sort((a, b) => b.date.localeCompare(a.date));

// Fail the build on a mistyped date instead of publishing "Invalid Date".
for (const { slug, date, updated } of articles) {
  for (const d of [date, updated ?? date]) {
    const parsed = new Date(`${d}T00:00:00Z`);
    if (isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== d) {
      throw new Error(`${slug}: bad date "${d}", use YYYY-MM-DD`);
    }
  }
}

export function getArticle(slug: string): Article {
  const article = articles.find((a) => a.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  });
}
