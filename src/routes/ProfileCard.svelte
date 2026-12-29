<script>
  import bob320 from '$lib/images/bob-worden-320.webp';
  import bob640 from '$lib/images/bob-worden-640.webp';
</script>

<section
  class="horisontal-bg px-6 shadow-xl flex flex-col relative bg-slate-200 mt-16"
>
  <img
    src={bob640}
    srcset="{bob320} 320w, {bob640} 640w"
    sizes="320px"
    width="640"
    height="480"
    loading="lazy"
    alt="Bob Worden outdoors beside the water"
    class="-mt-16 h-auto w-full max-w-xs"
  />

  <h2 class="text-gray-600 uppercase my-6">Bob Worden, Esq.</h2>

  <p class="uppercase font-semibold max-w-80">
    Bob is an award-winning mediator and arbitrator.
  </p>

  <p class="my-8 max-w-80">
    His careful analysis of detail, combined with his ability to explain complex
    situations simply and effectively, with fairness, good humor and
    consideration for all, make him a top choice to mediate disputes.
  </p>

  <hr class="h-px w-1/6 bg-slate-800" />
</section>
