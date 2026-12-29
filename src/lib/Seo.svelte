<script lang="ts">
  import { page } from '$app/stores';
  import { SITE_URL } from '$lib/site';

  export let title: string;
  export let description: string;
  export let type: 'website' | 'article' | 'book' | 'profile' = 'website';
  export let image = '/images/bob-worden.jpg';
  export let imageAlt = 'Bob Worden';
  export let published: string | undefined = undefined;
  export let modified: string | undefined = undefined;
  /** schema.org nodes for this page. */
  export let schema: object[] = [];

  $: url = SITE_URL + $page.url.pathname;
  $: jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(
    /</g,
    '\\u003c'
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:site_name" content="Bob Worden" />
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={SITE_URL + image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  {#if published}
    <meta property="article:published_time" content={published} />
    <meta property="article:modified_time" content={modified ?? published} />
  {/if}
  {#if schema.length}
    {@html `<script type="application/ld+json">${jsonLd}</` + 'script>'}
  {/if}
</svelte:head>
