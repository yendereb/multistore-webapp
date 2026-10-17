<script lang="ts">
  import { ChevronLeft, ChevronRight, ShoppingBag, Check, Star } from '@lucide/svelte';
  import { uiState } from '../../stores/uiStore.svelte';
  import type { ProductSummary } from '../../lib/types';

  interface Props {
    title: string;
    products: ProductSummary[];
    lang?: 'es' | 'en';
    viewAllHref?: string;
  }

  let {
    title,
    products = [],
    lang = 'es',
    viewAllHref = '/lo-mas-vendido',
  }: Props = $props();

  let sliderRef = $state<HTMLDivElement | null>(null);
  let addedIds = $state<Record<string, boolean>>({});

  const isEn = $derived(lang === 'en');

  function scroll(direction: 'left' | 'right') {
    if (!sliderRef) return;
    const scrollAmount = sliderRef.clientWidth * 0.75;
    sliderRef.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  }

  function handleAddToCart(product: ProductSummary) {
    const imageUrl = product.images?.[0] || 'https://cannaland.mx/wp-content/uploads/2025/06/logo-cannaland-e1788554267313.webp';
    const price = product.base_price ?? 99.0;
    const category = product.category_name || product.store_name || 'Cannaland';

    const item = {
      id: product.id,
      name: product.name,
      price: price,
      imageUrl: imageUrl,
      category: category,
      quantity: 1,
    };

    uiState.addToCart(item);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('add-to-cart', { detail: item }));
      window.dispatchEvent(new CustomEvent('open-cart'));
    }

    // Flash added state for feedback
    addedIds[product.id] = true;
    setTimeout(() => {
      addedIds[product.id] = false;
    }, 1500);
  }

  function formatPrice(val?: number) {
    const num = val ?? 0;
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(num);
  }
</script>

<div class="w-full">
  <!-- Section Header -->
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
    <div>
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <h3 class="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
          {title}
        </h3>
        <span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
          {products.length} {isEn ? 'items' : 'productos'}
        </span>
      </div>
    </div>

    <!-- Navigation controls & View All link -->
    <div class="flex items-center gap-3">
      <a
        href={viewAllHref}
        class="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors inline-flex items-center gap-1 group"
      >
        <span>{isEn ? 'View all' : 'Ver catálogo'}</span>
        <span class="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
      </a>

      <!-- Slider Arrows -->
      <div class="hidden sm:flex items-center gap-1.5 border border-gray-200 dark:border-gray-700 rounded-xl p-0.5 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xs">
        <button
          type="button"
          onclick={() => scroll('left')}
          class="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
          aria-label={isEn ? 'Previous products' : 'Productos anteriores'}
        >
          <ChevronLeft class="w-4 h-4" />
        </button>
        <button
          type="button"
          onclick={() => scroll('right')}
          class="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
          aria-label={isEn ? 'Next products' : 'Siguientes productos'}
        >
          <ChevronRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>

  <!-- Product Track / Horizontal Scroll -->
  <div
    bind:this={sliderRef}
    class="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
    style="scrollbar-width: none; -ms-overflow-style: none;"
  >
    {#each products as product (product.id)}
      {@const img = product.images?.[0] || 'https://cannaland.mx/wp-content/uploads/2025/06/logo-cannaland-e1788554267313.webp'}
      {@const isAdded = !!addedIds[product.id]}
      
      <article
        class="min-w-[240px] sm:min-w-[270px] max-w-[280px] flex-shrink-0 snap-start flex flex-col rounded-3xl bg-white dark:bg-gray-900 border border-gray-200/90 dark:border-gray-800 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group"
      >
        <!-- Product Image Preview -->
        <div class="relative p-5 bg-gradient-to-b from-gray-50/80 to-gray-100/40 dark:from-gray-800/50 dark:to-gray-900/40 flex items-center justify-center min-h-[200px]">
          {#if product.category_name}
            <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white shadow-xs">
              {product.category_name}
            </span>
          {/if}

          {#if product.is_featured}
            <span class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white flex items-center gap-1 shadow-xs">
              <Star class="w-3 h-3 fill-current" />
              <span>Top</span>
            </span>
          {/if}

          <img
            src={img}
            alt={product.name}
            width="200"
            height="200"
            class="w-36 h-36 object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onerror={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              target.src = 'https://cannaland.mx/wp-content/uploads/2025/06/logo-cannaland-e1788554267313.webp';
            }}
          />
        </div>

        <!-- Product Information -->
        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            {#if product.store_name}
              <span class="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block">
                {product.store_name}
              </span>
            {/if}

            <h4
              class="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 line-clamp-2 mt-1 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
              title={product.name}
            >
              {product.name}
            </h4>
          </div>

          <!-- Price & Add Button -->
          <div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between gap-2">
            <div>
              <span class="text-sm sm:text-base font-black text-gray-900 dark:text-white">
                {formatPrice(product.base_price)}
              </span>
              <span class="block text-[10px] text-gray-400 leading-none">MXN</span>
            </div>

            <button
              type="button"
              onclick={() => handleAddToCart(product)}
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95 {
                isAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }"
              aria-label={`Agregar ${product.name} al carrito`}
            >
              {#if isAdded}
                <Check class="w-3.5 h-3.5" />
                <span>{isEn ? 'Added' : '¡Listo!'}</span>
              {:else}
                <ShoppingBag class="w-3.5 h-3.5" />
                <span>+ Carrito</span>
              {/if}
            </button>
          </div>
        </div>
      </article>
    {/each}
  </div>
</div>
