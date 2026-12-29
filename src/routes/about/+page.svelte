<script>
  import Seo from '$lib/Seo.svelte';
  import { LAW_FIRM_URL, NAM_SCHEDULE_URL, NAM_URL, SITE_URL, SUPER_LAWYERS_URL, breadcrumbs, person } from '$lib/site';
  import ProfileCard from '../ProfileCard.svelte';
</script>

<Seo
  title="About Bob Worden - Mediator, Arbitrator & Author"
  description="After decades as a New York litigator, Bob Worden became a mediator and arbitrator, then wrote a book on what three American wars teach about settling disputes."
  type="profile"
  schema={[
    { '@type': 'ProfilePage', url: `${SITE_URL}/about`, mainEntity: person },
    breadcrumbs(['Home', '/'], ['About Bob', '/about'])
  ]}
/>

<section
  id="header"
  class="bw-page-content-width mx-auto flex flex-col md:flex-row justify-between gap-x-4 w-full"
>
  <div class="flex-1 px-4">
    <div class="py-16">
      <p class="uppercase text-gray-600 tracking-widest mb-4">
        Bob Worden, Esq.
      </p>

      <h1
        class="font-semibold text-gray-700 mb-4 text-3xl sm:text-4xl md:text-5xl"
      >
        About Bob Worden
      </h1>

      <h2 class="text-xl opacity-70">Award-Winning Mediator and Arbitrator</h2>
    </div>
  </div>
</section>

<section
  id="content"
  class="bw-page-content-width mx-auto flex flex-col md:flex-row justify-between gap-x-4 w-full"
>
  <div class="flex-1 px-4">
    <div class="flex flex-wrap gap-x-8">
      <p class="max-w-xl text-lg mb-8 md:mb-16">
        After decades of litigating in the Courts, representing individuals,
        insurance companies and corporations, Bob Worden became a Mediator,
        gratified to help settle lawsuits and eliminate the waste and pain of
        going to Court. Bob also became a reader of history, willing to wade
        through lengthy academic histories that bore most people, to find out what
        really happened that led to the fighting. Bob found that there were great
        similarities in the conflicts that led to these American wars with the
        conflicts that drive lawsuits. At the same time, recognizing that most
        people are turned off by the dates and events that they were forced to
        memorize in school, Bob wanted to share what he learned, to make it easy
        for his readers to know the key people, situations and the arguments which
        ignited the Revolutionary War, the Civil War and the Vietnam War. <br
        /><br /> Bob explains the stories of these wars in an entertaining, very readable
        way. Most readers will be happy to finally understand what these wars were
        all about. Observing that the political issues we deal with today are similar
        to those in dispute since America began, Bob explains the qualities which his
        readers should look for, to help choose better leaders going forward. <a href="/book" class="underline">How to Stop Wars and Save the World</a> is a good choice for college-level courses and
        for anyone who wants to become better at resolving disputes early, avoiding
        unnecessary expense and the risks of continuing to fight. It is also a good
        choice for students who want an engaging way to learn about these American
        wars, providing the perspective missing in most textbooks.
      </p>

      <div class="flex justify-around items-start flex-[1_1_23rem] mb-12">
        <ProfileCard />
      </div>
    </div>
  </div>
</section>

<section class="bw-page-content-width mx-auto w-full px-4 pb-16">
  <h2 class="font-semibold text-2xl mb-4">Schedule a mediation or arbitration</h2>
  <p class="mb-8 max-w-xl">
    <a href={NAM_SCHEDULE_URL} ping="/ping" class="underline">Schedule with Bob online</a> through National
    Arbitration and Mediation (NAM), or call NAM at
    <a href="tel:+18003582550" class="underline whitespace-nowrap">1-800-358-2550</a>.
  </p>

  <h2 class="font-semibold text-2xl mb-4">Professional profiles</h2>
  <p class="mb-2">Bob is also listed professionally as Robert P. Worden.</p>
  <ul class="list-disc pl-5">
    <li><a href={NAM_URL} ping="/ping" class="inline-block py-2 underline">National Arbitration and Mediation (NAM)</a></li>
    <li><a href={LAW_FIRM_URL} ping="/ping" class="inline-block py-2 underline">Perry, Van Etten, Rainis &amp; Kutner, LLP</a></li>
    <li><a href={SUPER_LAWYERS_URL} ping="/ping" class="inline-block py-2 underline">Super Lawyers</a></li>
  </ul>
</section>
