export type Lang = 'en' | 'ka' | 'pl' | 'uk' | 'he' | 'ar';

const KA_SUPPORTED_PATHS = new Set([
  '/',
  '/masterclasses/',
  '/transfers/',
  '/winter/',
  '/batumi-news/',
  '/guest-registration/',
  '/national-park-registration/',
  '/mtirala-conditions/',
  '/masterclasses/menu/',
  '/tours/equipment-rental/',
]);

/**
 * Prefix an internal site path with the active language prefix when needed.
 * Preserves hash fragments and query strings.
 */
export function localizePath(path: string, lang: Lang): string {
  if (lang === 'en') return path;

  const [baseAndQuery, hash] = path.split('#');
  const [pathname, query] = baseAndQuery.split('?');
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const cleanPath = normalized.replace(/^\/(pl|ka|uk|he|ar)(?=\/|$)/, '') || '/';

  let target = cleanPath;
  if (lang === 'pl' || lang === 'uk' || lang === 'he' || lang === 'ar') {
    target = cleanPath === '/' ? `/${lang}/` : `/${lang}${cleanPath}`;
  } else if (lang === 'ka') {
    target = KA_SUPPORTED_PATHS.has(cleanPath)
      ? cleanPath === '/'
        ? '/ka/'
        : `/ka${cleanPath}`
      : cleanPath;
  }

  const withQuery = query ? `${target}?${query}` : target;
  return hash ? `${withQuery}#${hash}` : withQuery;
}
