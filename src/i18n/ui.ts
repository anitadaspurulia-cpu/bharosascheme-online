export const languages = ['bn', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'bn';

export const htmlLang: Record<Lang, string> = {
  bn: 'bn-IN',
  en: 'en-IN'
};

export const hreflang: Record<Lang, string> = {
  bn: 'bn-IN',
  en: 'en-IN'
};

export const ui = {
  bn: {
    'site.brand': 'Bharosa Scheme',
    'site.tagline': 'পশ্চিমবঙ্গের ভরসা কর্মসূচি — যাচাইকৃত তথ্য ও আপডেট',
    'nav.home': 'প্রথম পাতা',
    'nav.eligibility': 'যোগ্যতা',
    'nav.benefits': 'ভাতা',
    'nav.apply': 'আবেদন',
    'nav.documents': 'নথিপত্র',
    'nav.dbtLink': 'DBT লিঙ্ক',
    'nav.status': 'স্ট্যাটাস গাইড',
    'nav.bharosaList': 'জেলা তালিকা ও যাচাই',
    'nav.dates': 'তারিখ',
    'nav.updates': 'আপডেট',
    'nav.officialResources': 'সরকারি সূত্র',
    'nav.tools': 'টুলস',
    'nav.eligibilityChecker': 'যোগ্যতা যাচাই',
    'nav.benefitCalculator': 'ভাতার হিসাব',
    'nav.documentChecklist': 'নথির চেকলিস্ট',
    'nav.faq': 'প্রশ্নোত্তর',
    'nav.about': 'আমাদের পরিচয়',
    'nav.contact': 'যোগাযোগ',
    'nav.correction': 'ভুল তথ্য জানান',
    'nav.privacy': 'গোপনীয়তা নীতি',
    'nav.terms': 'ব্যবহারের শর্ত',
    'nav.disclaimer': 'দায়সীমা',
    'nav.editorial': 'সম্পাদনা নীতি',
    'nav.sitemap': 'সাইটম্যাপ',
    'meta.lastUpdated': 'সর্বশেষ হালনাগাদ',
    'meta.published': 'প্রকাশিত',
    'meta.reviewedBy': 'সম্পাদকীয় পর্যালোচনা',
    'common.readMore': 'বিস্তারিত পড়ুন',
    'common.backHome': 'হোমপেজে ফিরে যান',
    'common.home': 'Home',
    'common.source': 'সূত্র',
    'common.sources': 'সূত্রসমূহ',
    'common.related': 'সম্পর্কিত গাইড',
    'common.disclaimer':
      'এটি একটি স্বাধীন তথ্যমূলক ওয়েবসাইট। পশ্চিমবঙ্গ সরকার বা কোনো সরকারি দপ্তরের সঙ্গে এর কোনো সম্পর্ক নেই।',
    'toc.title': 'এই পৃষ্ঠায়',
    'faq.title': 'সাধারণ প্রশ্ন ও উত্তর',
    'notice.confirmed': 'নিশ্চিত',
    'notice.announced': 'ঘোষিত (বিজ্ঞপ্তি অপেক্ষমাণ)',
    'notice.proposed': 'প্রস্তাবিত',
    'notice.pending': 'সরকারি নিশ্চিতকরণ অপেক্ষমাণ',
    'notice.superseded': 'পূর্ববর্তী তথ্য (পরিবর্তিত)',
    'notice.pending.text':
      'এই তথ্যটি এখনো চূড়ান্ত সরকারি গেজেট বা দপ্তরের বিজ্ঞপ্তিতে নিশ্চিত হয়নি। অনুমানভিত্তিক তথ্য হিসেবে ধরবেন না।',
    'skip.toContent': 'মূল বিষয়বস্তুতে যান',
    'ad.label': 'বিজ্ঞাপন'
  },
  en: {
    'site.brand': 'Bharosa Scheme',
    'site.tagline': 'West Bengal Bharosa Scheme — Verified Information & Dates',
    'nav.home': 'Home',
    'nav.eligibility': 'Eligibility',
    'nav.benefits': 'Benefits',
    'nav.apply': 'How to Apply',
    'nav.documents': 'Documents',
    'nav.dbtLink': 'DBT Link',
    'nav.status': 'Status Guide',
    'nav.bharosaList': 'District List Guide',
    'nav.dates': 'Dates',
    'nav.updates': 'Updates',
    'nav.officialResources': 'Official Resources',
    'nav.tools': 'Tools',
    'nav.eligibilityChecker': 'Eligibility Checker',
    'nav.benefitCalculator': 'Benefit Calculator',
    'nav.documentChecklist': 'Document Checklist',
    'nav.faq': 'FAQ',
    'nav.about': 'About Us',
    'nav.contact': 'Contact Us',
    'nav.correction': 'Report a correction',
    'nav.privacy': 'Privacy Policy',
    'nav.terms': 'Terms',
    'nav.disclaimer': 'Disclaimer',
    'nav.editorial': 'Editorial Policy',
    'nav.sitemap': 'Sitemap',
    'meta.lastUpdated': 'Last Updated',
    'meta.published': 'Published',
    'meta.reviewedBy': 'Reviewed by editor',
    'common.readMore': 'Read more',
    'common.backHome': 'Back to Home',
    'common.home': 'Home',
    'common.source': 'Source',
    'common.sources': 'Sources',
    'common.related': 'Related guides',
    'common.disclaimer':
      'This is an independent informational website. It is not affiliated with, endorsed by, or operated by the Government of West Bengal.',
    'toc.title': 'On this page',
    'faq.title': 'Frequently Asked Questions',
    'notice.confirmed': 'Confirmed',
    'notice.announced': 'Cabinet Approved / Announced',
    'notice.proposed': 'Proposed',
    'notice.pending': 'Awaiting Official Notification',
    'notice.superseded': 'Superseded Policy',
    'notice.pending.text':
      'This detail has not yet been confirmed in a published departmental circular or gazette. Please treat it as awaiting official release.',
    'skip.toContent': 'Skip to main content',
    'ad.label': 'Advertisement'
  }
} as const;

export type UiKey = keyof (typeof ui)['bn'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

export function normalizePath(path: string): string {
  const withoutHashOrQuery = path.split(/[?#]/)[0] || '/';
  const withLeading = withoutHashOrQuery.startsWith('/') ? withoutHashOrQuery : `/${withoutHashOrQuery}`;
  if (withLeading === '/') return '/';
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Given a path in either language and a target language, return
 * the equivalent localized path.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = normalizePath(path);
  const bnPath = clean === '/en/' ? '/' : clean.replace(/^\/en\//, '/');
  if (lang === 'bn') return bnPath;
  return bnPath === '/' ? '/en/' : `/en${bnPath}`;
}

/**
 * Authoritative bilingual route manifest (bn -> en).
 * Only routes listed here emit reciprocal hreflang and language switch links.
 */
export const sitemapGroups = [
  { bn: 'প্রকল্পের গাইড', en: 'Scheme guides', links: [
    ['/', 'nav.home'], ['/eligibility/', 'nav.eligibility'], ['/benefits/', 'nav.benefits'],
    ['/how-to-apply/', 'nav.apply'], ['/documents/', 'nav.documents'], ['/dbt-link/', 'nav.dbtLink'],
    ['/status-check/', 'nav.status'], ['/bharosa-list/', 'nav.bharosaList'], ['/dates/', 'nav.dates'], ['/updates/', 'nav.updates'],
    ['/official-resources/', 'nav.officialResources'], ['/faq/', 'nav.faq']
  ] },
  { bn: 'সহায়ক টুল', en: 'Tools', links: [
    ['/tools/', 'nav.tools'], ['/eligibility-checker/', 'nav.eligibilityChecker'],
    ['/benefit-calculator/', 'nav.benefitCalculator'], ['/document-checklist/', 'nav.documentChecklist']
  ] },
  { bn: 'প্রকাশক ও নীতিমালা', en: 'Publisher and policies', links: [
    ['/about/', 'nav.about'], ['/contact/', 'nav.contact'], ['/privacy/', 'nav.privacy'],
    ['/terms/', 'nav.terms'], ['/disclaimer/', 'nav.disclaimer'], ['/editorial-policy/', 'nav.editorial'],
    ['/sitemap/', 'nav.sitemap']
  ] }
] as const;

export const TRANSLATED_PATHS: Record<string, string> = Object.fromEntries(
  sitemapGroups.flatMap((group) => group.links.map(([path]) => [path, localizePath(path, 'en')]))
);

export function getAlternatePath(currentPath: string, currentLang: Lang): string | null {
  const clean = normalizePath(currentPath);
  if (currentLang === 'bn') {
    return TRANSLATED_PATHS[clean] ?? null;
  }
  const match = Object.entries(TRANSLATED_PATHS).find(([, en]) => en === clean);
  return match ? match[0] : null;
}

const BN_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর'
];

const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatDisplayDate(isoDate: string, lang: Lang): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11) return isoDate;
  if (lang === 'bn') {
    return `${toBnDigits(day)} ${BN_MONTHS[monthIdx]}, ${toBnDigits(year)}`;
  }
  return `${day} ${EN_MONTHS[monthIdx]} ${year}`;
}
