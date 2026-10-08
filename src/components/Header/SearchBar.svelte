<script lang="ts">
  import { Search, X, Flame } from '@lucide/svelte';

  interface Props {
    placeholder?: string;
    searchBtnText?: string;
    popularText?: string;
  }

  let {
    placeholder = 'Buscar en cannaland.mx...',
    searchBtnText = 'Buscar',
    popularText = 'Búsquedas populares:',
  }: Props = $props();

  let searchQuery = $state('');
  let isFocused = $state(false);

  const popularSearches = [
    'CBD',
    'Gomitas',
    'Vape',
    'Cartucho',
    'Mascotas',
    'THC',
    'Gotero',
    'Extractos',
  ];

  function handleSelectTag(tag: string) {
    searchQuery = tag;
  }

  function handleClear() {
    searchQuery = '';
  }
</script>

<div class="relative w-full max-w-2xl mx-auto">
  <form
    action="/buscar"
    method="get"
    class="relative flex items-center w-full bg-white dark:bg-gray-800/90 rounded-2xl border-2 border-emerald-500/30 dark:border-emerald-500/30 focus-within:border-emerald-500 shadow-sm shadow-emerald-500/5 transition-all duration-200"
  >
    <div class="pl-4 text-emerald-600 dark:text-emerald-400">
      <Search class="w-5 h-5" />
    </div>

    <input
      type="search"
      name="q"
      bind:value={searchQuery}
      onfocus={() => (isFocused = true)}
      onblur={() => setTimeout(() => (isFocused = false), 200)}
      {placeholder}
      class="w-full py-2.5 px-3 bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none"
      autocomplete="off"
    />

    {#if searchQuery}
      <button
        type="button"
        onclick={handleClear}
        class="p-1.5 mr-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
        aria-label="Limpiar búsqueda"
      >
        <X class="w-4 h-4" />
      </button>
    {/if}

    <button
      type="submit"
      class="primary-button m-1 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
    >
      <span>{searchBtnText}</span>
    </button>
  </form>

  <!-- Popular search pills -->
  <div class="hidden md:flex items-center gap-1.5 mt-2 text-xs text-gray-500 dark:text-gray-400 overflow-x-auto no-scrollbar">
    <span class="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider shrink-0">
      <Flame class="w-3 h-3" />
      {popularText}
    </span>
    <div class="flex items-center gap-1.5 flex-wrap">
      {#each popularSearches as tag}
        <button
          type="button"
          onclick={() => handleSelectTag(tag)}
          class="px-2 py-0.5 rounded-full text-[11px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200/50 dark:border-emerald-800/40 transition-colors cursor-pointer"
        >
          {tag}
        </button>
      {/each}
    </div>
  </div>
</div>
