<script lang="ts">
  import { Globe } from '@lucide/svelte';

  interface Props {
    currentLang: 'es' | 'en';
  }

  let { currentLang }: Props = $props();

  function switchLang(target: 'es' | 'en') {
    if (target === currentLang) return;
    const currentPath = window.location.pathname;
    if (target === 'en') {
      window.location.pathname = `/en${currentPath === '/' ? '' : currentPath}`;
    } else {
      window.location.pathname = currentPath.replace(/^\/en/, '') || '/';
    }
  }
</script>

<div class="inline-flex items-center gap-1 text-xs">
  <Globe class="w-3.5 h-3.5 text-gray-400" />
  <button
    type="button"
    onclick={() => switchLang('es')}
    class={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
      currentLang === 'es' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
    }`}
  >
    ES
  </button>
  <span class="text-gray-600">|</span>
  <button
    type="button"
    onclick={() => switchLang('en')}
    class={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
      currentLang === 'en' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
    }`}
  >
    EN
  </button>
</div>
