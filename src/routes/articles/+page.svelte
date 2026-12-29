<script>
  import ArticleCard from '$lib/ArticleCard.svelte';
  import Seo from '$lib/Seo.svelte';
  import { articles } from '$lib/articles';
  import { breadcrumbs } from '$lib/site';
</script>

<Seo
  title="Articles on History and Politics by Bob Worden"
  description="Essays by Bob Worden, mediator and author, on American history, conflict, leadership and modern politics."
  schema={[breadcrumbs(['Home', '/'], ['Articles', '/articles'])]}
/>

<section class="bw-page-content-width mx-auto w-full px-4 py-12">
  <h1 class="font-semibold text-gray-700 mb-4 text-3xl sm:text-4xl md:text-5xl">Articles</h1>
  <p class="text-lg text-gray-700 mb-8 max-w-2xl">
    Commentaries by Bob Worden on American history, conflict and politics.
  </p>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    {#each articles as article}
      <ArticleCard {article} heading="h2" />
    {/each}
  </div>
</section>
