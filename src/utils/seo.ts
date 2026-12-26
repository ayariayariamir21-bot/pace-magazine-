import { useEffect } from 'react';

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
  imageUrl?: string;
  type?: 'website' | 'article' | 'product';
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
}

const JSON_LD_SCRIPT_ID = 'pace-jsonld';

function setMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMetaTag(attribute: 'name' | 'property', key: string): void {
  document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)?.remove();
}

function setCanonicalUrl(href: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(data?: Record<string, unknown>): void {
  const existing = document.getElementById(JSON_LD_SCRIPT_ID);
  if (!data) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = JSON_LD_SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function usePageSeo({
  title,
  description,
  path,
  imageUrl,
  type = 'website',
  noIndex = false,
  jsonLd,
}: SeoOptions): void {
  useEffect(() => {
    const fullTitle = title.includes('PACE MAGAZINE')
      ? title
      : `${title} — PACE MAGAZINE`;
    document.title = fullTitle;

    const currentUrl = path
      ? `${window.location.origin}${path}`
      : window.location.href;

    const activeLang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    const ogLocale = activeLang === 'fr' ? 'fr_FR' : 'en_US';

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('property', 'og:site_name', 'PACE MAGAZINE');
    setMetaTag('property', 'og:locale', ogLocale);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:url', currentUrl);

    setMetaTag('name', 'twitter:card', imageUrl ? 'summary_large_image' : 'summary');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);

    if (imageUrl && imageUrl.trim()) {
      setMetaTag('property', 'og:image', imageUrl);
      setMetaTag('name', 'twitter:image', imageUrl);
    } else {
      removeMetaTag('property', 'og:image');
      removeMetaTag('name', 'twitter:image');
    }

    setCanonicalUrl(currentUrl);
    setJsonLd(
      jsonLd ?? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'PACE MAGAZINE',
        inLanguage: activeLang,
        url: window.location.origin,
        description:
          'The World of Running. One Destination. International running news, marathons, trail, gear, training, and nutrition.',
      },
    );
  }, [title, description, path, imageUrl, type, noIndex, jsonLd]);
}
