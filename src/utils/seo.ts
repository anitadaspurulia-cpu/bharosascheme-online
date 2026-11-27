import { SITE } from '@/config/site';
import { htmlLang, type Lang } from '@/i18n/ui';

/**
 * Safely serialize JSON-LD for inline <script type="application/ld+json">
 * by escaping characters that could terminate or break an HTML script block.
 */
export function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export interface PageGraphOptions {
  lang: Lang;
  canonical: string;
  title: string;
  headline?: string;
  description: string;
  ogImage: string;
  type: 'website' | 'article';
  publishedDate?: string;
  lastUpdated?: string;
  keywords?: string[];
  hasManualArticle?: boolean;
}

/**
 * Builds an @id-connected Schema.org @graph containing Organization, WebSite,
 * WebPage (with SpeakableSpecification), and Article (for guide/reference pages).
 */
export function buildPageGraph(opts: PageGraphOptions): Record<string, unknown> {
  const languageTag = htmlLang[opts.lang];
  const orgNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'BharosaScheme.online',
    alternateName: opts.lang === 'bn' ? 'ভরসা স্কিম অনলাইন (বেসরকারি তথ্য পোর্টাল)' : SITE.publisher,
    url: SITE.url,
    email: SITE.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial corrections',
      email: SITE.email,
      availableLanguage: ['bn', 'en'],
      url: `${SITE.url}${opts.lang === 'en' ? '/en/contact/' : '/contact/'}`
    },
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/android-chrome-512x512.png?v=youth-2`,
      width: 512,
      height: 512
    }
  };

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    alternateName: [SITE.nameBn, 'ভরসা কর্মসূচি', 'Bhorosha Karmasuchi'],
    url: SITE.url,
    inLanguage: ['bn-IN', 'en-IN'],
    publisher: { '@id': ORG_ID }
  };

  const webpageId = `${opts.canonical}#webpage`;
  const webpageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: opts.canonical,
    name: opts.title,
    description: opts.description,
    inLanguage: languageTag,
    isPartOf: { '@id': WEBSITE_ID },
    about: {
      '@type': 'Thing',
      name:
        opts.lang === 'bn'
          ? 'পশ্চিমবঙ্গ ভরসা কর্মসূচি (ভরসা প্রকল্প)'
          : 'West Bengal Bharosa Scheme (Bhorosha Karmasuchi)'
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: opts.ogImage,
      width: 1200,
      height: 630
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.lede']
    }
  };
  if (opts.publishedDate) webpageNode.datePublished = opts.publishedDate;
  if (opts.lastUpdated) webpageNode.dateModified = opts.lastUpdated;

  const graph: Record<string, unknown>[] = [orgNode, websiteNode, webpageNode];

  if (opts.type === 'article' && !opts.hasManualArticle) {
    const articleNode: Record<string, unknown> = {
      '@type': 'Article',
      '@id': `${opts.canonical}#article`,
      headline: opts.headline ?? opts.title,
      description: opts.description,
      image: [
        {
          '@type': 'ImageObject',
          url: opts.ogImage,
          width: 1200,
          height: 630
        }
      ],
      inLanguage: languageTag,
      isAccessibleForFree: true,
      author: {
        '@type': 'Organization',
        name: 'BharosaScheme.online Editorial Team',
        url: `${SITE.url}${opts.lang === 'bn' ? '/editorial-policy/' : '/en/editorial-policy/'}`
      },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': webpageId },
      about: {
        '@type': 'Thing',
        name:
          opts.lang === 'bn'
            ? 'পশ্চিমবঙ্গ ভরসা প্রকল্প (ভরসা কর্মসূচি)'
            : 'West Bengal Bharosa Scheme (Bhorosha Karmasuchi)'
      }
    };
    if (opts.publishedDate) articleNode.datePublished = opts.publishedDate;
    if (opts.lastUpdated) articleNode.dateModified = opts.lastUpdated;
    if (opts.keywords && opts.keywords.length > 0) articleNode.keywords = opts.keywords.join(', ');
    graph.push(articleNode);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}
