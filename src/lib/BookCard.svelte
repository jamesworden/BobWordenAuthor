<script>
  import cover320 from '$lib/images/book-cover-320.webp';
</script>

<div
  class="group relative flex flex-wrap gap-5 md:gap-8 items-start bg-gray-50 shadow-lg hover:shadow-xl transition-all p-6 border-l-4 border-yellow-700"
>
  <img
    src={cover320}
    width="320"
    height="516"
    loading="lazy"
    alt=""
    class="w-24 md:w-28 h-auto shrink-0"
  />
  <!-- Wraps below the cover when the reader enlarges the text. -->
  <div class="flex-[1_1_9rem]">
    <h2 class="font-semibold text-xl md:text-2xl text-gray-800 mb-3">
      <a href="/book" class="after:absolute after:inset-0 group-hover:text-yellow-700 transition">
        How to Stop Wars and Save the World
      </a>
    </h2>
    <p class="text-gray-700 mb-4 max-w-2xl">
      Bob Worden's book on what the Revolutionary War, the Civil War and the Vietnam War teach about
      negotiation, settlement and leadership.
    </p>
    <span aria-hidden="true" class="text-yellow-700 font-semibold group-hover:underline">About the book →</span>
  </div>
</div>
