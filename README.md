# bobworden.com

A static SvelteKit site: every page is prerendered and ships no client-side JavaScript.
Requires Node 22 or newer to deploy (Wrangler needs it).

### Add an article

1. Add an entry to `src/lib/articles.ts` (slug, title, date, description, excerpt).
2. Create `src/routes/articles/<slug>/+page.svelte`, copying an existing article
   and replacing its text. The folder name must match the slug.

The home page (newest four), `/articles`, sitemap, search tags and structured data update themselves.
When an article's text changes meaningfully, set `updated` on its entry.

### Deploy (Cloudflare Workers static assets)

1. Run `npx wrangler login` once.
2. Run `npm run deploy`.

Settings live in `wrangler.jsonc`, `static/_headers` and `static/_redirects`.
