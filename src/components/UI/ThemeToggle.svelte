<script lang="ts">
  import { onMount } from 'svelte';
  import { Sun, Moon } from '@lucide/svelte';

  let currentTheme = $state<'light' | 'dark'>('dark');

  onMount(() => {
    // Check initial state from document element or localStorage
    if (document.documentElement.classList.contains('dark')) {
      currentTheme = 'dark';
    } else {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        currentTheme = 'dark';
        document.documentElement.classList.add('dark');
      } else {
        currentTheme = 'light';
        document.documentElement.classList.remove('dark');
      }
    }
  });

  function toggle() {
    if (currentTheme === 'dark') {
      currentTheme = 'light';
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', 'light');
    } else {
      currentTheme = 'dark';
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', 'dark');
    }
  }
</script>

<button
  type="button"
  onclick={toggle}
  class="relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 border border-emerald-500/30 hover:border-emerald-400 bg-white/10 hover:bg-white/20 text-emerald-400 hover:text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
  aria-label={`Cambiar a modo ${currentTheme === 'dark' ? 'claro' : 'oscuro'}`}
  title={`Cambiar a modo ${currentTheme === 'dark' ? 'claro' : 'oscuro'}`}
>
  {#if currentTheme === 'dark'}
    <Sun class="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
    <span class="hidden sm:inline text-[11px] text-emerald-50">Claro</span>
  {:else}
    <Moon class="w-3.5 h-3.5 text-emerald-300" />
    <span class="hidden sm:inline text-[11px] text-emerald-50">Oscuro</span>
  {/if}
</button>
