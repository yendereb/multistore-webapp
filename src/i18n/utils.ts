import { defaultLang, ui, type SupportedLanguage, type TranslationKey } from './ui';

export function getLangFromUrl(url: URL): SupportedLanguage {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as SupportedLanguage;
  return defaultLang;
}

export function useTranslations(lang: SupportedLanguage) {
  return function t(key: TranslationKey): string {
    return ui[lang]?.[key] || ui[defaultLang][key] || key;
  };
}

export function useTranslatedPath(lang: SupportedLanguage) {
  return function translatePath(path: string, l: SupportedLanguage = lang): string {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    if (l === defaultLang) {
      return cleanPath;
    }
    return `/${l}${cleanPath}`;
  };
}
