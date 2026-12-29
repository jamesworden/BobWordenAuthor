<script>
  import ArticleCard from '$lib/ArticleCard.svelte';
  import BookCard from '$lib/BookCard.svelte';
  import Seo from '$lib/Seo.svelte';
  import { articles } from '$lib/articles';
  import { LAW_FIRM_URL, NAM_SCHEDULE_URL, NAM_URL, SITE_URL, SUPER_LAWYERS_URL, person } from '$lib/site';
  import TriangleGraphic from './TriangleGraphic.svelte';

  const profiles = [
    { name: 'Mediation & Arbitration', detail: 'National Arbitration and Mediation (NAM)', href: NAM_URL, bg: 'bg-slate-700' },
    { name: 'Law Firm', detail: 'Perry, Van Etten, Rainis & Kutner, LLP', href: LAW_FIRM_URL, bg: 'bg-slate-600' },
    { name: 'Attorney Profile', detail: 'Super Lawyers', href: SUPER_LAWYERS_URL, bg: 'bg-slate-500' }
  ];
</script>

<Seo
  title="Bob Worden - Author, Mediator & Arbitrator in New York"
  description="Bob Worden is a New York mediator and arbitrator, and the author of How to Stop Wars and Save the World. Read his essays on American history and politics."
  schema={[
    { '@type': 'WebSite', name: 'Bob Worden', alternateName: 'bobworden.com', url: `${SITE_URL}/` },
    person
  ]}
/>

<!-- Hero Section -->
<section class="flex bw-page-content-width md:mx-auto w-full">
  <section class="bw-diagonal-bg py-8 pr-8 md:pl-8 flex flex-1">
    <div class="py-16 bg-gray-50 flex flex-col justify-between flex-1 px-4 md:px-8">
      <div class="px-4 max-w-4xl">
        <p class="uppercase text-gray-600 tracking-widest mb-4">
          <span>Welcome</span>
        </p>

        <h1 class="font-semibold text-gray-700 text-4xl sm:text-5xl md:text-6xl mb-6">
          Bob Worden, Esq.
        </h1>

        <h2 class="text-2xl md:text-3xl text-gray-600 mb-8">
          Author, Mediator, Arbitrator & Settlement Counsel
        </h2>

        <p class="text-lg text-gray-700 mb-8 max-w-2xl">
          Bob Worden is a New York mediator and arbitrator, and the author of
          <a href="/book" class="underline">How to Stop Wars and Save the World</a>. He writes essays
          on American history and politics.
        </p>

        <div class="flex flex-wrap gap-4">
          <a
            href="/book"
            class="text-white bg-yellow-700 border-2 border-yellow-700 hover:border-yellow-800 py-3 px-4 sm:px-8 uppercase tracking-wide shadow-lg font-bold motion-safe:hover:scale-105 hover:bg-yellow-800 transition">
            View Book
          </a>
          <a
            href="/about"
            class="text-gray-700 bg-white border-2 border-gray-700 py-3 px-4 sm:px-8 uppercase tracking-wide shadow-lg font-bold motion-safe:hover:scale-105 hover:bg-gray-100 transition">
            About Bob
          </a>
        </div>
      </div>

      <div class="justify-end md:pr-16 hidden md:flex">
        <TriangleGraphic />
      </div>
    </div>
  </section>
</section>

<!-- Latest Commentaries Section -->
<section class="bg-white py-12 md:p-12">
  <div class="bw-page-content-width mx-auto px-4">
    <h2 class="font-semibold text-3xl md:text-4xl mb-8 text-gray-800">Latest Commentaries</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      {#each articles.slice(0, 4) as article}
        <ArticleCard {article} />
      {/each}
    </div>

    <div class="mt-8">
      <BookCard />
    </div>
  </div>
</section>

<!-- Mediation Section -->
<section class="py-12 md:p-12 bg-gray-50">
  <div class="bw-page-content-width mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
    <div class="px-4">
      <h2 class="font-semibold mb-4 max-w-xl text-2xl md:text-3xl">
        Mediation resolves conflict fast.
      </h2>
      <hr class="h-px w-1/6 bg-black" />
    </div>

    <div class="px-4 max-w-xl">
      Mediation is when a neutral person with special knowledge seeks to resolve
      a lawsuit or other dispute, by meeting with the parties in order to obtain
      a swift and fair negotiated settlement.
    </div>

    <div class="px-4 max-w-xl">
      Arbitration decides disputes with informal hearings before one arbitrator
      or several arbitrators. There is no jury. Arbitration is much quicker and much less expensive than
      going to trial before a Court. Unlike mediation, arbitration has no
      negotiation. The arbitrator hears the evidence in a case and decides if
      there will be any award and, if so, how much the award will be.
    </div>
  </div>
</section>

<!-- Experience Section -->
<section class="pb-16 px-4">
  <div class="bw-page-content-width mx-auto flex flex-col md:flex-row text-white shadow-xl">
    <div class="flex-1 bg-yellow-700 p-4 py-12 md:px-12">
      <h2 class="font-semibold text-3xl mb-4">Experience</h2>

      <p class="mb-4 max-w-xl">
        Mediator, Arbitrator and Settlement Counsel with a track record of early
        resolution of lawsuits, handling major cases throughout New York State.
        Extensive experience in high exposure, large-loss and catastrophic
        general liability, premises, motor vehicle and property damage claims.
        Areas of special interest include medical malpractice, products
        liability and construction accidents under New York's Labor Law.
      </p>

      <a href={NAM_SCHEDULE_URL} ping="/ping" class="block w-fit py-2 font-semibold underline underline-offset-4">Schedule with Bob through NAM →</a>
      <a href="/about" class="block w-fit py-2 no-underline italic">About Bob's experience →</a>
    </div>

    <div class="flex-1 flex flex-col">
      {#each profiles as { name, detail, href, bg }}
        <a
          {href}
          ping="/ping"
          class="flex-1 {bg} hover:bg-yellow-700 transition px-4 md:pl-8 flex items-center py-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <div class="h-20 border-l border-gray-300 mr-4"></div>
          <div>
            <h3 class="font-semibold">{name}</h3>
            <p>{detail} →</p>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>
