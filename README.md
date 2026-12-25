# multistoreWebapp - Customer Storefront

[![Astro](https://img.shields.io/badge/Astro-7.3-orange.svg)](https://astro.build/)
[![Svelte](https://img.shields.io/badge/Svelte-5.57-red.svg)](https://svelte.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.3-38B2AC.svg)](https://tailwindcss.com/)
[![AWS Amplify](https://img.shields.io/badge/AWS-Amplify-FF9900.svg)](https://aws.amazon.com/amplify/)

Production-ready, highly responsive e-commerce storefront web application built with **Astro**, **Svelte 5**, and **Tailwind CSS**. 

The design is modeled after modern e-commerce storefronts (featuring brand-signature green accents, top bar announcements, collapsible category and cart sidebars) and is deeply integrated with the **GoMultistore** backend API to render dynamically configured banners and custom landing page sections in real time.

---

## 1. Key Features & Architecture

- **Dynamic Storefront Layout Engine**:
  - Automatically fetches the active layout from `GET /api/v1/storefront/home`.
  - **Dynamic Top Bar**: Displays rich HTML promotional messages (max 50px) with toggle controls managed via the backoffice admin.
  - **Custom Dynamic Sections**: Renders sections created in the admin panel with support for:
    - Background mode: `transparent`, `solid`, or multi-stop `gradient` (up to 3 custom color stops and custom degree angles).
    - Optional container rounded corners.
    - Sanitized rich HTML content rendered seamlessly across desktop and mobile viewports.
- **Collapsible Navigation & Drawers**:
  - **Left Sidebar**: Slide-over categories navigation with quick links to best sellers, categories, and support.
  - **Right Sidebar**: Interactive shopping cart drawer with item count badges and live subtotal calculations.
- **Hybrid Rendering Model**:
  - Pre-renders static structure for ultra-fast First Contentful Paint (FCP).
  - Hydrates live backend sections on the client side with automatic fallback states.

---

## 2. Project Directory Layout

```text
multistoreWebapp/
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Drawers/
│   │   │   ├── CartDrawer.svelte            # Native <dialog> shopping cart drawer
│   │   │   └── CategoryDrawer.svelte        # Native <dialog> categories & menu drawer
│   │   ├── Footer/
│   │   │   └── FooterCopyrights.astro       # Minimal copyright & legal footer
│   │   ├── Header/
│   │   │   ├── HeaderMain.astro             # Main logo, single SearchBar island, account & cart
│   │   │   ├── NavigationMenu.astro         # Primary navigation links
│   │   │   ├── SearchBar.svelte             # Search bar with popular tags
│   │   │   └── TopBar.astro                 # Dynamic sanitized announcement bar
│   │   ├── Hero/
│   │   │   └── HeroBanner.astro             # LCP hero banner image
│   │   ├── SEO/
│   │   │   └── SEO.astro                    # Meta, Open Graph, Twitter & JSON-LD
│   │   ├── Storefront/
│   │   │   ├── DynamicSections.astro        # Sanitized HTML & ProductSlider renderer
│   │   │   └── ProductSlider.svelte         # Horizontal scroll-snap product slider
│   │   └── UI/
│   │       ├── HeaderCartWidget.svelte      # Cart trigger button with badge
│   │       ├── LanguageSwitcher.svelte      # ES/EN language switcher
│   │       ├── SectionContainer.astro       # Dynamic background & rounded container
│   │       └── ThemeToggle.svelte           # Light/dark theme toggle
│   ├── i18n/
│   │   ├── ui.ts                            # ES/EN translations dictionary
│   │   └── utils.ts                         # Translation & path helpers
│   ├── layouts/
│   │   └── BaseLayout.astro                 # Base HTML shell & native drawers
│   ├── lib/
│   │   ├── api.ts                           # Storefront API client
│   │   ├── sanitize.ts                      # Allowlist HTML sanitizer for CMS content
│   │   └── types.ts                         # Storefront DTO & TypeScript interfaces
│   ├── pages/
│   │   ├── en/index.astro                   # English homepage
│   │   └── index.astro                      # Spanish homepage (default)
│   ├── stores/
│   │   └── uiStore.svelte.ts                # Reactive Svelte 5 UI & cart state
│   └── styles/
│       └── global.css                       # Tailwind 4 theme, color-scheme & modal styles
├── astro.config.mjs                         # Astro configuration with Svelte & Tailwind
├── package.json
└── tsconfig.json
```

---

## 3. Local Development

```bash
# Enter project directory
cd multistoreWebapp

# Install dependencies
npm install

# Start local dev server at http://localhost:4321
npm run dev

# Build production bundle for static hosting
npm run build

# Preview production build locally
npm run preview
```

---

## 4. Deployment to AWS Amplify

The web application is deployed on **AWS Amplify Hosting**.

### Live Deployment Details

| Resource | Value |
|---|---|
| **Amplify App Name** | `multistore-webapp` |
| **Amplify App ID** | `d3307drj6czkhg` |
| **Branch** | `main` |
| **AWS Region** | `us-east-1` |
| **Live Production URL** | [https://main.d3307drj6czkhg.amplifyapp.com](https://main.d3307drj6czkhg.amplifyapp.com) |

### Reverse Proxy Configuration

AWS Amplify provides a built-in reverse proxy rewrite rule directing all `/api/*` traffic to the live `GoMultistore` Lambda Function URL:

- **Source**: `/api/<*>`
- **Target**: `https://j2y33gk7dof54rzthzvguyjd4m0ruisk.lambda-url.us-east-1.on.aws/api/<*>`
- **Status**: `200` (Rewrite)

This setup avoids cross-origin CORS limitations and enables both build-time and client-side requests to use relative endpoints (`/api/v1/storefront/home`).

### Build & Deploy Procedure

```bash
# 1. Install dependencies and generate static production distribution
npm install
npm run build

# 2. Package output directory
cd dist
zip -r ../deploy.zip .
cd ..

# 3. Deploy bundle to AWS Amplify branch
aws amplify start-deployment \
  --app-id d3307drj6czkhg \
  --branch-name main \
  --zip-file fileb://deploy.zip \
  --region us-east-1

# 4. Clean up archive
rm -f deploy.zip
```
