<script>
  import { EMAIL, NAM_URL } from '$lib/site';

  const year = new Date().getFullYear();
</script>

<footer class="flex justify-center py-8 bg-slate-800 text-gray-300">
  <div class="w-full px-6 max-w-6xl flex flex-col md:flex-row md:justify-between gap-6">
    <div class="md:max-w-xs md:shrink-0">
      <h2 class="text-white font-medium mb-2">Contact Bob</h2>
      <!-- email_off stops Cloudflare replacing the address with "[email protected]" for non-JS readers. -->
      {@html '<!--email_off-->'}
      <a href="mailto:{EMAIL}" class="inline-block py-2 underline hover:text-white">{EMAIL}</a>
      {@html '<!--/email_off-->'}
    </div>

    <div class="md:max-w-xs">
      <h2 class="text-white font-medium mb-2">Mediation &amp; Arbitration</h2>
      <p>Scheduled through National Arbitration and Mediation (NAM):</p>
      <address class="not-italic mt-2">990 Stewart Avenue, 1st Floor<br />Garden City, NY 11530</address>
      {@html '<!--email_off-->'}
      <a href="mailto:customerservice@namadr.com" class="inline-block py-2 underline hover:text-white"
        >customerservice@namadr.com</a
      ><br />
      {@html '<!--/email_off-->'}
      <a href="tel:+18003582550" class="inline-block py-2 underline hover:text-white"
        >1-800-358-2550</a
      ><br />
      <a href={NAM_URL} class="inline-block py-2 underline hover:text-white">Bob's NAM profile</a>
    </div>

    <div class="md:max-w-xs">
      <h2 class="text-white font-medium mb-2">Legal Notice</h2>
      <p>No legal advice given without private retainer.</p>
      <p class="mt-4">Copyright © {year} Bob Worden Esq. All Rights Reserved.</p>
    </div>
  </div>
</footer>
