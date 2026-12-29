<script>
  import { page } from '$app/stores';

  const links = [
    ['Home', '/'],
    ['Articles', '/articles'],
    ['Book', '/book'],
    ['About Bob', '/about'],
    ['Resources', '/resources'],
    ['Contact', '#contact']
  ];

  $: path = $page.url.pathname;
</script>

<header class="flex justify-center font-semibold border-b border-gray-300 bg-white md:sticky top-0 z-10">
  <div
    class="w-full flex flex-col md:flex-row md:justify-between md:items-center bw-page-content-width px-4 py-1 whitespace-nowrap"
  >
    <a href="/" class="uppercase no-underline py-2">Bob Worden, Esq.</a>

    <nav aria-label="Main">
      <ul class="list-none flex flex-wrap gap-x-3 md:gap-x-8 p-0">
        {#each links as [label, href]}
          <!-- On phones the name above is the home link, which leaves room for Contact on one row. -->
          <li class:max-sm:hidden={href === '/'}>
            <a
              {href}
              class="block py-3 hover:underline underline-offset-4"
              class:underline={path === href}
              aria-current={path === href ? 'page' : undefined}>{label}</a
            >
          </li>
        {/each}
      </ul>
    </nav>
  </div>
</header>
