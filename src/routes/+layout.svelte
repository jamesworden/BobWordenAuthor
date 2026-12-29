<script>
  import assistant from '@fontsource-variable/assistant/files/assistant-latin-wght-normal.woff2?url';
  import martel from '@fontsource/martel/files/martel-latin-600-normal.woff2?url';
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
  import './styles.css';
</script>

<svelte:head>
  <link rel="preload" href={assistant} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href={martel} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<a
  href="#main"
  class="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3 focus:underline"
>
  Skip to content
</a>

<div class="flex flex-col min-h-screen">
  <Header />

  <main id="main" class="flex flex-col w-full flex-1 mx-auto box-border">
    <slot />
  </main>

  <Footer />
</div>
