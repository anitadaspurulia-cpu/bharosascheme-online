const DEFAULT_ADS_TXT_LINE = 'google.com, pub-9517250490531458, DIRECT, f08c47fec0942fa0';
const DEFAULT_ADSENSE_CLIENT = 'ca-pub-9517250490531458';

const adsTxtLine = import.meta.env.ADSENSE_ADS_TXT_LINE?.trim() || DEFAULT_ADS_TXT_LINE;
const publisher = /^google\.com,\s*(pub-\d{16}),\s*DIRECT,\s*f08c47fec0942fa0$/.exec(adsTxtLine)?.[1];
const adsenseClient = import.meta.env.PUBLIC_ADSENSE_CLIENT?.trim() || DEFAULT_ADSENSE_CLIENT;
const adsenseDatesSlot = import.meta.env.PUBLIC_ADSENSE_DATES_SLOT?.trim() ?? '';
const adsenseEnabled = String(import.meta.env.ADSENSE_SERVING_ENABLED).trim() === 'true';

if (adsTxtLine && !publisher) {
  throw new Error('ADSENSE_ADS_TXT_LINE must be the direct Google entry copied from the AdSense account.');
}
if (adsenseClient && (!/^ca-pub-\d{16}$/.test(adsenseClient) || (publisher && adsenseClient !== `ca-${publisher}`))) {
  throw new Error('PUBLIC_ADSENSE_CLIENT must be the valid AdSense account ID matching any configured ads.txt entry.');
}
if (adsenseEnabled && (!publisher || adsenseClient !== `ca-${publisher}` || !/^\d+$/.test(adsenseDatesSlot))) {
  throw new Error('Ad serving requires a matching AdSense publisher, ads.txt entry and Dates ad unit ID.');
}

export const POLICY_EFFECTIVE_DATE = '2026-11-27';

export const SITE = {
  url: 'https://bharosascheme.online',
  name: 'Bharosa Scheme',
  nameBn: 'ভরসা প্রকল্প',
  shortName: 'Bharosa',
  locale: { bn: 'bn-IN', en: 'en-IN' },
  ogLocale: { bn: 'bn_IN', en: 'en_IN' },
  defaultLocale: 'bn',
  twitter: '', // leave empty unless a real account exists
  email: import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || 'contact@bharosascheme.online',
  publisher: 'BharosaScheme.online (Non-Government Information Site)',
  edition: '2026',
  defaultOgImage: { bn: '/og/bengali.png', en: '/og/default.png' },
  contactEndpoint: import.meta.env.PUBLIC_CONTACT_ENDPOINT?.trim() ?? '',
  plausibleDomain: import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN?.trim() ?? '',
  googleTagId: import.meta.env.PUBLIC_GTM_ID?.trim() || 'GTM-T3P77456',
  adsense: {
    enabled: adsenseEnabled,
    client: adsenseClient,
    datesSlot: adsenseDatesSlot,
    adsTxtLine
  },
  gscVerification: import.meta.env.PUBLIC_GSC_VERIFICATION?.trim() ?? '',
  bingVerification: import.meta.env.PUBLIC_BING_VERIFICATION?.trim() ?? ''
} as const;
