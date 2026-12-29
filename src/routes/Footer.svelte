<script>
  import { EMAIL, NAM_SCHEDULE_URL, NAM_URL } from '$lib/site';

  const year = new Date().getFullYear();
</script>

<footer id="contact" class="flex justify-center py-5 bg-slate-800 text-gray-300">
  <div class="w-full px-6 max-w-6xl">
    <div class="flex flex-col md:flex-row md:justify-between gap-4">
      <div class="md:shrink-0">
        <h2 class="text-white font-medium text-base">Contact Bob</h2>
        <!-- email_off stops Cloudflare replacing the address with "[email protected]" for non-JS readers. -->
        {@html '<!--email_off-->'}
        <a href="mailto:{EMAIL}" ping="/ping" class="inline-block py-2.5 md:py-1 underline hover:text-white">{EMAIL}</a>
        {@html '<!--/email_off-->'}
      </div>

      <div>
        <h2 class="text-white font-medium text-base">
          Mediation &amp; Arbitration, through National Arbitration and Mediation (NAM)
        </h2>
        <address class="not-italic">
          <p class="py-1">990 Stewart Avenue, 1st Floor, Garden City, NY&nbsp;11530</p>
          <div class="flex flex-wrap gap-x-5">
            <a href="tel:+18003582550" class="py-2.5 md:py-1 underline hover:text-white">1-800-358-2550</a>
            {@html '<!--email_off-->'}
            <a href="mailto:customerservice@namadr.com" class="py-2.5 md:py-1 underline hover:text-white"
              >customerservice@namadr.com</a
            >
            {@html '<!--/email_off-->'}
            <a href={NAM_URL} ping="/ping" class="py-2.5 md:py-1 underline hover:text-white">Bob's NAM profile</a>
            <a href={NAM_SCHEDULE_URL} ping="/ping" class="py-2.5 md:py-1 underline hover:text-white">Schedule with Bob</a>
          </div>
        </address>
      </div>
    </div>

    <p class="mt-3 pt-3 border-t border-slate-600 text-sm">
      Copyright © {year} Bob Worden Esq. All Rights Reserved. No legal advice given without private
      retainer.
    </p>
  </div>
</footer>
