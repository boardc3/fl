import { useEffect } from 'react';
import { site } from '@/data/site';

type SeoProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
};

function upsertMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`,
  ) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(
    `link[rel="${rel}"]`,
  ) as HTMLLinkElement | null;

  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }

  element.href = href;
}

export function Seo({
  title,
  description = site.description,
  path = '/',
  image = site.url + '/og-image.jpg',
  type = 'website',
  noindex = false,
}: SeoProps) {
  const fullTitle = title
    ? `${title} | ${site.name}`
    : `Luxury Custom Homes & Communities | ${site.name}`;
  const url = `${site.url}${path}`;

  useEffect(() => {
    document.title = fullTitle;
    document.documentElement.lang = 'en';

    upsertMeta('name', 'description', description);
    upsertLink('canonical', url);
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    );

    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:site_name', site.name);
    upsertMeta('property', 'og:image', image);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    const scriptId = 'foxlane-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${site.url}/#website`,
          url: site.url,
          name: site.name,
          description: site.description,
        },
        {
          '@type': 'Organization',
          '@id': `${site.url}/#organization`,
          name: site.name,
          url: site.url,
          telephone: site.phoneTel,
          email: site.email,
          sameAs: Object.values(site.social),
        },
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: fullTitle,
          description,
        },
      ],
    });
  }, [description, fullTitle, image, noindex, type, url]);

  return null;
}
