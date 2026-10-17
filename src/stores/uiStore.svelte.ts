export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  imageUrl: string;
  category: string;
}

export const initialCartItems: CartItem[] = [
  {
    id: 'prod-104359',
    name: 'G-ROLLZ | Tubo contenedor para prerolados (conos) | Resistente al agua y antiolor',
    price: 99.00,
    originalPrice: 149.00,
    quantity: 1,
    imageUrl: 'https://cannaland.mx/wp-content/uploads/2025/02/cone-tube-amsterdam-picnic-green-g-rollz.png.webp',
    category: 'Smoke Shop',
  },
  {
    id: 'prod-25904',
    name: 'Batería Inteligente para cualquier Cartucho | Rosca 510 | LED | YOCAN KODO PRO',
    price: 289.00,
    originalPrice: 320.00,
    quantity: 1,
    imageUrl: 'https://cannaland.mx/wp-content/uploads/2023/10/bateria-yoca-kodo-pro-colores.webp',
    category: 'Baterías',
  },
];

class UIState {
  isCartOpen = $state(false);
  isCategoryOpen = $state(false);
  cartItems = $state<CartItem[]>([...initialCartItems]);

  get cartCount() {
    return this.cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }

  get cartSubtotal() {
    return this.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  openCart() {
    this.isCartOpen = true;
    this.isCategoryOpen = false;
  }

  closeCart() {
    this.isCartOpen = false;
  }

  openCategory() {
    this.isCategoryOpen = true;
    this.isCartOpen = false;
  }

  closeCategory() {
    this.isCategoryOpen = false;
  }

  addToCart(item: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    quantity?: number;
    imageUrl: string;
    category: string;
  }) {
    const existing = this.cartItems.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      this.cartItems.push({
        id: item.id,
        name: item.name,
        price: item.price,
        originalPrice: item.originalPrice,
        quantity: item.quantity || 1,
        imageUrl: item.imageUrl,
        category: item.category,
      });
    }
    this.openCart();
  }

  updateQuantity(id: string, delta: number) {
    const item = this.cartItems.find((i) => i.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      this.cartItems = this.cartItems.filter((i) => i.id !== id);
    }
  }

  removeItem(id: string) {
    this.cartItems = this.cartItems.filter((i) => i.id !== id);
  }
}

export const uiState = new UIState();

// Initialize global window listeners for custom events if in browser
if (typeof window !== 'undefined') {
  window.addEventListener('open-cart', () => uiState.openCart());
  window.addEventListener('close-cart', () => uiState.closeCart());
  window.addEventListener('open-category', () => uiState.openCategory());
  window.addEventListener('close-category', () => uiState.closeCategory());
  window.addEventListener('add-to-cart', (e: Event) => {
    const customEvent = e as CustomEvent<CartItem>;
    if (customEvent.detail) {
      uiState.addToCart(customEvent.detail);
    } else {
      uiState.openCart();
    }
  });
}

