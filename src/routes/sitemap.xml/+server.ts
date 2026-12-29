import { articles } from '$lib/articles';
import { SITE_URL } from '$lib/site';

export const prerender = true;

export function GET() {
  const urls = [
    ...['/', '/book', '/articles', '/about', '/resources'].map((path) => ({ path, lastmod: '' })),
    ...articles.map((a) => ({ path: `/articles/${a.slug}`, lastmod: a.updated ?? a.date }))
  ];
  const body = urls
    .map(
      ({ path, lastmod }) =>
        `  <url><loc>${SITE_URL}${path}</loc>${lastmod && `<lastmod>${lastmod}</lastmod>`}</url>`
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}
