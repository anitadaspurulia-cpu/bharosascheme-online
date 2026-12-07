export type WbDivisionId = 'presidency' | 'burdwan' | 'medinipur' | 'malda' | 'jalpaiguri';

export interface WbDivision {
  id: WbDivisionId;
  label: { bn: string; en: string };
}

export interface WbDistrictInfo {
  id: string;
  name: { bn: string; en: string };
  division: WbDivisionId;
  headquarters: { bn: string; en: string };
  officialPortalUrl: string;
  portalDomain: string;
  secondaryPortalUrl?: string;
  secondaryDomain?: string;
  verifiedOn: string;
  verificationChannel: { bn: string; en: string };
  searchAliases: string[];
}

export const DISTRICT_LIST_REVIEW_DATE = '2026-12-07';

export const WB_DIVISIONS: WbDivision[] = [
  { id: 'presidency', label: { bn: 'প্রেসিডেন্সি বিভাগ', en: 'Presidency Division' } },
  { id: 'burdwan', label: { bn: 'বর্ধমান বিভাগ', en: 'Burdwan Division' } },
  { id: 'medinipur', label: { bn: 'মেদিনীপুর বিভাগ', en: 'Medinipur Division' } },
  { id: 'malda', label: { bn: 'মালদা বিভাগ', en: 'Malda Division' } },
  { id: 'jalpaiguri', label: { bn: 'জলপাইগুড়ি বিভাগ', en: 'Jalpaiguri Division' } }
];

const STANDARD_CHANNEL = {
  bn: 'সংশ্লিষ্ট বিডিও (BDO) / পুরসভা অফিস, এসডিও (SDO) যুব কল্যাণ দপ্তর ও অফিসিয়াল হেল্পলাইন 6292248888',
  en: 'Local BDO / Municipality desk, SDO Youth Welfare office, and state BHARSHA helpline 6292248888'
};

export const WB_DISTRICTS: WbDistrictInfo[] = [
  {
    id: 'alipurduar',
    name: { bn: 'আলিপুরদুয়ার', en: 'Alipurduar' },
    division: 'jalpaiguri',
    headquarters: { bn: 'আলিপুরদুয়ার', en: 'Alipurduar' },
    officialPortalUrl: 'https://alipurduar.gov.in/',
    portalDomain: 'alipurduar.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['alipurduar', 'falakata', 'birpara', 'kalchini', 'madarihat', 'আলিপুরদুয়ার', 'ফালাকাটা']
  },
  {
    id: 'bankura',
    name: { bn: 'বাঁকুড়া', en: 'Bankura' },
    division: 'medinipur',
    headquarters: { bn: 'বাঁকুড়া', en: 'Bankura' },
    officialPortalUrl: 'https://bankura.gov.in/',
    portalDomain: 'bankura.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['bankura', 'bishnupur', 'khatra', 'sonamukhi', 'barjora', 'বাঁকুড়া', 'বিষ্ণুপুর', 'খাতড়া']
  },
  {
    id: 'birbhum',
    name: { bn: 'বীরভূম', en: 'Birbhum' },
    division: 'burdwan',
    headquarters: { bn: 'সিউড়ি', en: 'Suri' },
    officialPortalUrl: 'https://birbhum.gov.in/',
    portalDomain: 'birbhum.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['birbhum', 'suri', 'bolpur', 'rampurhat', 'sainthia', 'বীরভূম', 'সিউড়ি', 'বোলপুর', 'রামপুরহাট']
  },
  {
    id: 'cooch-behar',
    name: { bn: 'কোচবিহার', en: 'Cooch Behar' },
    division: 'jalpaiguri',
    headquarters: { bn: 'কোচবিহার', en: 'Cooch Behar' },
    officialPortalUrl: 'https://coochbehar.gov.in/',
    portalDomain: 'coochbehar.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['cooch behar', 'coochbehar', 'koch bihar', 'dinhata', 'mathabhanga', 'tufanganj', 'mekhliganj', 'কোচবিহার', 'দিনহাটা']
  },
  {
    id: 'dakshin-dinajpur',
    name: { bn: 'দক্ষিণ দিনাজপুর', en: 'Dakshin Dinajpur' },
    division: 'malda',
    headquarters: { bn: 'বালুরঘাট', en: 'Balurghat' },
    officialPortalUrl: 'https://ddinajpur.nic.in/',
    portalDomain: 'ddinajpur.nic.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['dakshin dinajpur', 'south dinajpur', 'ddinajpur', 'balurghat', 'gangarampur', 'বালুরঘাট', 'দক্ষিণ দিনাজপুর', 'গঙ্গারামপুর']
  },
  {
    id: 'darjeeling',
    name: { bn: 'দার্জিলিং', en: 'Darjeeling' },
    division: 'jalpaiguri',
    headquarters: { bn: 'দার্জিলিং', en: 'Darjeeling' },
    officialPortalUrl: 'https://darjeeling.gov.in/',
    portalDomain: 'darjeeling.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['darjeeling', 'siliguri', 'kurseong', 'mirik', 'দার্জিলিং', 'শিলিগুড়ি', 'কার্শিয়াং']
  },
  {
    id: 'hooghly',
    name: { bn: 'হুগলি', en: 'Hooghly' },
    division: 'burdwan',
    headquarters: { bn: 'চুঁচুড়া', en: 'Chinsurah' },
    officialPortalUrl: 'https://hooghly.nic.in/',
    portalDomain: 'hooghly.nic.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['hooghly', 'hugli', 'chinsurah', 'chuchura', 'serampore', 'srirampur', 'chandannagar', 'arambagh', 'হুগলি', 'চুঁচুড়া', 'শ্রীরামপুর', 'আরামবাগ']
  },
  {
    id: 'howrah',
    name: { bn: 'হাওড়া', en: 'Howrah' },
    division: 'presidency',
    headquarters: { bn: 'হাওড়া', en: 'Howrah' },
    officialPortalUrl: 'https://howrah.gov.in/',
    portalDomain: 'howrah.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['howrah', 'haora', 'uluberia', 'domjur', 'bally', 'হাওড়া', 'উলুবেড়িয়া']
  },
  {
    id: 'jalpaiguri',
    name: { bn: 'জলপাইগুড়ি', en: 'Jalpaiguri' },
    division: 'jalpaiguri',
    headquarters: { bn: 'জলপাইগুড়ি', en: 'Jalpaiguri' },
    officialPortalUrl: 'https://jalpaiguri.gov.in/',
    portalDomain: 'jalpaiguri.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['jalpaiguri', 'malbazar', 'dhupguri', 'maynaguri', 'জলপাইগুড়ি', 'ধূপগুড়ি', 'মালবাজার']
  },
  {
    id: 'jhargram',
    name: { bn: 'ঝাড়গ্রাম', en: 'Jhargram' },
    division: 'medinipur',
    headquarters: { bn: 'ঝাড়গ্রাম', en: 'Jhargram' },
    officialPortalUrl: 'https://jhargram.gov.in/',
    portalDomain: 'jhargram.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['jhargram', 'belpahari', 'gopiballavpur', 'ঝাড়গ্রাম', 'জঙ্গলমহল']
  },
  {
    id: 'kalimpong',
    name: { bn: 'কালিম্পং', en: 'Kalimpong' },
    division: 'jalpaiguri',
    headquarters: { bn: 'কালিম্পং', en: 'Kalimpong' },
    officialPortalUrl: 'https://kalimpong.gov.in/',
    portalDomain: 'kalimpong.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['kalimpong', 'gorubathan', 'কালিম্পং']
  },
  {
    id: 'kolkata',
    name: { bn: 'কলকাতা', en: 'Kolkata' },
    division: 'presidency',
    headquarters: { bn: 'কলকাতা', en: 'Kolkata' },
    officialPortalUrl: 'https://www.kmcgov.in/',
    portalDomain: 'kmcgov.in',
    secondaryPortalUrl: 'https://wb.gov.in/',
    secondaryDomain: 'wb.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: {
      bn: 'কলকাতা পৌরসংস্থা (KMC) বরো/ওয়ার্ড অফিস, রাজ্য যুব কল্যাণ দপ্তর ও হেল্পলাইন 6292248888',
      en: 'Kolkata Municipal Corporation (KMC) borough desk, Youth Services Dept, and helpline 6292248888'
    },
    searchAliases: ['kolkata', 'calcutta', 'kmc', 'ballygunge', 'behala', 'tollygunge', 'jadavpur', 'কলকাতা']
  },
  {
    id: 'malda',
    name: { bn: 'মালদা', en: 'Malda' },
    division: 'malda',
    headquarters: { bn: 'ইংলিশ বাজার (মালদা)', en: 'English Bazar (Malda)' },
    officialPortalUrl: 'https://malda.gov.in/',
    portalDomain: 'malda.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['malda', 'maldah', 'english bazar', 'chanchal', 'kaliachak', 'মালদা', 'মালদহ', 'চাঁচল']
  },
  {
    id: 'murshidabad',
    name: { bn: 'মুর্শিদাবাদ', en: 'Murshidabad' },
    division: 'malda',
    headquarters: { bn: 'বহরমপুর', en: 'Baharampur' },
    officialPortalUrl: 'https://murshidabad.gov.in/',
    portalDomain: 'murshidabad.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['murshidabad', 'berhampore', 'baharampur', 'jangipur', 'lalbagh', 'kandi', 'domkal', 'মুর্শিদাবাদ', 'বহরমপুর', 'জঙ্গিপুর', 'কান্দি']
  },
  {
    id: 'nadia',
    name: { bn: 'নদিয়া', en: 'Nadia' },
    division: 'presidency',
    headquarters: { bn: 'কৃষ্ণনগর', en: 'Krishnanagar' },
    officialPortalUrl: 'https://nadia.gov.in/',
    portalDomain: 'nadia.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['nadia', 'nadiya', 'krishnanagar', 'kalyani', 'ranaghat', 'tehatta', 'nabadwip', 'নদিয়া', 'কৃষ্ণনগর', 'কল্যাণী', 'রানাঘাট']
  },
  {
    id: 'north-24-parganas',
    name: { bn: 'উত্তর ২৪ পরগনা', en: 'North 24 Parganas' },
    division: 'presidency',
    headquarters: { bn: 'বারাসাত', en: 'Barasat' },
    officialPortalUrl: 'https://north24parganas.gov.in/',
    portalDomain: 'north24parganas.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['north 24 parganas', 'n24pgs', '24 parganas north', 'barasat', 'barrackpore', 'basirhat', 'bongaon', 'bidhannagar', 'উত্তর ২৪ পরগনা', 'বারাসাত', 'ব্যারাকপুর', 'বসিরহাট', 'বনগাঁ']
  },
  {
    id: 'paschim-bardhaman',
    name: { bn: 'পশ্চিম বর্ধমান', en: 'Paschim Bardhaman' },
    division: 'burdwan',
    headquarters: { bn: 'আসানসোল', en: 'Asansol' },
    officialPortalUrl: 'https://paschimbardhaman.gov.in/',
    portalDomain: 'paschimbardhaman.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['paschim bardhaman', 'west bardhaman', 'west burdwan', 'asansol', 'durgapur', 'raniganj', 'পশ্চিম বর্ধমান', 'আসানসোল', 'দুর্গাপুর']
  },
  {
    id: 'paschim-medinipur',
    name: { bn: 'পশ্চিম মেদিনীপুর', en: 'Paschim Medinipur' },
    division: 'medinipur',
    headquarters: { bn: 'মেদিনীপুর', en: 'Medinipur' },
    officialPortalUrl: 'https://paschimmedinipur.gov.in/',
    portalDomain: 'paschimmedinipur.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['paschim medinipur', 'west midnapore', 'midnapore', 'kharagpur', 'ghatal', 'পশ্চিম মেদিনীপুর', 'মেদিনীপুর', 'খড়গপুর', 'ঘাটাল']
  },
  {
    id: 'purba-bardhaman',
    name: { bn: 'পূর্ব বর্ধমান', en: 'Purba Bardhaman' },
    division: 'burdwan',
    headquarters: { bn: 'বর্ধমান', en: 'Bardhaman' },
    officialPortalUrl: 'https://purbabardhaman.nic.in/',
    portalDomain: 'purbabardhaman.nic.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['purba bardhaman', 'east bardhaman', 'east burdwan', 'burdwan', 'kalna', 'katwa', 'পূর্ব বর্ধমান', 'বর্ধমান', 'কালনা', 'কাটোয়া']
  },
  {
    id: 'purba-medinipur',
    name: { bn: 'পূর্ব মেদিনীপুর', en: 'Purba Medinipur' },
    division: 'medinipur',
    headquarters: { bn: 'তমলুক', en: 'Tamluk' },
    officialPortalUrl: 'https://purbamedinipur.gov.in/',
    portalDomain: 'purbamedinipur.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['purba medinipur', 'east midnapore', 'tamluk', 'haldia', 'contai', 'kanthi', 'egra', 'পূর্ব মেদিনীপুর', 'তমলুক', 'হলদিয়া', 'কাঁথি']
  },
  {
    id: 'purulia',
    name: { bn: 'পুরুলিয়া', en: 'Purulia' },
    division: 'medinipur',
    headquarters: { bn: 'পুরুলিয়া', en: 'Purulia' },
    officialPortalUrl: 'https://purulia.gov.in/',
    portalDomain: 'purulia.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['purulia', 'puruliya', 'raghunathpur', 'jhalda', 'manbazar', 'পুরুলিয়া', 'রঘুনাথপুর', 'ঝালদা']
  },
  {
    id: 'south-24-parganas',
    name: { bn: 'দক্ষিণ ২৪ পরগনা', en: 'South 24 Parganas' },
    division: 'presidency',
    headquarters: { bn: 'আলিপুর', en: 'Alipore' },
    officialPortalUrl: 'https://s24pgs.gov.in/',
    portalDomain: 's24pgs.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['south 24 parganas', 's24pgs', '24 parganas south', 'alipore', 'baruipur', 'diamond harbour', 'canning', 'kakdwip', 'দক্ষিণ ২৪ পরগনা', 'আলিপুর', 'বারুইপুর', 'ডায়মন্ড হারবার', 'ক্যানিং']
  },
  {
    id: 'uttar-dinajpur',
    name: { bn: 'উত্তর দিনাজপুর', en: 'Uttar Dinajpur' },
    division: 'malda',
    headquarters: { bn: 'রায়গঞ্জ', en: 'Raiganj' },
    officialPortalUrl: 'https://uttardinajpur.gov.in/',
    portalDomain: 'uttardinajpur.gov.in',
    verifiedOn: DISTRICT_LIST_REVIEW_DATE,
    verificationChannel: STANDARD_CHANNEL,
    searchAliases: ['uttar dinajpur', 'north dinajpur', 'raiganj', 'islampur', 'kaliyaganj', 'উত্তর দিনাজপুর', 'রায়গঞ্জ', 'ইসলামপুর']
  }
];
