<script>
  import cover320 from '$lib/images/book-cover-320.webp';
  import cover640 from '$lib/images/book-cover-640.webp';
  import Seo from '$lib/Seo.svelte';
  import { AMAZON_URL, book, breadcrumbs } from '$lib/site';
</script>

<Seo
  title="How to Stop Wars and Save the World - Book by Bob Worden"
  description="What the Revolution, the Civil War and Vietnam teach about negotiation, settlement and leadership. A readable history by mediator Bob Worden, in paperback, Kindle and audiobook."
  type="book"
  image="/images/book-social.jpg"
  imageAlt="Cover of How to Stop Wars and Save the World by Bob Worden"
  schema={[book, breadcrumbs(['Home', '/'], ['Book', '/book'])]}
/>

<div class="bw-page-content-width mx-auto w-full py-12 px-4">
  <!-- Book Header Section -->
  <section class="mb-12">
    <div class="flex flex-col md:flex-row gap-8 items-start">
      <!-- Book Cover -->
      <!-- Fixed width reserves the cover's space before it loads. -->
      <div class="flex-shrink-0 w-48 md:w-[18.5rem] max-w-full">
        <div class="bg-slate-600 p-3 shadow-lg max-w-xs">
          <img
            src={cover640}
            srcset="{cover320} 320w, {cover640} 640w"
            sizes="(min-width: 54.75em) 296px, 192px"
            width="640"
            height="1031"
            fetchpriority="high"
            alt="Cover of How to Stop Wars and Save the World by Bob Worden"
            class="w-full h-auto -mt-6 -ml-6"
          />
        </div>
      </div>

      <!-- Book Info -->
      <div class="flex-1">
        <p class="uppercase text-gray-600 tracking-widest mb-2 text-sm">
          <span>By Bob Worden</span>
        </p>

        <h1 class="font-semibold text-gray-700 text-3xl md:text-4xl mb-3">
          How to Stop Wars and Save the World
        </h1>

        <h2 class="text-xl text-gray-600 mb-6">
          Lessons in Negotiation, Settlement and Leadership
        </h2>

        <p class="text-gray-600 mb-6">Paperback, Kindle and audiobook · <span class="whitespace-nowrap">ISBN 978-1-917505-63-5</span> (paperback) · Copyright © 2024</p>

        <a
          href={AMAZON_URL} ping="/ping"
          class="inline-block text-white bg-yellow-700 border-2 border-yellow-700 hover:border-yellow-800 py-3 px-8 uppercase tracking-wide shadow-lg font-bold motion-safe:hover:scale-105 hover:bg-yellow-800 transition">
          Order on Amazon
        </a>
      </div>
    </div>
  </section>

  <!-- Now Available on Amazon Section -->
  <section id="read-more" class="bg-slate-800 py-12 px-8 md:p-12 mb-12">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
      <div>
        <h2 class="font-semibold mb-4 text-2xl">
          <a href={AMAZON_URL} ping="/ping" class="hover:text-yellow-500 transition">Now available on Amazon.</a>
        </h2>
        <hr class="h-px w-1/6 bg-white" />
      </div>

      <div class="max-w-xl">
        In this book, <a class="underline hover:text-yellow-500 transition" href={AMAZON_URL} ping="/ping">How to Stop Wars and Save the World</a>, Bob Worden analyzes
        the conflicts which led to fighting three American wars. He reveals
        surprising stories which most people don't know. Learn how to settle
        disputes of any kind, while learning the key facts and circumstances which
        ignited the Revolutionary, Civil and Vietnam Wars.
      </div>

      <div class="max-w-xl">
        Using the mistakes leaders made in these conflicts, Bob explains
        principles of settlement and negotiation, and demonstrates
        why settlement, if possible, is always preferable to going to war. Bob
        avoids unnecessary details and dates, and tells the stories behind the
        wars, captivating readers, who are fascinated to learn what these wars
        were all about, and why we need to settle, rather than fight, whenever
        possible.
      </div>
    </div>
  </section>

  <p class="text-lg text-gray-700">
    See the <a href="/resources" class="underline">histories and lectures behind the book</a>, or read
    <a href="/articles" class="underline">Bob's essays</a>.
  </p>
</div>
