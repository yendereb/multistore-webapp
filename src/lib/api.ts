import type { HomeLayoutData, StorefrontSection, TopBar } from './types';

// Default to backend API URL or environment override
const API_BASE_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:8080';

/**
 * Fetches the active storefront homepage layout (top bar & enabled sections).
 * Designed for server/build-time resilience: returns safe empty fallback if backend is unreachable.
 */
export async function fetchHomeLayout(): Promise<HomeLayoutData> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/storefront/home`, {
      headers: {
        Accept: 'application/json',
      },
      // Short abort signal to prevent long build delays if API is down
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      console.warn(`[Storefront API] Layout request returned status ${res.status}`);
      return { top_bar: null, sections: [] };
    }

    const payload = await res.json();
    const data = payload?.data;

    const topBar: TopBar | null = data?.top_bar ?? null;
    const rawSections: StorefrontSection[] = Array.isArray(data?.sections) ? data.sections : [];

    // Filter enabled sections and ensure ascending position ordering
    const sections = rawSections
      .filter((s) => s.is_enabled)
      .sort((a, b) => a.position - b.position);

    return {
      top_bar: topBar,
      sections,
    };
  } catch (err) {
    console.error('[Storefront API] Failed to fetch home layout:', err);
    return {
      top_bar: null,
      sections: [],
    };
  }
}
