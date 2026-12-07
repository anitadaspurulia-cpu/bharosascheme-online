/**
 * Centralized, typed scheme information — SINGLE SOURCE OF TRUTH.
 *
 * RULE: Do not hardcode scheme rules, amounts, dates, or source URLs
 * in page templates. Always import from here.
 *
 * Status meanings:
 *   confirmed  — published in an official Government Order (GO), Gazette, or live .gov.in guideline
 *   announced  — stated by the State Cabinet / Chief Minister in official press briefings and verified
 *                in primary news reporting, awaiting formal departmental GO/circular
 *   proposed   — scheduled/manifesto future phase (e.g., FY 2028-29 increase); never shown as currently active
 *   pending    — awaiting official departmental clarification/notification
 *   superseded — earlier scheme/policy replaced by Bharosa Scheme
 */

export type VerificationStatus =
  | 'confirmed'
  | 'announced'
  | 'proposed'
  | 'pending'
  | 'superseded';

export interface VerifiedField<T> {
  value: T;
  shortValue?: { bn: string; en: string };
  status: VerificationStatus;
  lastReviewed: string; // YYYY-MM-DD
  sourceRefs: string[]; // keys in SOURCE_REGISTER
  note?: { bn: string; en: string };
}

export interface SourceRef {
  id: string;
  title: { bn: string; en: string };
  publisher: string;
  url: string;
  publishedOn?: string; // YYYY-MM-DD
  verifiedOn: string; // YYYY-MM-DD
  type:
    | 'govt-portal'
    | 'govt-notification'
    | 'govt-press'
    | 'news'
    | 'other';
  notes?: { bn: string; en: string };
}

export const REVIEW_DATE = '2026-12-03';

export const SOURCE_REGISTER: Record<string, SourceRef> = {
  wb_bharsha_portal: {
    id: 'wb_bharsha_portal',
    title: {
      bn: 'পশ্চিমবঙ্গ BHARSHA (ভরসা) অফিসিয়াল পোর্টাল',
      en: 'Official BHARSHA Portal — Dept. of Youth Services & Sports'
    },
    publisher: 'Department of Youth Services & Sports, Government of West Bengal',
    url: 'https://bharsha.wb.gov.in/',
    verifiedOn: '2026-12-03',
    type: 'govt-portal',
    notes: {
      bn: 'ভরসা প্রকল্পের অফিসিয়াল সরকারি পোর্টাল (ইংরেজিতে): বিজ্ঞপ্তি PDF, যোগ্যতা ও বয়স যাচাই, হেল্পডেস্ক (6292248888 / bharsha.yss@gmail.com) এবং শুধুমাত্র দপ্তরীয় অফিসারদের লগইন চালু হয়েছে; পাবলিক অনলাইন আবেদন প্রক্রিয়া এখনো ঘোষিত হয়নি।',
      en: 'Official BHARSHA portal featuring Notification PDF, eligibility checker, helpdesk (6292248888 / bharsha.yss@gmail.com), and an officers-only admin login; public application process is yet to be announced.'
    }
  },
  wb_bharsha_notification_1277: {
    id: 'wb_bharsha_notification_1277',
    title: {
      bn: 'সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 (২৫ নভেম্বর ২০২৬, PDF)',
      en: 'Official Notification No. 1277/DYS/1S-03/2026 (25 Nov 2026, PDF)'
    },
    publisher: 'Department of Youth Services & Sports, Government of West Bengal',
    url: 'https://bharsha.wb.gov.in/SKM_C45826112516080.pdf',
    publishedOn: '2026-11-25',
    verifiedOn: '2026-12-03',
    type: 'govt-notification',
    notes: {
      bn: 'সচিব অবনীন্দ্র সিং (IAS) স্বাক্ষরিত ৪ পাতার সরকারি আদেশ: ১ জানুয়ারি ২০২৭ থেকে কার্যকর, বয়স ২১–৪৫ (০১.০১.২০২৭ অনুযায়ী), সর্বোচ্চ ৫ বছর ₹১,৫০০/₹২,০০০, মানবিক/দিব্যাঙ্গ ভাতা অনুমোদিত ও SIR 2026/CAA শর্ত।',
      en: 'Signed 4-page Government Notification establishing BHARSHA from 01.01.2027, age 21–45 as on 01.01.2027, Rs 1,500/Rs 2,000 up to 5 years, Divyangjan (Manabik) exception, SIR 2026/CAA rule, and helpline details.'
    }
  },
  wb_portal: {
    id: 'wb_portal',
    title: {
      bn: 'পশ্চিমবঙ্গ সরকার — মূল রাজ্য পোর্টাল',
      en: 'Government of West Bengal — Official State Portal'
    },
    publisher: 'Government of West Bengal',
    url: 'https://wb.gov.in/',
    verifiedOn: '2026-12-03',
    type: 'govt-portal',
    notes: {
      bn: 'রাজ্য সরকারের মূল পোর্টাল; ভরসা প্রকল্পের আলাদা পোর্টাল bharsha.wb.gov.in ও বিজ্ঞপ্তি নং 1277 প্রকাশিত হয়েছে।',
      en: 'Official state portal; BHARSHA now runs its dedicated portal at bharsha.wb.gov.in with Notification No. 1277.'
    }
  },
  wb_youth_sports_portal: {
    id: 'wb_youth_sports_portal',
    title: {
      bn: 'পশ্চিমবঙ্গ যুব কল্যাণ ও ক্রীড়া দপ্তর পোর্টাল',
      en: 'Department of Youth Services and Sports, Govt of West Bengal'
    },
    publisher: 'Department of Youth Services and Sports, West Bengal',
    url: 'https://sportsandyouth.wb.gov.in/',
    verifiedOn: '2026-12-03',
    type: 'govt-portal',
    notes: {
      bn: 'এই দপ্তরই ২৫ নভেম্বর ২০২৬-এর বিজ্ঞপ্তি 1277/DYS/1S-03/2026 ও bharsha.wb.gov.in পরিচালনা করছে।',
      en: 'Nodal department issuing Notification 1277/DYS/1S-03/2026 and operating bharsha.wb.gov.in.'
    }
  },
  wb_yubasathi_portal: {
    id: 'wb_yubasathi_portal',
    title: {
      bn: 'বাংলার যুবসাথী পূর্ববর্তী পোর্টাল',
      en: 'Erstwhile Banglar Yuba Sathi Portal'
    },
    publisher: 'Government of West Bengal',
    url: 'https://yubasathi.wb.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'পূর্ববর্তী যুবসাথী প্রকল্পের পোর্টাল (পুরানো TLS কনফিগারেশনের কারণে কিছু ব্রাউজারে সতর্কতা দেখাতে পারে)।',
      en: 'Portal for the earlier Yuba Sathi scheme (uses legacy TLS settings on server).'
    }
  },
  wb_employment_bank: {
    id: 'wb_employment_bank',
    title: {
      bn: 'পশ্চিমবঙ্গ এমপ্লয়মেন্ট ব্যাঙ্ক পোর্টাল',
      en: 'West Bengal Employment Bank (Labour Department)'
    },
    publisher: 'Department of Labour, Government of West Bengal',
    url: 'https://employmentbankwb.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'শ্রম দপ্তরের অধীনস্থ কর্মসংস্থান পোর্টাল (যুবশ্রী/কর্মপ্রার্থী তালিকা; ভরসা প্রকল্প থেকে পৃথক)।',
      en: 'Labour Department jobseeker/Yuvashree portal (separate from Bharosa Scheme).'
    }
  },
  wb_cmo_portal: {
    id: 'wb_cmo_portal',
    title: {
      bn: 'মুখ্যমন্ত্রীর দপ্তর / আপনার সরকার আপনার পাশে পোর্টাল',
      en: 'CMO West Bengal / Apnar Sarkar Apnar Pashe Portal'
    },
    publisher: 'Chief Minister Office, Government of West Bengal',
    url: 'https://cmo.wb.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'নতুন বা বাদ পড়া আবেদনকারীদের জন্য এই গ্রিভেন্স/আউটরিচ চ্যানেল ব্যবহারের ঘোষণা করা হয়েছে।',
      en: 'Announced channel for new or excluded applicants to submit documents via CMRO/grievance cell.'
    }
  },
  wb_apas_portal: {
    id: 'wb_apas_portal',
    title: {
      bn: 'পশ্চিমবঙ্গ আমাদের পাড়া আমাদের সমাধান (APAS) পোর্টাল',
      en: 'West Bengal Amader Para Amader Samadhan (APAS) Portal'
    },
    publisher: 'Government of West Bengal',
    url: 'https://apas.wb.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'স্থানীয় শিবির ও এলাকার সমস্যা সংক্রান্ত রাজ্য সরকারি পোর্টাল (২৫ নভেম্বর ২০২৬-এ সরাসরি অনুরোধে টাইমআউট হয়েছে); ভরসার আলাদা আবেদন পোর্টাল নয়।',
      en: 'State outreach/local camp portal (timed out during direct check on 25 Nov 2026); not the dedicated Bharosa application URL.'
    }
  },
  uidai_myaadhaar: {
    id: 'uidai_myaadhaar',
    title: {
      bn: 'UIDAI myAadhaar পোর্টাল (ব্যাঙ্ক আধার সিডিং স্ট্যাটাস)',
      en: 'UIDAI myAadhaar Portal — Official Bank Seeding Status'
    },
    publisher: 'Unique Identification Authority of India (UIDAI)',
    url: 'https://myaadhaar.uidai.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'কোন ব্যাঙ্ক অ্যাকাউন্ট NPCI DBT-তে সক্রিয় আছে তা OTP দিয়ে নিরাপদে দেখার অফিশিয়াল সরকারি পোর্টাল।',
      en: 'Official central portal showing which bank account is actively seeded on the NPCI Aadhaar Mapper.'
    }
  },
  npci_portal: {
    id: 'npci_portal',
    title: {
      bn: 'NPCI অফিসিয়াল পোর্টাল (BASE — ভারত আধার সিডিং এনাবলার)',
      en: 'NPCI Official Portal — Bharat Aadhaar Seeding Enabler (BASE)'
    },
    publisher: 'National Payments Corporation of India (NPCI)',
    url: 'https://www.npci.org.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'Consumer → BASE সেকশনের মাধ্যমে আধার-ব্যাঙ্ক DBT ম্যাপিং তথ্য দেখার অফিসিয়াল পোর্টাল।',
      en: 'Official NPCI portal hosting BASE Aadhaar-bank DBT mapping verification under the Consumer tab.'
    }
  },
  dbt_bharat_portal: {
    id: 'dbt_bharat_portal',
    title: {
      bn: 'DBT ভারত পোর্টাল (কেন্দ্রীয় ডাইরেক্ট বেনিফিট ট্রান্সফার নির্দেশিকা)',
      en: 'DBT Bharat Official Portal (Direct Benefit Transfer Guidelines)'
    },
    publisher: 'DBT Mission, Government of India',
    url: 'https://dbtbharat.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'আধার-ভিত্তিক DBT পেমেন্ট নিয়মাবলি ও নাগরিক নির্দেশিকার অফিশিয়াল পোর্টাল।',
      en: 'Official DBT Mission guidance explaining Aadhaar-based Direct Benefit Transfer rules.'
    }
  },
  indian_express_2026_11_23: {
    id: 'indian_express_2026_11_23',
    title: {
      bn: 'দ্য ইন্ডিয়ান এক্সপ্রেস — পশ্চিমবঙ্গ ভরসা প্রকল্প ও মন্ত্রিসভার সিদ্ধান্ত (২৩ নভেম্বর ২০২৬)',
      en: 'The Indian Express — Bengal govt renames youth allowance scheme as Bharosa (23 Nov 2026)'
    },
    publisher: 'The Indian Express',
    url: 'https://indianexpress.com/article/cities/kolkata/west-bengal-bharosa-scheme-stipend-job-exam-fee-waiver-suvendu-adhikari-10975383/',
    publishedOn: '2026-11-23',
    verifiedOn: '2026-11-25',
    type: 'news'
  },
  the_hindu_2026_11_23: {
    id: 'the_hindu_2026_11_23',
    title: {
      bn: 'দ্য হিন্দু — পশ্চিমবঙ্গ বেকার যুবকদের জন্য মাসিক ২,০০০ টাকা ভাতা ঘোষণা (২৩ নভেম্বর ২০২৬)',
      en: 'The Hindu — West Bengal CM announces Rs 2,000 monthly allowance for unemployed youths (23 Nov 2026)'
    },
    publisher: 'The Hindu',
    url: 'https://www.thehindu.com/news/national/west-bengal/west-bengal-cm-announces-2000-monthly-allowance-for-unemployed-youths/article71735652.ece',
    publishedOn: '2026-11-23',
    verifiedOn: '2026-11-25',
    type: 'news'
  },
  eisamay_2026_11_23: {
    id: 'eisamay_2026_11_23',
    title: {
      bn: 'এই সময় — যুবসাথী নাম বদলে ভরসা, কারা কত টাকা পাবেন ও শর্তাবলি (২৩ নভেম্বর ২০২৬)',
      en: 'Ei Samay — Yuba Sathi renamed to Bharosa: rates, age, Aadhaar & Annapurna exclusion (23 Nov 2026)'
    },
    publisher: 'Ei Samay',
    url: 'https://eisamay.com/west-bengal-news/kolkata-news/cm-suvendu-adhikari-announcement-of-bharosa-scheme-west-bengal-yuva-sathi-from-when-allowence-will-be-given/200570464.cms',
    publishedOn: '2026-11-23',
    verifiedOn: '2026-11-25',
    type: 'news'
  },
  etv_bharat_2026_11_23: {
    id: 'etv_bharat_2026_11_23',
    title: {
      bn: 'ইটিভি ভারত বাংলা — ভরসা প্রকল্পে ১৫ মাসের ভাতা, ৩১ ডিসেম্বরের মধ্যে যাচাই ও ১৫ দিনের তালিকা সংশোধন',
      en: 'ETV Bharat Bengali — 15-month Phase 1 rates, Dec 31 verification, 15-day review cycle (23 Nov 2026)'
    },
    publisher: 'ETV Bharat',
    url: 'https://www.etvbharat.com/bn/state/bharosa-scheme-bengal-govt-announces-rs-2000-monthly-allowance-for-unemployed-graduates-from-january-2027-wbs26112304776',
    publishedOn: '2026-11-23',
    verifiedOn: '2026-11-25',
    type: 'news'
  },
  the_hindu_2026_02_23: {
    id: 'the_hindu_2026_02_23',
    title: {
      bn: 'দ্য হিন্দু — পূর্ববর্তী বাংলার যুবসাথী প্রকল্প (২৩ ফেব্রুয়ারি ২০২৬)',
      en: 'The Hindu — Bengal unemployment aid scheme background (23 Feb 2026)'
    },
    publisher: 'The Hindu',
    url: 'https://www.thehindu.com/news/national/west-bengal/bengal-unemployment-aid-scheme-queuing-up-for-cash/article70663116.ece',
    publishedOn: '2026-02-23',
    verifiedOn: '2026-11-25',
    type: 'news'
  },
  wb_kmc_portal: {
    id: 'wb_kmc_portal',
    title: {
      bn: 'কলকাতা পৌরসংস্থা (KMC) অফিসিয়াল পোর্টাল',
      en: 'Kolkata Municipal Corporation (KMC) Official Portal'
    },
    publisher: 'Kolkata Municipal Corporation, Government of West Bengal',
    url: 'https://www.kmcgov.in/',
    verifiedOn: '2026-12-07',
    type: 'govt-portal',
    notes: {
      bn: 'কলকাতা পৌর এলাকার বরো ও নাগরিক পরিষেবার অফিসিয়াল ওয়েবসাইট।',
      en: 'Official municipal portal for Kolkata Municipal Corporation boroughs and civic desks.'
    }
  }
};

export interface BenefitTier {
  id: 'graduate_tech' | 'non_graduate';
  label: { bn: string; en: string };
  phase1MonthlyInr: number;
  phase2ProposedMonthlyInr: number;
  statusPhase1: VerificationStatus;
  statusPhase2: VerificationStatus;
}

export interface TimelineEvent {
  id: 'predecessor' | 'cabinet' | 'notification' | 'verification' | 'first-payment' | 'proposed-increase';
  dateLabel: { bn: string; en: string };
  isoDate?: string;
  title: { bn: string; en: string };
  detail: { bn: string; en: string };
  status: VerificationStatus;
  lastReviewed: string;
  sourceRefs: string[];
}

export interface SchemeUpdate {
  id: string;
  date: string; // YYYY-MM-DD
  title: { bn: string; en: string };
  summary: { bn: string; en: string };
  status: VerificationStatus;
  sourceRefs: string[];
}

export interface SchemeData {
  name: { bn: string; en: string };
  officialTitleNote: VerifiedField<{ bn: string; en: string }>;
  relatedNames: Array<{
    name: { bn: string; en: string };
    relationship: { bn: string; en: string };
    status: VerificationStatus;
    lastReviewed: string;
    sourceRefs: string[];
  }>;
  administeredBy: VerifiedField<{ bn: string; en: string }>;
  summary: VerifiedField<{ bn: string; en: string }>;
  objective: VerifiedField<{ bn: string; en: string }>;
  operationalStatus: VerifiedField<{ bn: string; en: string }>;
  phase1DurationMonths: number;
  maxDurationMonths: number;
  maxDurationYears: number;
  ageCutoffDate: string;
  notificationNumber: string;
  benefitTiers: {
    status: VerificationStatus;
    lastReviewed: string;
    sourceRefs: string[];
    tiers: BenefitTier[];
    phase1Window: { bn: string; en: string };
    phase2Window: { bn: string; en: string };
    paymentMethod: { bn: string; en: string };
    reviewCadenceDays: number;
    disbursementSchedule: { bn: string; en: string };
  };
  eligibility: {
    minAge: VerifiedField<number>;
    maxAge: VerifiedField<number>;
    residency: VerifiedField<{ bn: string; en: string }>;
    education: VerifiedField<{ bn: string; en: string }>;
    employmentStatus: VerifiedField<{ bn: string; en: string }>;
    familyCapMembers: VerifiedField<number>;
    excludedSchemes: VerifiedField<{ bn: string; en: string }>;
    electoralRoll: VerifiedField<{ bn: string; en: string }>;
    familyIncomeLimit: VerifiedField<number | null>;
    aadhaarBankLink: VerifiedField<{ bn: string; en: string }>;
  };
  applicationChannels: {
    existingApplicants: VerifiedField<{ bn: string; en: string }>;
    newApplicants: VerifiedField<{ bn: string; en: string }>;
    onlineApplyOpen: boolean;
    onlineApplyStatus: VerifiedField<{ bn: string; en: string }>;
    officialPortalUrl: VerifiedField<string | null>;
    officialStatusPortalUrl: VerifiedField<string | null>;
    officialGoUrl: VerifiedField<string | null>;
    helpline: VerifiedField<string | null>;
    officialEmail: string;
  };
  requiredDocuments: {
    official: Array<{ bn: string; en: string; status: VerificationStatus; sourceRefs: string[] }>;
    preparatory: Array<{ bn: string; en: string; note?: { bn: string; en: string } }>;
  };
  timeline: TimelineEvent[];
  updates: SchemeUpdate[];
}

export const scheme: SchemeData = {
  name: {
    bn: 'ভরসা প্রকল্প (BHARSHA / ভরসা)',
    en: 'BHARSHA Scheme (Bharosa / ভরসা)'
  },
  officialTitleNote: {
    value: {
      bn: 'মন্ত্রিসভার অনুমোদনের পর ২৫ নভেম্বর ২০২৬-এর সরকারি বিজ্ঞপ্তি (No. 1277/DYS/1S-03/2026) ও অফিসিয়াল পোর্টাল bharsha.wb.gov.in-এ প্রকল্পের সরকারি নাম ‘BHARSHA (ভরসা)’ নির্ধারিত হয়েছে (আগের বাংলার যুবসাথী প্রকল্প পুনর্গঠিত)।',
      en: 'Following Cabinet clearance, Official Notification No. 1277/DYS/1S-03/2026 (25 Nov 2026) and bharsha.wb.gov.in establish the official name BHARSHA (ভরসা), replacing Banglar Yuva Sathi under Youth Services & Sports.'
    },
    status: 'confirmed',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal', 'indian_express_2026_11_23']
  },
  relatedNames: [
    {
      name: { bn: 'BHARSHA / ভরসা প্রকল্প', en: 'BHARSHA / Bharosa Scheme' },
      relationship: {
        bn: 'সরকারি বিজ্ঞপ্তি 1277/DYS/1S-03/2026 (২৫.১১.২০২৬) দ্বারা নিশ্চিত প্রকল্প; ১ জানুয়ারি ২০২৭ থেকে কার্যকর',
        en: 'Officially notified scheme under GO 1277/DYS/1S-03/2026 (25.11.2026); effective 1 January 2027'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    {
      name: { bn: 'বাংলার যুবসাথী (Yuva Sathi)', en: 'Banglar Yuva Sathi' },
      relationship: {
        bn: 'পূর্ববর্তী সরকারের সমতল ₹১,৫০০/মাস প্রকল্প (প্রায় ৫৪ লক্ষ তালিকা বর্তমানে যাচাইাধীন)',
        en: 'Predecessor flat Rs 1,500/month scheme; ~54 lakh existing records undergoing verification'
      },
      status: 'superseded',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['the_hindu_2026_02_23', 'indian_express_2026_11_23']
    },
    {
      name: { bn: 'যুবশক্তি / যুবশক্তি ভরসা কার্ড', en: 'Yuvashakti / Yuva Shakti Bharosa Card' },
      relationship: {
        bn: '২০২৬ নির্বাচনী ইস্তাহার ও বাজেটের উচ্চতর ₹৩,০০০/₹২,০০০ প্রতিশ্রুতির নাম; পূর্ণাঙ্গ হার ২০২৮-২৯ অর্থবর্ষ থেকে প্রস্তাবিত',
        en: '2026 manifesto/budget umbrella framing (Rs 3,000 / Rs 2,000 rates deferred to FY 2028-29)'
      },
      status: 'proposed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    },
    {
      name: { bn: 'যুবশ্রী / এমপ্লয়মেন্ট ব্যাঙ্ক', en: 'Yuvashree / Employment Bank' },
      relationship: {
        bn: 'শ্রম দপ্তরের পৃথক কর্মপ্রার্থী সহায়তা প্রকল্প।',
        en: 'A separate Labour Department programme for jobseekers.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_employment_bank']
    }
  ],
  administeredBy: {
    value: {
      bn: 'যুব পরিষেবা ও ক্রীড়া দপ্তর (Department of Youth Services & Sports), পশ্চিমবঙ্গ সরকার',
      en: 'Department of Youth Services & Sports, Government of West Bengal'
    },
    status: 'confirmed',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal', 'wb_youth_sports_portal']
  },
  summary: {
    value: {
      bn: '১ জানুয়ারি ২০২৭ থেকে কার্যকর পশ্চিমবঙ্গ সরকারের নিশ্চিত মাসিক আর্থিক সহায়তা প্রকল্প। স্নাতক ও সরকারি ITI বৃত্তিমূলক কোর্স করা/পাঠরত বেকার যুবক-যুবতীরা মাসে ₹২,০০০ এবং মাধ্যমিক পাশ নন-গ্র্যাজুয়েটরা মাসে ₹১,৫০০ পাবেন — সর্বোচ্চ ৫ বছর পর্যন্ত (বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 অনুযায়ী)।',
      en: 'Official West Bengal monthly financial assistance scheme effective 1 January 2027 (Notification No. 1277/DYS/1S-03/2026). Eligible unemployed youth aged 21–45 as on 01.01.2027 receive Rs 2,000/month (graduates and youths undergoing or completing a Government ITI course) or Rs 1,500/month (Madhyamik/non-graduate) for up to 5 years.'
    },
    status: 'confirmed',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
  },
  objective: {
    value: {
      bn: 'কর্মসংস্থানের সন্ধান ও প্রশিক্ষণের সময় পশ্চিমবঙ্গের ২১–৪৫ বছর বয়সী শিক্ষিত কর্মহীন যুবক-যুবতীদের একক নামের আধার-সিডেড ব্যাঙ্ক অ্যাকাউন্টে (DBT) সরাসরি মাসিক আর্থিক সহায়তা পৌঁছে দেওয়া।',
      en: 'To deliver assured monthly DBT assistance directly to an Aadhaar-seeded bank account held solely by eligible educated unemployed youth aged 21–45 across all districts of West Bengal.'
    },
    status: 'confirmed',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
  },
  operationalStatus: {
    value: {
      bn: 'সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 (২৫.১১.২০২৬) ও অফিসিয়াল পোর্টাল bharsha.wb.gov.in প্রকাশিত হয়েছে (কার্যকর ১ জানুয়ারি ২০২৭)। তবে পাবলিক অনলাইন আবেদন প্রক্রিয়া এখনো চালু হয়নি — পোর্টালে থাকা "Official login" শুধুমাত্র দপ্তরের অফিসারদের জন্য।',
      en: 'Official Notification No. 1277/DYS/1S-03/2026 (25.11.2026) and bharsha.wb.gov.in are now live (effective 1 January 2027). Public online registration has not opened yet — the "Official login" link on the portal is strictly for verification officers.'
    },
    status: 'confirmed',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
  },
  phase1DurationMonths: 15,
  maxDurationMonths: 60,
  maxDurationYears: 5,
  ageCutoffDate: '2027-01-01',
  notificationNumber: '1277/DYS/1S-03/2026',
  benefitTiers: {
    status: 'confirmed',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal'],
    phase1Window: {
      bn: 'সর্বোচ্চ ৫ বছর পর্যন্ত (১ জানুয়ারি ২০২৭ থেকে কার্যকর; মন্ত্রিসভা ব্রিফিংয়ে প্রাথমিক ১৫ মাসের উল্লেখ)',
      en: 'Effective 1 January 2027 for up to 5 years (Cabinet briefing noted an initial 15-month Phase 1)'
    },
    phase2Window: {
      bn: '২০২৮-২৯ অর্থবর্ষ থেকে উচ্চতর হার (₹৩,০০০ / ₹২,০০০) নির্বাচনী/মন্ত্রিসভা ব্রিফিংয়ে প্রস্তাবিত — বিজ্ঞপ্তি 1277-এ অন্তর্ভুক্ত নয়',
      en: 'Higher FY 2028–29 rates (Rs 3,000 / Rs 2,000) remain a proposed briefing/manifesto tier — not yet part of GO 1277'
    },
    paymentMethod: { bn: 'একক আধার-সিডেড ব্যাঙ্কে DBT', en: 'Sole Aadhaar-seeded bank DBT' },
    reviewCadenceDays: 15,
    disbursementSchedule: {
      bn: 'আবেদনকারীর নিজস্ব একক আধার-সিডেড ব্যাঙ্ক অ্যাকাউন্টে প্রতি মাসে বা নিয়মিত ব্যবধানে সরাসরি ব্যাঙ্ক ট্রান্সফার (DBT)।',
      en: 'Transferred directly by DBT monthly or at regular intervals into an Aadhaar-seeded bank account held solely in the beneficiary’s name.'
    },
    tiers: [
      {
        id: 'graduate_tech',
        label: {
          bn: 'বেকার স্নাতক ও সরকারি ITI বৃত্তিমূলক কোর্স পাঠরত / উত্তীর্ণ',
          en: 'Unemployed Graduates & Youth Undergoing / Completed Govt ITI Course'
        },
        phase1MonthlyInr: 2000,
        phase2ProposedMonthlyInr: 3000,
        statusPhase1: 'confirmed',
        statusPhase2: 'proposed'
      },
      {
        id: 'non_graduate',
        label: {
          bn: 'মাধ্যমিক বা সমতুল্য উত্তীর্ণ (নন-গ্র্যাজুয়েট / আন্ডার-গ্র্যাজুয়েট)',
          en: 'Madhyamik Passed or Equivalent (Non-Graduate / Under-Graduate)'
        },
        phase1MonthlyInr: 1500,
        phase2ProposedMonthlyInr: 2000,
        statusPhase1: 'confirmed',
        statusPhase2: 'proposed'
      }
    ]
  },
  eligibility: {
    minAge: {
      value: 21,
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal'],
      note: {
        bn: '১ জানুয়ারি ২০২৭ (০১.০১.২০২৭) তারিখে বয়স অন্তত ২১ বছর হতে হবে।',
        en: 'Must be at least 21 years old as on 1 January 2027 (01.01.2027).'
      }
    },
    maxAge: {
      value: 45,
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal'],
      note: {
        bn: '১ জানুয়ারি ২০২৭ তারিখে বয়স ২১ থেকে ৪৫ বছরের মধ্যে হতে হবে; ৪৫ পেরোলে বা যোগ্যতা হারালে শুনানির সুযোগ দিয়ে ভাতা বন্ধ হতে পারে।',
        en: 'Aged 21 to 45 years as on 1 January 2027; government may stop benefits after an opportunity of being heard if eligibility is no longer met.'
      }
    },
    residency: {
      value: {
        bn: 'আবেদনকারীকে পশ্চিমবঙ্গের স্থায়ী বাসিন্দা হতে হবে।',
        en: 'Applicant must be a permanent resident of the State of West Bengal.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    education: {
      value: {
        bn: 'নন-গ্র্যাজুয়েট/আন্ডার-গ্র্যাজুয়েট শ্রেণির জন্য মাধ্যমিক বা সমতুল্য পাশ (₹১,৫০০/মাস); স্নাতক ডিগ্রিধারী অথবা সরকারি ITI-তে বৃত্তিমূলক কোর্স পাঠরত বা উত্তীর্ণ হলে ₹২,০০০/মাস।',
        en: 'Madhyamik or equivalent for non-graduate/undergraduate tier (Rs 1,500/mo); completed graduation degree or undergoing/completed vocational certificate course at a Government ITI (Rs 2,000/mo).'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    employmentStatus: {
      value: {
        bn: 'স্বনিযুক্ত (self-employed) বা সরকারি কিংবা বেসরকারি ক্ষেত্রে কর্মরত হওয়া চলবে না।',
        en: 'Must not be self-employed or employed in the government or private sector.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    familyCapMembers: {
      value: 2,
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal'],
      note: {
        bn: 'একই পরিবার থেকে সর্বোচ্চ ২ জন আবেদনকারী ভরসা প্রকল্পের সুবিধা পেতে পারবেন।',
        en: 'Not more than 2 applicants shall belong to the same family.'
      }
    },
    excludedSchemes: {
      value: {
        bn: 'অন্নপূর্ণা যোজনা বা পশ্চিমবঙ্গ সরকারের অন্য কোনো সামাজিক সুরক্ষা প্রকল্পের আওতাভুক্ত হলে যোগ্য নন। তবে ‘মানবিক’ পেনশনসহ যেকোনো দিব্যাঙ্গজন (Divyangjan) ভাতা প্রাপকেরাও ভরসা প্রকল্পের সুবিধা পাবেন।',
        en: 'Excluded if covered under Annapurna Yojana or any other State social security scheme. However, beneficiaries receiving any Divyangjan pension (such as Manabik pension) are also eligible for BHARSHA.'
      },
      shortValue: {
        bn: 'অন্য সরকারি ভাতা নয় (দিব্যাঙ্গ/মানবিক ব্যতিক্রম)',
        en: 'No other social security (Divyangjan/Manabik allowed)'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    electoralRoll: {
      value: {
        bn: 'SIR 2026-এর পরে প্রকাশিত চূড়ান্ত ভোটার তালিকায় নাম থাকতে হবে, অথবা SIR অ্যাপেলেট ট্রাইব্যুনালে মামলা বিচারাধীন থাকতে হবে, অথবা CAA-র অধীনে আবেদন বিচারাধীন থাকতে হবে।',
        en: 'Name must appear in the final electoral roll published following SIR 2026, OR a case must be pending before the SIR Appellate Tribunal, OR an application must be pending under the CAA.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    familyIncomeLimit: {
      value: null,
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277'],
      note: {
        bn: '২৫ নভেম্বর ২০২৬-এর সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026-এ পারিবারিক বার্ষিক আয়ের কোনো ঊর্ধ্বসীমা নির্ধারণ করা হয়নি (অনলাইনে প্রচলিত ₹১ লক্ষ সীমার দাবি বিজ্ঞপ্তিতে নেই)।',
        en: 'Notification No. 1277/DYS/1S-03/2026 (25 Nov 2026) sets NO family income limit under eligibility criteria, resolving earlier unofficial Rs 1 lakh rumours.'
      }
    },
    aadhaarBankLink: {
      value: {
        bn: 'আবেদনকারীর একক নামে (solely held) আধার-সিডেড সক্রিয় ব্যাঙ্ক অ্যাকাউন্ট থাকতে হবে।',
        en: 'Must hold an Aadhaar-seeded bank account solely in the applicant’s own name for DBT.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    }
  },
  applicationChannels: {
    existingApplicants: {
      value: {
        bn: 'পূর্ববর্তী যুবসাথী প্রকল্পে নথিভুক্ত প্রায় ৫৪ লক্ষ আবেদনকারীর ডিজিটাইজড তথ্য ৩১ ডিসেম্বর ২০২৬ পর্যন্ত যাচাই চলছে এবং ফিল্ড ভেরিফিকেশনের ভিত্তিতে নির্ধারিত অফিসার যোগ্য তালিকা সুপারিশ করবেন।',
        en: 'Scrutiny of ~54 lakh existing digitized records continues through 31 Dec 2026 alongside field verification by designated officers who recommend the eligible beneficiary list.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal', 'indian_express_2026_11_23']
    },
    newApplicants: {
      value: {
        bn: '‘আপনার সরকার আপনার পাশে’ জন-অভিযোগ ব্যবস্থায় প্রাপ্ত আবেদনগুলো যুব পরিষেবা ও ক্রীড়া দপ্তর অনলাইনে পরীক্ষা করে মূল BHARSHA ডেটাবেসে যুক্ত করবে (বিজ্ঞপ্তির ধারা D)। সরাসরি পাবলিক আবেদন প্রক্রিয়া দপ্তর থেকে পরে জানানো হবে।',
        en: 'Under Section D of GO 1277, applications received via the “Apnar Sarkar Apnar Pase” public grievance system are examined online by the Department and integrated into the main BHARSHA database. Dedicated applicant submission instructions will be announced by the Department.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal', 'wb_cmo_portal']
    },
    onlineApplyOpen: false,
    onlineApplyStatus: {
      value: {
        bn: 'bharsha.wb.gov.in পোর্টালটি চালু হয়েছে, তবে সাধারণ আবেদনকারীদের জন্য সরাসরি অনলাইন আবেদন এখনো শুরু হয়নি; পোর্টালের "Official login" শুধুমাত্র সরকারি অফিসারদের জন্য।',
        en: 'bharsha.wb.gov.in is live with official rules and tools, but public online application registration has not opened yet; the "Official login" link is exclusively for verification staff.'
      },
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_portal']
    },
    officialPortalUrl: {
      value: 'https://bharsha.wb.gov.in/',
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_portal'],
      note: {
        bn: 'অফিসিয়াল পোর্টাল bharsha.wb.gov.in চালু হয়েছে (বিজ্ঞপ্তি PDF, যোগ্যতা যাচাই ও হেল্পডেস্কসহ); সাধারণ নাগরিকদের অনলাইন আবেদন প্রক্রিয়া দপ্তর পরে ঘোষণা করবে।',
        en: 'Official portal bharsha.wb.gov.in is live with Notification PDF, eligibility checker, and helpline; public application submission procedure awaits departmental announcement.'
      }
    },
    officialStatusPortalUrl: {
      value: null,
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_portal'],
      note: {
        bn: 'bharsha.wb.gov.in পোর্টালে থাকা BYS_Admin_Login.aspx এবং Verification App শুধুমাত্র দপ্তরীয় অফিসারদের জন্য; সাধারণ আবেদনকারীদের অনলাইন স্ট্যাটাস চেক লিঙ্ক এখনো প্রকাশিত হয়নি।',
        en: 'The BYS_Admin_Login.aspx portal and Verification App listed on bharsha.wb.gov.in are restricted to Department officials; a public applicant status tracker is awaited.'
      }
    },
    officialGoUrl: {
      value: 'https://bharsha.wb.gov.in/SKM_C45826112516080.pdf',
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277'],
      note: {
        bn: 'সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 (তারিখ ২৫.১১.২০২৬) — যুব পরিষেবা ও ক্রীড়া দপ্তর কর্তৃক প্রকাশিত ৪ পাতার PDF।',
        en: 'Official Notification No. 1277/DYS/1S-03/2026 (Dated 25.11.2026) — 4-page PDF published on bharsha.wb.gov.in.'
      }
    },
    helpline: {
      value: '6292248888 / bharsha.yss@gmail.com',
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal'],
      note: {
        bn: 'অভিযোগ বা সাহায্যের জন্য হেল্পডেস্ক ফোন 6292248888 এবং ইমেল bharsha.yss@gmail.com (বিজ্ঞপ্তির ধারা G)।',
        en: 'Official BHARSHA helpdesk phone 6292248888 and email bharsha.yss@gmail.com (Notification Section G).'
      }
    },
    officialEmail: 'bharsha.yss@gmail.com'
  },
  requiredDocuments: {
    official: [
      {
        bn: 'বয়স ও শিক্ষাগত যোগ্যতার প্রমাণপত্র (মাধ্যমিক বা সমতুল্য / স্নাতক / সরকারি ITI বৃত্তিমূলক কোর্স পাঠরত বা উত্তীর্ণ শংসাপত্র)',
        en: 'Proof of age (as on 01.01.2027) and educational qualification (Madhyamik or equivalent / Graduation / Govt ITI vocational course enrolment or completion)',
        status: 'confirmed',
        sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
      },
      {
        bn: 'আবেদনকারীর একক নামে (solely held) আধার-সিডেড সক্রিয় ব্যাঙ্ক অ্যাকাউন্ট',
        en: 'Aadhaar-seeded active bank account held solely in the applicant’s own name',
        status: 'confirmed',
        sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
      },
      {
        bn: 'SIR 2026 পরবর্তী চূড়ান্ত ভোটার তালিকায় নাম, অথবা SIR অ্যাপেলেট ট্রাইব্যুনালে মামলা / CAA আবেদন বিচারাধীন থাকার প্রমাণ',
        en: 'Entry in final electoral roll after SIR 2026, or proof of pending case before SIR Appellate Tribunal / pending CAA application',
        status: 'confirmed',
        sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
      }
    ],
    preparatory: [
      {
        bn: 'পশ্চিমবঙ্গের স্থায়ী বসবাসের প্রমাণপত্র (ভোটার কার্ড / রেশন কার্ড / ডোমিসাইল প্রমাণ)',
        en: 'West Bengal permanent residence proof (Voter ID / Ration Card / Domicile proof)'
      },
      {
        bn: 'মাধ্যমিক অ্যাডমিট, স্নাতক বা সরকারি ITI বৃত্তিমূলক কোর্সের মার্কশিট/ভর্তি রসিদ ও সার্টিফিকেট',
        en: 'Madhyamik Admit Card, Graduation mark sheet, or Govt ITI course certificate/enrolment proof'
      },
      {
        bn: 'সক্রিয় একক নামের ব্যাঙ্ক পাসবইয়ের প্রথম পাতা (IFSC কোডসহ ও NPCI DBT সক্রিয়)',
        en: 'Single-holder active bank passbook first page (with IFSC and NPCI Aadhaar/DBT seeding)'
      },
      {
        bn: 'মানবিক বা অন্য দিব্যাঙ্গজন ভাতা প্রাপক হলে তার সরকারি শংসাপত্র (ব্যতিক্রম সুবিধার জন্য প্রযোজ্য হলে)',
        en: 'Divyangjan pension / disability proof (only if claiming the allowed Manabik/Divyangjan exception)'
      },
      {
        bn: 'সাম্প্রতিক পাসপোর্ট সাইজ ছবি ও সক্রিয় মোবাইল নম্বর',
        en: 'Recent passport-size photographs and active mobile number'
      }
    ]
  },
  timeline: [
    {
      id: 'predecessor',
      dateLabel: { bn: 'ফেব্রুয়ারি ২০২৬', en: 'February 2026' },
      isoDate: '2026-02-23',
      title: { bn: 'পূর্ববর্তী ‘বাংলার যুবসাথী’ প্রকল্প সূচনা', en: 'Earlier Banglar Yuva Sathi scheme introduced' },
      detail: {
        bn: 'বিধানসভা নির্বাচনের আগে মাসে ₹১,৫০০ ভাতার যুবসাথী প্রকল্প চালু হয়; প্রায় ৫৪ লক্ষ যুবক-যুবতীর তালিকা নথিভুক্ত হয়।',
        en: 'Pre-poll Rs 1,500/month unemployment allowance scheme launched; ~54 lakh beneficiaries recorded.'
      },
      status: 'superseded',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['the_hindu_2026_02_23', 'etv_bharat_2026_11_23']
    },
    {
      id: 'cabinet',
      dateLabel: { bn: '২৩ নভেম্বর ২০২৬', en: '23 November 2026' },
      isoDate: '2026-11-23',
      title: { bn: 'নবান্ন মন্ত্রিসভায় ‘ভরসা’ প্রকল্পের অনুমোদন', en: 'State Cabinet clears BHARSHA scheme (Decision No. 387)' },
      detail: {
        bn: 'যুবসাথী পুনর্গঠন করে ‘ভরসা’ অনুমোদন; ₹২,০০০ (স্নাতক/ITI) ও ₹১,৫০০ (নন-গ্র্যাজুয়েট) ভাতা, পারিবারিক সীমা ২ জন এবং অন্নপূর্ণা যোজনার প্রাপকদের বাদ রাখার সিদ্ধান্ত (অর্থ দপ্তরের সম্মতি ১৮.১১.২০২৬)।',
        en: 'Cabinet approved BHARSHA restructuring (vide No. 387 dated 23.11.2026, Finance concurrence 18.11.2026), establishing Rs 2,000 / Rs 1,500 tiers, 2-per-family cap, and social security overlap exclusions.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'indian_express_2026_11_23', 'the_hindu_2026_11_23']
    },
    {
      id: 'notification',
      dateLabel: { bn: '২৫ নভেম্বর ২০২৬', en: '25 November 2026' },
      isoDate: '2026-11-25',
      title: { bn: 'সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 ও পোর্টাল প্রকাশ', en: 'Official Notification No. 1277/DYS/1S-03/2026 & bharsha.wb.gov.in live' },
      detail: {
        bn: 'যুব পরিষেবা ও ক্রীড়া দপ্তর ০১.০১.২০২৭ কাট-অফ তারিখ, সর্বোচ্চ ৫ বছরের মেয়াদ, মানবিক/দিব্যাঙ্গ ব্যতিক্রম, SIR 2026/CAA শর্ত এবং হেল্পডেস্ক (6292248888 / bharsha.yss@gmail.com) নির্ধারণ করে সরকারি বিজ্ঞপ্তি জারি করে।',
        en: 'Department of Youth Services & Sports issued official Notification 1277/DYS/1S-03/2026 setting 01.01.2027 effective/age cutoff date, 5-year max cap, Divyangjan/Manabik exception, SIR 2026/CAA criteria, and helpdesk 6292248888.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    {
      id: 'verification',
      dateLabel: { bn: '৩১ ডিসেম্বর ২০২৬ পর্যন্ত', en: 'Through 31 December 2026' },
      isoDate: '2026-12-31',
      title: { bn: 'পূর্ববর্তী ৫৪ লক্ষ আবেদনকারীর তালিকা ও ফিল্ড যাচাই', en: 'Verification of ~54 lakh existing records & field checks' },
      detail: {
        bn: 'অযোগ্য ও দ্বৈত সুবিধাভোগীদের আলাদা করে ডিজিটাইজড তালিকা ও ‘আপনার সরকার আপনার পাশে’ আবেদন একত্রিত করে যোগ্য তালিকা সুপারিশ করা হচ্ছে।',
        en: 'Segregating ineligible overlaps, verifying education records, and merging “Apnar Sarkar Apnar Pase” records for officer recommendation ahead of 01.01.2027.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    },
    {
      id: 'first-payment',
      dateLabel: { bn: '১ জানুয়ারি ২০২৭ থেকে (সর্বোচ্চ ৫ বছর)', en: 'From 1 January 2027 (up to 5 years)' },
      isoDate: '2027-01-01',
      title: { bn: 'বিজ্ঞপ্তি অনুযায়ী প্রকল্প কার্যকর ও মাসিক DBT ভাতা', en: 'Official BHARSHA launch date & monthly DBT payouts' },
      detail: {
        bn: 'সরকারি বিজ্ঞপ্তি 1277 অনুযায়ী ১ জানুয়ারি ২০২৭ থেকে প্রকল্প কার্যকর হবে এবং একক আধার-সিডেড ব্যাঙ্ক অ্যাকাউন্টে মাসে বা নিয়মিত ব্যবধানে ভাতা পাঠানো হবে (সর্বোচ্চ ৫ বছর পর্যন্ত)।',
        en: 'Per Notification 1277, BHARSHA takes effect from 1 January 2027 with monthly/regular DBT credits into sole Aadhaar-seeded accounts for up to 5 years.'
      },
      status: 'confirmed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    {
      id: 'proposed-increase',
      dateLabel: { bn: '২০২৮–২৯ অর্থবর্ষ (প্রস্তাবিত)', en: 'FY 2028–29 (Proposed)' },
      title: { bn: 'ভাতার হার বাড়িয়ে ₹৩,০০০ ও ₹২,০০০ করার প্রস্তাব', en: 'Proposed scale-up to Rs 3,000 and Rs 2,000' },
      detail: {
        bn: '২৩ নভেম্বরের মন্ত্রিসভা ব্রিফিংয়ে ১৫ মাসের প্রাথমিক পর্যায়ের পর ভাতা বাড়ানোর লক্ষ্য উল্লিখিত হয়েছিল; বিজ্ঞপ্তি 1277-এ এখনো এই বাড়তি হার যুক্ত হয়নি।',
        en: 'Mentioned during the 23 Nov briefing after an initial 15-month period; higher rates remain a proposed future policy and are not yet part of Notification 1277.'
      },
      status: 'proposed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    }
  ],
  updates: [
    {
      id: 'district-list-status-2026-12-07',
      date: '2026-12-07',
      title: {
        bn: 'জেলা-ভিত্তিক পাবলিক ভরসা তালিকা PDF এখনো সরকারি পোর্টালে ওঠেনি — ৩১ ডিসেম্বর পর্যন্ত অফিসিয়াল যাচাই',
        en: 'No public beneficiary list PDF on bharsha.wb.gov.in yet — district & BDO scrutiny runs till 31 Dec 2026'
      },
      summary: {
        bn: '৭ ডিসেম্বর ২০২৬ পর্যন্ত bharsha.wb.gov.in এবং পশ্চিমবঙ্গের ২৩টি জেলার সরকারি .gov.in/.nic.in পোর্টালে নাগরিকদের জন্য কোনো ভরসা তালিকা বা পেমেন্ট স্ট্যাটাস PDF প্রকাশ করা হয়নি। বিডিও/পুরসভা স্তরে পূর্ববর্তী যুবসাথী আবেদনকারীদের নথি যাচাই ৩১ ডিসেম্বর ২০২৬ পর্যন্ত চলছে।',
        en: 'Verified on 7 December 2026: neither bharsha.wb.gov.in nor the 23 official West Bengal district .gov.in/.nic.in portals host a public BHARSHA beneficiary list PDF yet. Field verification of earlier Yuva Sathi applicants at BDO/SDO/municipal desks continues through 31 December 2026.'
      },
      status: 'confirmed',
      sourceRefs: ['wb_bharsha_portal', 'wb_bharsha_notification_1277', 'wb_portal', 'wb_kmc_portal']
    },
    {
      id: 'portal-live-2026-12-03',
      date: '2026-12-03',
      title: {
        bn: 'অফিসিয়াল পোর্টাল bharsha.wb.gov.in এবং বিজ্ঞপ্তি নং 1277 PDF প্রকাশিত — পাবলিক অনলাইন আবেদন এখনো খোলেনি',
        en: 'Official portal bharsha.wb.gov.in & Notification 1277 PDF live — public apply channel still awaited'
      },
      summary: {
        bn: 'যুব পরিষেবা ও ক্রীড়া দপ্তরের অফিসিয়াল পোর্টাল bharsha.wb.gov.in চালু হয়েছে, যেখানে বিজ্ঞপ্তি 1277/DYS/1S-03/2026 PDF, বয়স-যোগ্যতা যাচাই ও হেল্পডেস্ক (6292248888 / bharsha.yss@gmail.com) রয়েছে। তবে সরাসরি অনলাইন আবেদন এখনো খোলেনি এবং "Official login" শুধুমাত্র অফিসারদের জন্য।',
        en: 'The official portal bharsha.wb.gov.in is live with Notification 1277 PDF, interactive eligibility check, and helpdesk (6292248888 / bharsha.yss@gmail.com). Public online application registration has not opened yet, and the top "Official login" is strictly for Department verification officers.'
      },
      status: 'confirmed',
      sourceRefs: ['wb_bharsha_portal', 'wb_bharsha_notification_1277']
    },
    {
      id: 'go-1277-2026-11-25',
      date: '2026-11-25',
      title: {
        bn: 'সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 জারি: ১ জানুয়ারি ২০২৭ থেকে কার্যকর, সর্বোচ্চ ৫ বছর ও মানবিক ব্যতিক্রম নিশ্চিত',
        en: 'Official GO No. 1277/DYS/1S-03/2026 issued: effective 01.01.2027, max 5 years, Manabik allowed & SIR 2026 rule'
      },
      summary: {
        bn: 'বিজ্ঞপ্তিতে স্পষ্ট করা হয়েছে: বয়স ২১–৪৫ গণনা হবে ০১.০১.২০২৭ অনুযায়ী, সরকারি ITI পাঠরতরাও ₹২,০০০ পাবেন, মানবিক সহ দিব্যাঙ্গ ভাতা প্রাপকেরা যোগ্য, SIR 2026 ভোটার তালিকা / ট্রাইব্যুনাল / CAA শর্ত প্রযোজ্য এবং কোনো পারিবারিক আয়সীমা বিজ্ঞপ্তিতে রাখা হয়নি।',
        en: 'Notification 1277 confirms age 21–45 as on 01.01.2027, Govt ITI trainees qualify for Rs 2,000, Divyangjan/Manabik pensioners remain eligible, SIR 2026 electoral roll / Tribunal / CAA eligibility applies, support runs up to 5 years, and no income limit is stipulated.'
      },
      status: 'confirmed',
      sourceRefs: ['wb_bharsha_notification_1277', 'wb_bharsha_portal']
    },
    {
      id: 'cabinet-2026-11-23',
      date: '2026-11-23',
      title: {
        bn: 'নবান্ন মন্ত্রিসভায় ‘ভরসা’ প্রকল্পের অনুমোদন (সিদ্ধান্ত নং 387): পুরানো ৫৪ লক্ষ তালিকা যাচাই শুরু',
        en: 'WB Cabinet approves BHARSHA Scheme (No. 387) & initiates ~54 lakh record verification'
      },
      summary: {
        bn: 'নবান্নে মন্ত্রিসভার বৈঠকে (সিদ্ধান্ত নং 387) বাংলার যুবসাথী পুনর্গঠন করে ‘ভরসা’ অনুমোদিত হয়; ৩১ ডিসেম্বরের মধ্যে অযোগ্য নাম বাদ দিয়ে নতুন আবেদন ‘আপনার সরকার আপনার পাশে’ মাধ্যমে নেওয়ার ঘোষণা করা হয়।',
        en: 'State Cabinet cleared restructuring Banglar Yuva Sathi into BHARSHA (decision 387), ordering scrutiny of ~54 lakh existing records by 31 Dec 2026 and Apnar Sarkar Apnar Pashe intake integration.'
      },
      status: 'confirmed',
      sourceRefs: ['wb_bharsha_notification_1277', 'indian_express_2026_11_23', 'the_hindu_2026_11_23', 'etv_bharat_2026_11_23']
    }
  ]
};

export interface FAQItem {
  q: string;
  a: string;
}

export const FAQS: { bn: FAQItem[]; en: FAQItem[] } = {
  bn: [
    {
      q: 'ভরসা (BHARSHA) প্রকল্পের ভাতা কবে থেকে এবং কত দিন পর্যন্ত পাওয়া যাবে?',
      a: 'সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 (তারিখ ২৫.১১.২০২৬) অনুযায়ী প্রকল্পটি ১ জানুয়ারি ২০২৭ থেকে কার্যকর হবে এবং সব শর্ত পূরণ সাপেক্ষে সর্বোচ্চ ৫ বছর পর্যন্ত মাসে ₹২,০০০ (স্নাতক ও সরকারি ITI) বা ₹১,৫০০ (মাধ্যমিক/নন-গ্র্যাজুয়েট) পাওয়া যাবে।'
    },
    {
      q: 'বাংলার যুবসাথী আবেদন কি এখনো খোলা আছে? (Is the Yuva Sathi application still open?)',
      a: 'পুরানো ‘বাংলার যুবসাথী’ এখন BHARSHA (ভরসা) প্রকল্পে পুনর্গঠিত হয়েছে। আগের ~৫৪ লক্ষ আবেদনের যাচাই চলছে এবং ‘আপনার সরকার আপনার পাশে’ জন-অভিযোগ ব্যবস্থায় প্রাপ্ত আবেদন অনলাইনে পরীক্ষা করে মূল BHARSHA ডেটাবেসে যুক্ত করা হচ্ছে।'
    },
    {
      q: 'ভরসা (BHARSHA) প্রকল্পে কারা যোগ্য?',
      a: '১ জানুয়ারি ২০২৭ (০১.০১.২০২৭) তারিখে বয়স ২১ থেকে ৪৫ বছরের মধ্যে পশ্চিমবঙ্গের স্থায়ী কর্মহীন বাসিন্দা, ন্যূনতম মাধ্যমিক পাশ, পরিবারে সর্বোচ্চ ২ জন, নিজের নামে একক আধার-সিডেড ব্যাঙ্ক অ্যাকাউন্ট এবং SIR 2026 পরবর্তী চূড়ান্ত ভোটার তালিকায় নাম (অথবা ট্রাইব্যুনাল/CAA আবেদন বিচারাধীন) থাকতে হবে। অন্নপূর্ণা বা অন্য রাজ্য সামাজিক সুরক্ষা ভাতা থাকলে যোগ্য নন — তবে মানবিকসহ দিব্যাঙ্গজন পেনশন প্রাপকেরা যোগ্য।'
    },
    {
      q: 'ভরসা প্রকল্পের সরকারি নোটিফিকেশন PDF ও হেল্পলাইন নম্বর কী?',
      a: 'অফিসিয়াল পোর্টাল bharsha.wb.gov.in-এ বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026 PDF প্রকাশিত হয়েছে। যেকোনো অভিযোগ বা সহায়তার জন্য হেল্পডেস্ক ফোন 6292248888 বা ইমেল bharsha.yss@gmail.com-এ যোগাযোগ করা যাবে।'
    },
    {
      q: 'bharsha.wb.gov.in ওয়েবসাইটে কি অনলাইনে আবেদন করা যাচ্ছে?',
      a: 'অফিসিয়াল পোর্টাল bharsha.wb.gov.in চালু হয়েছে এবং সেখানে বিজ্ঞপ্তি PDF, যোগ্যতা ও বয়স যাচাই এবং হেল্পডেস্ক রয়েছে — কিন্তু সাধারণ আবেদনকারীদের জন্য সরাসরি অনলাইন আবেদন প্রক্রিয়া এখনো দপ্তর থেকে শুরু হয়নি। উপরে থাকা "Official login" বাটন শুধুমাত্র দপ্তরীয় অফিসারদের জন্য।'
    },
    {
      q: 'ভরসা প্রকল্পের স্ট্যাটাস কোথায় দেখব?',
      a: 'সাধারণ আবেদনকারীদের অনলাইন স্ট্যাটাস চেক লিঙ্ক এখনো দপ্তর থেকে চালু হয়নি (পোর্টালে থাকা BYS_Admin_Login.aspx এবং Verification App শুধুমাত্র সরকারি অফিসারদের জন্য)। অফিসিয়াল আপডেটের জন্য bharsha.wb.gov.in দেখুন বা 6292248888 হেল্পডেস্কে যোগাযোগ করুন এবং ব্যাঙ্কে NPCI DBT সিডিং নিশ্চিত রাখুন।'
    },
    {
      q: 'আগের বাংলার যুবসাথী ও ‘আপনার সরকার আপনার পাশে’ আবেদনের কী হবে?',
      a: 'বিজ্ঞপ্তির ধারা C ও D অনুযায়ী, সংগৃহীত তথ্যের ফিল্ড ভেরিফিকেশনের পর নির্ধারিত অফিসার যোগ্য তালিকা সুপারিশ করবেন এবং ‘আপনার সরকার আপনার পাশে’ ব্যবস্থায় পাওয়া আবেদনগুলো দপ্তরের অনলাইন সিস্টেমে পরীক্ষা করে মূল BHARSHA ডেটাবেসে যুক্ত করা হবে।'
    },
    {
      q: 'পশ্চিমবঙ্গ সরকারি যুবসাথী / ভরসা প্রকল্পে কীভাবে আবেদন করব? (How to apply for BHARSHA / Yuva Sathi WB?)',
      a: 'পোর্টালে জানানো হয়েছে “The application process will be announced by the Department” — অর্থাৎ নতুন সরাসরি পাবলিক আবেদন পদ্ধতি যুব পরিষেবা ও ক্রীড়া দপ্তর ঘোষণা করবে। ইতিমধ্যে যাঁরা ‘আপনার সরকার আপনার পাশে’-তে আবেদন জমা দিয়েছেন, তাঁদের তথ্য যাচাই করে মূল ডেটাবেসে তোলা হচ্ছে।'
    },
    {
      q: 'ভরসা (BHARSHA) প্রকল্পের আসল অফিসিয়াল ওয়েবসাইট কী?',
      a: 'পশ্চিমবঙ্গ যুব পরিষেবা ও ক্রীড়া দপ্তরের অফিসিয়াল BHARSHA পোর্টাল হলো bharsha.wb.gov.in (সাথে নোডাল দপ্তরের সাইট sportsandyouth.wb.gov.in ও রাজ্য পোর্টাল wb.gov.in)। পূর্ববর্তী প্রকল্পের সাইট ছিল yubasathi.wb.gov.in এবং শ্রম দপ্তরের এমপ্লয়মেন্ট ব্যাঙ্ক (employmentbankwb.gov.in) সম্পূর্ণ আলাদা প্রকল্প।'
    },
    {
      q: 'পশ্চিমবঙ্গ যুবশক্তি যোজনা (WB Yuva Shakti Yojana) কী?',
      a: 'যুবশক্তি বা যুবশক্তি ভরসা কার্ড ছিল উচ্চতর ভাতার (₹৩,০০০ / ₹২,০০০) নির্বাচনী প্রস্তাব। বর্তমানে ২৫ নভেম্বর ২০২৬-এর সরকারি বিজ্ঞপ্তি নং 1277 অনুযায়ী কার্যকর হারে স্নাতক ও সরকারি ITI প্রার্থীদের ₹২,০০০ এবং মাধ্যমিক পাশ নন-গ্র্যাজুয়েটদের ₹১,৫০০ দেওয়া হবে।'
    },
    {
      q: 'পশ্চিমবঙ্গে বেকার যুবকদের জন্য বর্তমানে কোনো প্রকল্প আছে কি? (Is there any scheme for unemployed youth?)',
      a: 'হ্যাঁ। রাজ্য স্তরে দুটি ভিন্ন সরকারি সহায়তা রয়েছে: (১) যুব পরিষেবা ও ক্রীড়া দপ্তরের অধীনে ‘BHARSHA (ভরসা)’ (bharsha.wb.gov.in — ০১.০১.২০২৭ তারিখে ২১–৪৫ বছরের যোগ্য যুবকদের ₹২,০০০ / ₹১,৫০০ মাসিক ভাতা), এবং (২) শ্রম দপ্তরের অধীনে এমপ্লয়মেন্ট ব্যাঙ্কের ‘যুবশ্রী’ (employmentbankwb.gov.in)।'
    },
    {
      q: 'মানবিক পেনশন পেলে বা সরকারি ITI-তে পড়লে কি ভরসা প্রকল্পে ভাতা পাওয়া যায়?',
      a: 'হ্যাঁ। বিজ্ঞপ্তি নং 1277 অনুযায়ী, অন্নপূর্ণা বা অন্য রাজ্য সামাজিক সুরক্ষা প্রকল্পে থাকলে আবেদন করা না গেলেও মানবিকসহ যেকোনো দিব্যাঙ্গজন পেনশন প্রাপকেরাও ভরসার যোগ্য। আর সরকারি ITI-তে বৃত্তিমূলক কোর্স পাঠরত (undergoing) বা উত্তীর্ণ উভয়েই মাসে ₹২,০০০ পাবেন।'
    }
  ],
  en: [
    {
      q: 'When does BHARSHA start and how long can beneficiaries receive payments?',
      a: 'Per Official Notification No. 1277/DYS/1S-03/2026 (25.11.2026), BHARSHA takes effect from 1 January 2027 and provides Rs 2,000/month (graduates & Govt ITI trainees/pass-outs) or Rs 1,500/month (Madhyamik/non-graduate) for a maximum period of 5 years, subject to meeting all conditions.'
    },
    {
      q: 'Is the Yuva Sathi application still open?',
      a: 'Standalone Banglar Yuva Sathi has been restructured as BHARSHA (bharsha.wb.gov.in). Earlier ~54 lakh records undergo field verification, while grievance submissions via Apnar Sarkar Apnar Pase are examined online by the Department and merged into the BHARSHA database.'
    },
    {
      q: 'Who is eligible for the BHARSHA Scheme?',
      a: 'Permanent unemployed residents of West Bengal aged 21–45 as on 01.01.2027, passed Madhyamik or equivalent (or graduate / Govt ITI), max 2 per family, sole Aadhaar-seeded bank account, and listed in the SIR 2026 final electoral roll (or pending SIR Appellate Tribunal case / CAA application). Non-Annapurna state social security recipients are excluded, except Divyangjan pensioners (like Manabik), who remain eligible.'
    },
    {
      q: 'What are the official Notification PDF link and helpdesk contacts?',
      a: 'Notification No. 1277/DYS/1S-03/2026 is published on bharsha.wb.gov.in (SKM_C45826112516080.pdf). For grievances or help, call 6292248888 or email bharsha.yss@gmail.com.'
    },
    {
      q: 'Can applicants submit an online application on bharsha.wb.gov.in right now?',
      a: 'Not yet. While the official portal bharsha.wb.gov.in is live with Notification 1277 PDF and a quick eligibility checker, public registration is still awaited (“The application process will be announced by the Department”). The orange “Official login” button is strictly for government officials.'
    },
    {
      q: 'Where can I check my BHARSHA status?',
      a: 'No public applicant status portal has opened yet — both the BYS_Admin_Login.aspx sign-in and the Verification Android app shown on bharsha.wb.gov.in are for Department staff only. Watch bharsha.wb.gov.in or contact 6292248888 / bharsha.yss@gmail.com, and ensure NPCI Aadhaar seeding is active on your single-holder bank account.'
    },
    {
      q: 'What happens to Apnar Sarkar Apnar Pase and earlier records?',
      a: 'Under Sections C and D of Notification 1277, collected data undergoes field verification for officer recommendation, and applications filed via Apnar Sarkar Apnar Pase are verified online by the Department and integrated into the BHARSHA database.'
    },
    {
      q: 'How to apply for BHARSHA / Yuva Sathi WB government?',
      a: 'Wait for the Department of Youth Services & Sports to announce the dedicated public submission process on bharsha.wb.gov.in. Previously submitted Apnar Sarkar Apnar Pase grievance entries are already being examined for database inclusion. Never enter Aadhaar or OTPs on third-party blogs.'
    },
    {
      q: 'What is the official website of BHARSHA (formerly Banglar Yuva Sathi)?',
      a: 'The official BHARSHA portal is bharsha.wb.gov.in (run by the Department of Youth Services & Sports alongside sportsandyouth.wb.gov.in and wb.gov.in). The earlier scheme used yubasathi.wb.gov.in, while Employment Bank Yuvashree (employmentbankwb.gov.in) is a separate Labour Department scheme.'
    },
    {
      q: 'What is the WB Yuva Shakti Yojana?',
      a: 'Yuvashakti, or Yuva Shakti Bharosa Card, refers to the earlier manifesto and budget framing (Rs 3,000 / Rs 2,000). Under officially notified GO 1277/DYS/1S-03/2026, notified rates are Rs 2,000 (graduates/Govt ITI) and Rs 1,500 (Madhyamik/non-graduate) up to 5 years.'
    },
    {
      q: 'Is there any scheme for unemployed youth in West Bengal?',
      a: 'Yes: (1) BHARSHA Scheme under Youth Services & Sports (bharsha.wb.gov.in — Rs 2,000/Rs 1,500/month effective 01.01.2027 for ages 21–45), and (2) Employment Bank Yuvashree under the Labour Department (employmentbankwb.gov.in).'
    },
    {
      q: 'Are Manabik pensioners or current Govt ITI students eligible for BHARSHA?',
      a: 'Yes. Notification 1277 explicitly states that Divyangjan pensioners (such as Manabik pension beneficiaries) remain eligible despite the general bar on concurrent State social security schemes, and youth currently undergoing OR having completed a Govt ITI vocational certificate course qualify for the Rs 2,000/month tier.'
    }
  ]
};
