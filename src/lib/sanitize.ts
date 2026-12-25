/**
 * Lightweight allowlist HTML sanitizer for SSR/SSG storefront content
 * (TopBar banners and CMS DynamicSections).
 *
 * Strips dangerous elements (with content), comments, event handlers (`on*`),
 * and unsafe URL protocols (`javascript:`, `vbscript:`, `data:`).
 *
 * Note: For untrusted user-generated HTML, also sanitize on the backend
 * (defense in depth) using a full HTML parser/sanitizer.
 */

export type SanitizeProfile = 'topbar' | 'section';

const DROP_WITH_CONTENT_RE =
  /<\s*(script|style|iframe|object|embed|svg|math|noscript|template|head|title|textarea|select|form)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;

const COMMENT_RE = /<!--[\s\S]*?-->/g;

const SELF_CLOSING_OR_UNPAIRED_DANGEROUS_RE =
  /<\s*\/?\s*(script|style|iframe|object|embed|svg|math|noscript|template|head|title|meta|link|base|form|input|button|textarea|select|option|frame|frameset|applet)\b[^>]*>/gi;

const TAG_RE = /<\s*(\/?)\s*([a-zA-Z][a-zA-Z0-9:-]*)\s*([^>]*?)(\/?)\s*>/g;

const ATTR_RE =
  /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

const TOPBAR_ALLOWED_TAGS = new Set([
  'a',
  'b',
  'br',
  'em',
  'i',
  'p',
  'small',
  'span',
  'strong',
  'u',
]);

const SECTION_ALLOWED_TAGS = new Set([
  ...TOPBAR_ALLOWED_TAGS,
  'article',
  'blockquote',
  'caption',
  'code',
  'col',
  'colgroup',
  'div',
  'figcaption',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'img',
  'li',
  'ol',
  'picture',
  'pre',
  'section',
  'source',
  'table',
  'tbody',
  'td',
  'tfoot',
  'th',
  'thead',
  'tr',
  'ul',
]);

const GLOBAL_ALLOWED_ATTRS = new Set(['class', 'title', 'aria-label', 'dir', 'lang']);

const TAG_ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'target', 'rel']),
  img: new Set(['src', 'srcset', 'alt', 'width', 'height', 'loading', 'decoding']),
  source: new Set(['srcset', 'media', 'type', 'sizes']),
  td: new Set(['colspan', 'rowspan']),
  th: new Set(['colspan', 'rowspan', 'scope']),
  col: new Set(['span']),
  colgroup: new Set(['span']),
};

const URL_ATTRS = new Set(['href', 'src']);

function isSafeUrl(raw: string): boolean {
  const value = raw.trim().replace(/[\u0000-\u0020\u007f]+/g, '').toLowerCase();
  if (!value) return true;
  if (
    value.startsWith('/') ||
    value.startsWith('./') ||
    value.startsWith('../') ||
    value.startsWith('#') ||
    value.startsWith('?')
  ) {
    return true;
  }
  return (
    value.startsWith('https://') ||
    value.startsWith('http://') ||
    value.startsWith('mailto:') ||
    value.startsWith('tel:')
  );
}

function isSafeSrcset(raw: string): boolean {
  return raw
    .split(',')
    .map((entry) => entry.trim().split(/\s+/)[0] || '')
    .every((url) => isSafeUrl(url));
}

function escapeAttrValue(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function sanitizeHtml(html: string, profile: SanitizeProfile = 'section'): string {
  if (!html) return '';

  const allowedTags = profile === 'topbar' ? TOPBAR_ALLOWED_TAGS : SECTION_ALLOWED_TAGS;

  let cleaned = html
    .replace(COMMENT_RE, '')
    .replace(DROP_WITH_CONTENT_RE, '')
    .replace(SELF_CLOSING_OR_UNPAIRED_DANGEROUS_RE, '');

  cleaned = cleaned.replace(TAG_RE, (_match, slash: string, rawTag: string, rawAttrs: string, selfClose: string) => {
    const tag = rawTag.toLowerCase();
    if (!allowedTags.has(tag)) {
      return '';
    }

    if (slash) {
      return `</${tag}>`;
    }

    const tagAttrs = TAG_ALLOWED_ATTRS[tag];
    const safeAttrs: string[] = [];
    let hasBlankTarget = false;
    let hasRel = false;

    rawAttrs.replace(
      ATTR_RE,
      (_attrMatch: string, rawName: string, dq?: string, sq?: string, bare?: string) => {
        const name = rawName.toLowerCase();
        if (name.startsWith('on')) return '';

        const isAllowed = GLOBAL_ALLOWED_ATTRS.has(name) || (tagAttrs ? tagAttrs.has(name) : false);
        if (!isAllowed) return '';

        const value = dq ?? sq ?? bare ?? '';

        if (URL_ATTRS.has(name) && !isSafeUrl(value)) return '';
        if (name === 'srcset' && !isSafeSrcset(value)) return '';

        if (tag === 'a' && name === 'target') {
          if (value === '_blank') {
            hasBlankTarget = true;
            safeAttrs.push('target="_blank"');
          } else if (value === '_self') {
            safeAttrs.push('target="_self"');
          }
          return '';
        }

        if (tag === 'a' && name === 'rel') {
          hasRel = true;
          safeAttrs.push(`rel="${escapeAttrValue(value)}"`);
          return '';
        }

        safeAttrs.push(`${name}="${escapeAttrValue(value)}"`);
        return '';
      }
    );

    if (hasBlankTarget && !hasRel) {
      safeAttrs.push('rel="noopener noreferrer"');
    }

    const attrStr = safeAttrs.length > 0 ? ` ${safeAttrs.join(' ')}` : '';
    const closeStr = selfClose ? ' /' : '';
    return `<${tag}${attrStr}${closeStr}>`;
  });

  return cleaned;
}
