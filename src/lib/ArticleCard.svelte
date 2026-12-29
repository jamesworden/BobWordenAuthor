<script lang="ts">
  import { formatDate, type Article } from '$lib/articles';

  export let article: Article;
  /** Heading level, so the outline stays correct wherever the card is used. */
  export let heading: 'h2' | 'h3' = 'h3';
</script>

<!-- The title is the link and its ::after covers the card, so screen readers hear a short name. -->
<div
  class="group relative bg-gray-50 shadow-lg hover:shadow-xl transition-all p-6 border-l-4 border-yellow-700"
>
  <svelte:element
    this={heading}
    class="font-semibold text-xl md:text-2xl text-gray-800 mb-3"
  >
    <a
      href="/articles/{article.slug}"
      class="after:absolute after:inset-0 group-hover:text-yellow-700 transition">{article.title}</a
    >
  </svelte:element>
  <p class="text-gray-600 text-sm mb-4">
    <time datetime={article.date}>{formatDate(article.date)}</time>
  </p>
  <p class="text-gray-700 mb-4">{article.excerpt}</p>
  <span aria-hidden="true" class="text-yellow-700 font-semibold group-hover:underline">Read the essay →</span>
</div>
