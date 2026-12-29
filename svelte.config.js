import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    // Root-relative asset URLs, so 404.html works at any URL depth.
    paths: { relative: false },
    // Inline all CSS. During a deploy, Cloudflare can briefly serve an old page whose
    // stylesheet is already gone, which would show visitors an unstyled site.
    inlineStyleThreshold: Infinity
  }
};

export default config;
