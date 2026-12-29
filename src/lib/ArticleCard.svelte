<script lang="ts">
  import { formatDate, type Article } from '$lib/articles';

  export let article: Article;
  /** Heading level, so the outline stays correct wherever the card is used. */
  export let heading: 'h2' | 'h3' = 'h3';
</script>

<a
  href="/articles/{article.slug}"
  class="group block bg-gray-50 shadow-lg hover:shadow-xl transition-all p-6 border-l-4 border-yellow-700"
>
  <svelte:element
    this={heading}
    class="font-semibold text-xl md:text-2xl text-gray-800 mb-3 group-hover:text-yellow-700 transition"
  >
    {article.title}
  </svelte:element>
  <p class="text-gray-600 text-sm mb-4">
    <time datetime={article.date}>{formatDate(article.date)}</time>
  </p>
  <p class="text-gray-700 mb-4">{article.excerpt}</p>
  <span class="text-yellow-700 font-semibold group-hover:underline">Read the essay →</span>
</a>
