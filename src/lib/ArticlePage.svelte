<script lang="ts">
  import { page } from '$app/stores';
  import Seo from '$lib/Seo.svelte';
  import { articles, formatDate, getArticle } from '$lib/articles';
  import { SITE_URL, author, breadcrumbs } from '$lib/site';

  // Taken from the URL, so a copied article can't keep the old article's details.
  const slug = $page.url.pathname.split('/').pop() ?? '';
  const article = getArticle(slug);
  const path = `/articles/${slug}`;
  // The next older essay; the oldest leads back to the newest.
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
</script>

<Seo
  title="{article.title} - Bob Worden"
  description={article.description}
  type="article"
  published={article.date}
  modified={article.updated}
  schema={[
    {
      '@type': 'Article',
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: article.updated ?? article.date,
      mainEntityOfPage: SITE_URL + path,
      author
    },
    breadcrumbs(['Home', '/'], ['Articles', '/articles'], [article.title, path])
  ]}
/>

<div class="bw-page-content-width mx-auto py-12 px-4">
  <article class="bg-white shadow-lg p-6 md:p-12 max-w-2xl mx-auto">
    <h1 class="font-semibold text-3xl md:text-4xl text-gray-800 mb-4">
      {article.title}
    </h1>
    <p class="text-gray-600 mb-8">
      By: <a href="/about" class="underline">Bob Worden, Esq.</a> ©
      <time datetime={article.date}>{formatDate(article.date)}</time>
    </p>

    <div class="max-w-prose text-lg text-gray-700 space-y-4">
      <slot />
    </div>

    <div class="mt-12 pt-8 border-t border-gray-300 flex flex-col gap-4">
      <p>
        Bob Worden is the author of
        <a href="/book" class="text-yellow-700 underline font-semibold"
          >How to Stop Wars and Save the World</a
        >.
      </p>
      {#if next !== article}
        <p>
          Read next:
          <a href="/articles/{next.slug}" class="text-yellow-700 underline font-semibold">{next.title}</a>
        </p>
      {/if}
      <a href="/articles" class="w-fit py-2 text-yellow-700 hover:text-yellow-800 font-semibold">
        ← All articles
      </a>
    </div>
  </article>
</div>
