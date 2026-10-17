<script lang="ts">
  import { ShoppingBag } from '@lucide/svelte';
  import { uiState } from '../../stores/uiStore.svelte';

  interface Props {
    cartText?: string;
    itemsText?: string;
  }

  let { cartText = 'Carrito', itemsText = 'artículos' }: Props = $props();

  function handleClick() {
    uiState.openCart();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-cart'));
    }
  }
</script>

<button
  type="button"
  onclick={handleClick}
  class="group relative flex items-center gap-3 p-2 rounded-xl transition-all duration-200 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/15 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
  aria-label="Abrir carrito de compras"
>
  <div class="relative flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform duration-200">
    <ShoppingBag class="w-5 h-5" />
    <span
      class="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full text-[11px] font-bold text-white bg-emerald-600 shadow-md shadow-emerald-600/30 ring-2 ring-white dark:ring-gray-900"
    >
      {uiState.cartCount}
    </span>
  </div>

  <div class="hidden sm:flex flex-col text-xs leading-tight">
    <span class="text-gray-500 dark:text-gray-400 font-medium">
      {uiState.cartCount} {itemsText}
    </span>
    <span class="text-sm font-bold text-gray-900 dark:text-gray-100">
      ${uiState.cartSubtotal.toFixed(2)} <span class="text-[10px] text-gray-400">MXN</span>
    </span>
  </div>
</button>
