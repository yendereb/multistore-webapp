export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type SupportedLanguage = keyof typeof languages;

export const defaultLang: SupportedLanguage = 'es';

export const ui = {
  es: {
    // Top bar
    'topbar.announcement': '🚚 Envíos gratis a todo México en compras mayores a $999 MXN | 100% Legal & Seguro',
    'topbar.legal': 'Cumplimiento legal Cofepris <0.3% Δ9THC',
    'topbar.support': 'Soporte 24/7',
    'topbar.theme.dark': 'Modo Oscuro',
    'topbar.theme.light': 'Modo Claro',

    // Header
    'header.search.placeholder': 'Buscar en cannaland.mx (ej. CBD, Gomitas, Vapes...)',
    'header.search.btn': 'Buscar',
    'header.search.popular': 'Búsquedas populares:',
    'header.account.login': 'Entrar / Registrarme',
    'header.account.title': 'Mi cuenta',
    'header.cart.title': 'Carrito',
    'header.cart.items': 'artículos',
    'header.cart.empty': 'Tu carrito está vacío',
    'header.cart.subtotal': 'Subtotal',

    // Menu
    'menu.all': 'Todo',
    'menu.categories': 'Categorías',
    'menu.best_sellers': 'Los más vendidos',
    'menu.new': 'Nuevos',
    'menu.under_500': 'Menos de 500 🔥',
    'menu.offers': 'Ofertas',
    'menu.rewards': 'Rewards',
    'menu.shipping': 'Envíos',
    'menu.testimonials': 'Testimonios',
    'menu.buy_again': 'Comprar de nuevo',
    'menu.sell': 'Vender',
    'menu.my_orders': 'Mis pedidos',
    'menu.blog': 'Blog',
    'menu.help': 'Ayuda',

    // Drawers
    'drawer.categories.title': 'Categorías de la Tienda',
    'drawer.categories.all_departments': 'Todos los Departamentos',
    'drawer.cart.title': 'Carrito de Compras',
    'drawer.cart.free_shipping_notice': '¡Te faltan $421.00 para envío gratis!',
    'drawer.cart.checkout': 'Proceder al Pago',
    'drawer.cart.view_cart': 'Ver Carrito Completo',
    'drawer.cart.continue_shopping': 'Continuar Comprando',
    'drawer.close': 'Cerrar',

    // Footer
    'footer.copyright': '© 2020 – 2026 CANNALAND MEXICO S.A.P.I de C.V – Todos los derechos reservados. – Hecho con 💚',
    'footer.address': 'Reforma 222, Cuauhtémoc, Col. Juárez CP. 06600 Ciudad de México',
    'footer.disclaimer': 'Los productos mostrados en este sitio contienen un valor de 0,3% o menos de Δ9THC (o no más de 1% de Δ9 THC). De acuerdo a la legislación actual del CANNABIS en México. Marcando el camino hacia la regularización y legalidad del CANNABIS en México y el Mundo, creando un mercado legal, confiable y transparente.',
  },
  en: {
    // Top bar
    'topbar.announcement': '🚚 Free shipping all over Mexico on orders over $999 MXN | 100% Legal & Safe',
    'topbar.legal': 'Cofepris Legal Compliance <0.3% Δ9THC',
    'topbar.support': '24/7 Support',
    'topbar.theme.dark': 'Dark Mode',
    'topbar.theme.light': 'Light Mode',

    // Header
    'header.search.placeholder': 'Search in cannaland.mx (e.g. CBD, Gummies, Vapes...)',
    'header.search.btn': 'Search',
    'header.search.popular': 'Popular searches:',
    'header.account.login': 'Sign In / Register',
    'header.account.title': 'My Account',
    'header.cart.title': 'Cart',
    'header.cart.items': 'items',
    'header.cart.empty': 'Your cart is empty',
    'header.cart.subtotal': 'Subtotal',

    // Menu
    'menu.all': 'All',
    'menu.categories': 'Categories',
    'menu.best_sellers': 'Best Sellers',
    'menu.new': 'New Arrivals',
    'menu.under_500': 'Under $500 🔥',
    'menu.offers': 'Offers',
    'menu.rewards': 'Rewards',
    'menu.shipping': 'Shipping',
    'menu.testimonials': 'Testimonials',
    'menu.buy_again': 'Buy Again',
    'menu.sell': 'Sell with Us',
    'menu.my_orders': 'My Orders',
    'menu.blog': 'Blog',
    'menu.help': 'Help Center',

    // Drawers
    'drawer.categories.title': 'Store Categories',
    'drawer.categories.all_departments': 'All Departments',
    'drawer.cart.title': 'Shopping Cart',
    'drawer.cart.free_shipping_notice': 'Add $421.00 more for free shipping!',
    'drawer.cart.checkout': 'Proceed to Checkout',
    'drawer.cart.view_cart': 'View Full Cart',
    'drawer.cart.continue_shopping': 'Continue Shopping',
    'drawer.close': 'Close',

    // Footer
    'footer.copyright': '© 2020 – 2026 CANNALAND MEXICO S.A.P.I de C.V – All rights reserved. – Made with 💚',
    'footer.address': 'Reforma 222, Cuauhtemoc, Col. Juarez ZIP 06600 Mexico City',
    'footer.disclaimer': 'Products displayed on this site contain 0.3% or less of Δ9THC (or no more than 1% of Δ9 THC) according to current CANNABIS regulations in Mexico. Leading the path towards the normalization and legality of CANNABIS in Mexico and worldwide, building a legal, trustworthy, and transparent market.',
  },
} as const;

export type TranslationKey = keyof typeof ui[typeof defaultLang];
