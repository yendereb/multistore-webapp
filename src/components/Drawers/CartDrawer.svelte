<script lang="ts">
  import { onMount } from 'svelte';
  import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Truck, ShieldCheck } from '@lucide/svelte';
  import { uiState } from '../../stores/uiStore.svelte';

  interface Props {
    title?: string;
    closeText?: string;
    freeShippingThreshold?: number;
  }

  let {
    title = 'Carrito de compras',
    closeText = 'Cerrar',
    freeShippingThreshold = 999,
  }: Props = $props();

  const freeShippingProgress = $derived(
    Math.min(100, Math.round((uiState.cartSubtotal / freeShippingThreshold) * 100))
  );

  const amountRemainingForFreeShipping = $derived(
    Math.max(0, freeShippingThreshold - uiState.cartSubtotal)
  );

  onMount(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && uiState.isCartOpen) {
        uiState.closeCart();
      }
    }
    const handleOpen = () => uiState.openCart();
    const handleClose = () => uiState.closeCart();
    const handleAdd = (e: any) => {
      if (e.detail) uiState.addToCart(e.detail);
      else uiState.openCart();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-cart', handleOpen);
    window.addEventListener('close-cart', handleClose);
    window.addEventListener('add-to-cart', handleAdd);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-cart', handleOpen);
      window.removeEventListener('close-cart', handleClose);
      window.removeEventListener('add-to-cart', handleAdd);
    };
  });
</script>

{#if uiState.isCartOpen}
  <!-- Backdrop -->
  <div
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
    onclick={() => uiState.closeCart()}
    role="button"
    tabindex="0"
    onkeydown={(e) => e.key === 'Escape' && uiState.closeCart()}
    aria-label="Cerrar carrito"
  ></div>

  <!-- Right Drawer Panel -->
  <aside
    class="fixed top-0 bottom-0 right-0 z-50 w-full max-w-sm sm:max-w-md bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col transition-transform duration-300 transform translate-x-0"
    role="dialog"
    aria-modal="true"
    aria-label={title}
  >
    <!-- Drawer Header -->
    <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/80">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-emerald-600/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <ShoppingBag class="w-4 h-4" />
        </div>
        <div>
          <h2 class="text-base font-bold text-gray-900 dark:text-gray-100 leading-none">{title}</h2>
          <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">
            {uiState.cartCount} {uiState.cartCount === 1 ? 'artículo' : 'artículos'}
          </span>
        </div>
      </div>

      <button
        type="button"
        onclick={() => uiState.closeCart()}
        class="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        aria-label={closeText}
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- Free Shipping Progress Banner -->
    <div class="px-5 py-3 border-b border-gray-200 dark:border-gray-800 bg-emerald-500/5 dark:bg-emerald-500/10">
      <div class="flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">
        <span class="flex items-center gap-1.5">
          <Truck class="w-4 h-4" />
          {#if amountRemainingForFreeShipping === 0}
            ¡Felicidades! Tienes envío gratis 🚀
          {:else}
            ¡Te faltan ${amountRemainingForFreeShipping.toFixed(2)} para envío gratis!
          {/if}
        </span>
        <span>{freeShippingProgress}%</span>
      </div>
      <div class="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <div
          class="h-full bg-emerald-500 transition-all duration-300 rounded-full"
          style={`width: ${freeShippingProgress}%`}
        ></div>
      </div>
    </div>

    <!-- Cart Items Scrollable Container -->
    <div class="flex-1 overflow-y-auto px-5 py-4 divide-y divide-gray-100 dark:divide-gray-800">
      {#if uiState.cartItems.length === 0}
        <div class="flex flex-col items-center justify-center h-64 text-center">
          <div class="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-3">
            <ShoppingBag class="w-8 h-8" />
          </div>
          <p class="text-base font-semibold text-gray-700 dark:text-gray-300">Tu carrito está vacío</p>
          <p class="text-xs text-gray-400 mt-1">Explora nuestras categorías y agrega tus productos favoritos.</p>
          <button
            type="button"
            onclick={() => {
              uiState.closeCart();
              uiState.openCategory();
            }}
            class="primary-button mt-4 text-xs"
          >
            Explorar Productos
          </button>
        </div>
      {:else}
        <div class="space-y-4">
          {#each uiState.cartItems as item (item.id)}
            <div class="flex gap-3 py-3 first:pt-0">
              <img
                src={item.imageUrl}
                alt={item.name}
                class="w-20 h-20 object-contain rounded-xl bg-gray-50 dark:bg-gray-800/60 p-1 border border-gray-100 dark:border-gray-800 shrink-0"
                loading="lazy"
              />

              <div class="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <span class="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onclick={() => uiState.removeItem(item.id)}
                      class="text-gray-400 hover:text-rose-500 p-1 transition-colors cursor-pointer"
                      title="Eliminar producto"
                      aria-label="Eliminar producto"
                    >
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                  <h3 class="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 mt-0.5">
                    {item.name}
                  </h3>
                </div>

                <div class="flex items-center justify-between mt-2">
                  <!-- Quantity Stepper -->
                  <div class="flex items-center rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                    <button
                      type="button"
                      onclick={() => uiState.updateQuantity(item.id, -1)}
                      class="p-1 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus class="w-3.5 h-3.5" />
                    </button>
                    <span class="px-2 text-xs font-bold text-gray-900 dark:text-gray-100">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onclick={() => uiState.updateQuantity(item.id, 1)}
                      class="p-1 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus class="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <!-- Price -->
                  <div class="text-right">
                    <span class="text-sm font-bold text-gray-900 dark:text-gray-100">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    {#if item.originalPrice}
                      <span class="block text-[11px] text-gray-400 line-through">
                        ${(item.originalPrice * item.quantity).toFixed(2)}
                      </span>
                    {/if}
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Drawer Footer (Subtotal & CTAs) -->
    {#if uiState.cartItems.length > 0}
      <div class="p-5 border-t border-gray-200 dark:border-gray-800 bg-gray-50/90 dark:bg-gray-900/90 space-y-3">
        <div class="space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
          <div class="flex justify-between font-medium">
            <span>Subtotal:</span>
            <span class="text-gray-900 dark:text-gray-100 font-bold">${uiState.cartSubtotal.toFixed(2)} MXN</span>
          </div>
          <div class="flex justify-between font-medium">
            <span>Envío:</span>
            <span class={amountRemainingForFreeShipping === 0 ? 'text-emerald-600 font-semibold' : 'text-gray-900 dark:text-gray-100'}>
              {amountRemainingForFreeShipping === 0 ? 'GRATIS' : '$150.00 MXN'}
            </span>
          </div>
          <div class="pt-2 border-t border-gray-200 dark:border-gray-800 flex justify-between text-sm font-extrabold text-gray-900 dark:text-gray-100">
            <span>Total:</span>
            <span class="text-base text-emerald-600 dark:text-emerald-400">
              ${(uiState.cartSubtotal + (amountRemainingForFreeShipping === 0 ? 0 : 150)).toFixed(2)} MXN
            </span>
          </div>
        </div>

        <button
          type="button"
          class="w-full primary-button py-3 rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 cursor-pointer justify-center"
        >
          <span>Proceder al Pago</span>
          <ArrowRight class="w-4 h-4 ml-1" />
        </button>

        <a
          href="/cart"
          onclick={() => uiState.closeCart()}
          class="block text-center text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors py-1"
        >
          Ver Carrito Completo
        </a>

        <div class="flex items-center justify-center gap-1.5 pt-2 text-[11px] text-gray-400 dark:text-gray-500">
          <ShieldCheck class="w-3.5 h-3.5 text-emerald-500" />
          <span>Compra 100% segura con encriptación SSL</span>
        </div>
      </div>
    {/if}
  </aside>
{/if}
