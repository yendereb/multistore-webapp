<script lang="ts">
  import { onMount } from 'svelte';
  import { X, Sparkles, ChevronRight, Layers, Menu, Flame } from '@lucide/svelte';
  import { uiState } from '../../stores/uiStore.svelte';

  interface Props {
    title?: string;
    closeText?: string;
  }

  let { title = 'Categorías', closeText = 'Cerrar' }: Props = $props();

  let activeTab = $state<'categories' | 'menu'>('categories');

  const categories = [
    { name: 'Autocultivo', href: '/autocultivo', icon: '🌱', count: 48 },
    { name: 'Smoke Shop', href: '/smokeshop', icon: '💨', count: 124 },
    { name: 'CBD Shop', href: '/cbd', icon: '💚', count: 86 },
    { name: 'Goteros y Tinturas', href: '/goteros', icon: '💧', count: 32 },
    { name: 'Cartuchos', href: '/cartuchos', icon: '🖊️', count: 64 },
    { name: 'Comestibles', href: '/comestibles', icon: '🍪', count: 42 },
    { name: 'Extractos y Wax', href: '/extractos', icon: '🍯', count: 28 },
    { name: 'Bebidas', href: '/bebidas', icon: '🥤', count: 18 },
    { name: 'Vitaminas y Suplementos', href: '/vitaminas-suplementeos', icon: '💊', count: 54 },
    { name: 'SuperFoods', href: '/superfoods', icon: '🍎', count: 22 },
    { name: 'Mascotas', href: '/mascotas', icon: '🐾', count: 15 },
    { name: 'Cuidado Personal', href: '/cuidado-personal', icon: '✨', count: 30 },
  ];

  const menuItems = [
    { name: 'Los más vendidos', href: '/lo-mas-vendido', badge: 'Top' },
    { name: 'Nuevos', href: '/nuevos', badge: 'New' },
    { name: 'Menos de 500 🔥', href: '/categoria/menos-de-500', isHot: true },
    { name: 'Ofertas', href: '/ofertas', badge: 'Hot', isHot: true },
    { name: 'Rewards', href: '/rewards' },
    { name: 'Envíos', href: '/envios' },
    { name: 'Testimonios', href: '/testimonios' },
    { name: 'Comprar de nuevo', href: '/comprar-de-nuevo' },
    { name: 'Vender', href: '/vender' },
    { name: 'Mis pedidos', href: '/mis-pedidos' },
    { name: 'Blog', href: '/blog' },
    { name: 'Ayuda', href: '/ayuda' },
  ];

  onMount(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && uiState.isCategoryOpen) {
        uiState.closeCategory();
      }
    }
    const handleOpen = () => uiState.openCategory();
    const handleClose = () => uiState.closeCategory();

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-category', handleOpen);
    window.addEventListener('close-category', handleClose);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-category', handleOpen);
      window.removeEventListener('close-category', handleClose);
    };
  });
</script>

{#if uiState.isCategoryOpen}
  <!-- Backdrop -->
  <div
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
    onclick={() => uiState.closeCategory()}
    role="button"
    tabindex="0"
    onkeydown={(e) => e.key === 'Escape' && uiState.closeCategory()}
    aria-label="Cerrar menú de categorías"
  ></div>

  <!-- Left Drawer Panel -->
  <aside
    class="fixed top-0 bottom-0 left-0 z-50 w-full max-w-sm sm:max-w-md bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col transition-transform duration-300 transform translate-x-0"
    role="dialog"
    aria-modal="true"
    aria-label={title}
  >
    <!-- Drawer Header -->
    <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/80">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-emerald-600/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <Layers class="w-4 h-4" />
        </div>
        <span class="text-base font-bold text-gray-900 dark:text-gray-100">{title}</span>
      </div>

      <button
        type="button"
        onclick={() => uiState.closeCategory()}
        class="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        aria-label={closeText}
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- Navigation Tabs -->
    <div class="grid grid-cols-2 p-1.5 mx-4 mt-3 rounded-xl bg-gray-100 dark:bg-gray-800/60 text-xs font-semibold">
      <button
        type="button"
        onclick={() => (activeTab = 'categories')}
        class={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer ${
          activeTab === 'categories'
            ? 'bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 shadow-xs'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-100'
        }`}
      >
        <Layers class="w-3.5 h-3.5" />
        <span>Categorías</span>
      </button>
      <button
        type="button"
        onclick={() => (activeTab = 'menu')}
        class={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer ${
          activeTab === 'menu'
            ? 'bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 shadow-xs'
            : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-100'
        }`}
      >
        <Menu class="w-3.5 h-3.5" />
        <span>Menú Principal</span>
      </button>
    </div>

    <!-- Drawer Content List -->
    <div class="flex-1 overflow-y-auto px-4 py-3 divide-y divide-gray-100 dark:divide-gray-800/50">
      {#if activeTab === 'categories'}
        <div class="space-y-1">
          {#each categories as cat}
            <a
              href={cat.href}
              onclick={() => uiState.closeCategory()}
              class="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group"
            >
              <div class="flex items-center gap-3">
                <span class="text-lg">{cat.icon}</span>
                <span class="text-sm font-medium">{cat.name}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-400 dark:text-gray-500 group-hover:text-emerald-500 font-medium">
                  {cat.count}
                </span>
                <ChevronRight class="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-emerald-500 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>
          {/each}
        </div>
      {:else}
        <div class="space-y-1">
          {#each menuItems as item}
            <a
              href={item.href}
              onclick={() => uiState.closeCategory()}
              class="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group"
            >
              <span class="text-sm font-medium">{item.name}</span>
              <div class="flex items-center gap-2">
                {#if item.badge}
                  <span
                    class={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.isHot
                        ? 'bg-rose-500 text-white shadow-xs'
                        : 'bg-emerald-500 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                {/if}
                <ChevronRight class="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-emerald-500 transition-transform group-hover:translate-x-0.5" />
              </div>
            </a>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Drawer Footer Promo -->
    <div class="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-900/60 text-xs">
      <div class="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
        <Sparkles class="w-4 h-4" />
        <span>Garantía Cannaland</span>
      </div>
      <p class="text-gray-500 dark:text-gray-400 text-[11px] leading-relaxed">
        Productos certificados con trazabilidad de laboratorio y entrega discreta garantizada.
      </p>
    </div>
  </aside>
{/if}
