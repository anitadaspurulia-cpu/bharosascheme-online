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

export const REVIEW_DATE = '2026-11-25';

export const SOURCE_REGISTER: Record<string, SourceRef> = {
  wb_portal: {
    id: 'wb_portal',
    title: {
      bn: 'পশ্চিমবঙ্গ সরকার — মূল রাজ্য পোর্টাল',
      en: 'Government of West Bengal — Official State Portal'
    },
    publisher: 'Government of West Bengal',
    url: 'https://wb.gov.in/',
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'রাজ্য সরকারের মূল পোর্টাল; ২৫ নভেম্বর ২০২৬ পর্যন্ত ভরসা প্রকল্পের আলাদা গেজেট লিঙ্ক এখানে প্রকাশিত হয়নি।',
      en: 'Official state portal; no dedicated Bharosa Scheme GO link published here as of 25 Nov 2026.'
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
    verifiedOn: '2026-11-25',
    type: 'govt-portal',
    notes: {
      bn: 'মন্ত্রিসভার ঘোষণা অনুযায়ী যুব কল্যাণ দপ্তর এই প্রকল্পের নোডাল দপ্তর।',
      en: 'Official department portal; identified as nodal department in Cabinet announcements.'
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
  id: 'predecessor' | 'cabinet' | 'verification' | 'first-payment' | 'proposed-increase';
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
    familyIncomeLimit: VerifiedField<number | null>;
    aadhaarBankLink: VerifiedField<{ bn: string; en: string }>;
  };
  applicationChannels: {
    existingApplicants: VerifiedField<{ bn: string; en: string }>;
    newApplicants: VerifiedField<{ bn: string; en: string }>;
    officialPortalUrl: VerifiedField<string | null>;
    officialStatusPortalUrl: VerifiedField<string | null>;
    officialGoUrl: VerifiedField<string | null>;
    helpline: VerifiedField<string | null>;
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
    bn: 'ভরসা প্রকল্প (ভরসা কর্মসূচি)',
    en: 'Bharosa Scheme (Bhorosha Karmasuchi)'
  },
  officialTitleNote: {
    value: {
      bn: 'মন্ত্রিসভা আগের বাংলার যুবসাথী প্রকল্পকে পুনর্গঠন করে ভরসা কর্মসূচির নাম দিয়েছে। যুবশক্তি বা যুবশক্তি ভরসা কার্ড বলতে উচ্চতর ভাতার আগের প্রস্তাব বোঝায়।',
      en: 'The Cabinet restructured the earlier Banglar Yuva Sathi scheme as Bharosa (Bhorosha Karmasuchi). Yuvashakti, or Yuva Shakti Bharosa Card, refers to the earlier proposal for higher allowances.'
    },
    status: 'announced',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
  },
  relatedNames: [
    {
      name: { bn: 'ভরসা কর্মসূচি / ভরসা প্রকল্প', en: 'Bharosa Scheme / Bhorosha Karmasuchi' },
      relationship: {
        bn: '২৩ নভেম্বর ২০২৬ মন্ত্রিসভা-অনুমোদিত বর্তমান কাঠামো (জানুয়ারি ২০২৭ থেকে চালুর ঘোষণা)',
        en: 'Cabinet-announced framework scheduled to roll out from January 2027'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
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
      bn: 'যুব কল্যাণ দপ্তর (Department of Youth Services and Sports), পশ্চিমবঙ্গ সরকার',
      en: 'Youth Welfare Department (Department of Youth Services and Sports), Government of West Bengal'
    },
    status: 'announced',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['indian_express_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23', 'wb_youth_sports_portal']
  },
  summary: {
    value: {
      bn: 'পশ্চিমবঙ্গের ২১ থেকে ৪৫ বছর বয়সী বেকার যুবক-যুবতীদের জন্য রাজ্য মন্ত্রিসভা-অনুমোদিত মাসিক আর্থিক সহায়তা প্রকল্প। ২০২৭ সালের জানুয়ারি থেকে প্রথম ১৫ মাস স্নাতক ও সরকারি ভোকেশনাল/ITI ডিপ্লোমাধারীদের মাসে ₹২,০০০ এবং অন্য যোগ্য নন-গ্র্যাজুয়েটদের মাসে ₹১,৫০০ দেওয়ার ঘোষণা করা হয়েছে।',
      en: 'A Cabinet-approved monthly financial assistance programme for unemployed youth aged 21–45 in West Bengal. For the initial 15 months starting January 2027, eligible unemployed graduates and government vocational/ITI diploma holders are announced to receive Rs 2,000/month, and other eligible non-graduates Rs 1,500/month.'
    },
    status: 'announced',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['indian_express_2026_11_23', 'the_hindu_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23']
  },
  objective: {
    value: {
      bn: 'কর্মসংস্থানের সন্ধান ও প্রতিযোগিতামূলক পরীক্ষার প্রস্তুতির সময় শিক্ষিত কর্মহীন যুবক-যুবতীদের সরাসরি ব্যাঙ্ক অ্যাকাউন্টে (DBT) মাসিক আর্থিক সহায়তা পৌঁছে দেওয়া।',
      en: 'To provide direct monthly bank-transfer assistance to educated unemployed youth while they prepare for jobs, training, or examinations.'
    },
    status: 'announced',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['indian_express_2026_11_23', 'eisamay_2026_11_23']
  },
  operationalStatus: {
    value: {
      bn: 'মন্ত্রিসভায় অনুমোদিত (২৩ নভেম্বর ২০২৬)। ৩১ ডিসেম্বর ২০২৬ পর্যন্ত পুরানো তালিকা যাচাই চলবে; জানুয়ারি ২০২৭ থেকে ভাতা চালু হওয়ার ঘোষণা হয়েছে। বিস্তারিত দপ্তরীয় বিজ্ঞপ্তি (GO) এখনো প্রকাশ অপেক্ষমাণ।',
      en: 'Cabinet-approved on 23 Nov 2026. Existing records verification runs until 31 Dec 2026, with payouts announced to start from January 2027. Formal departmental Government Order (GO) and dedicated portal guidelines are awaited.'
    },
    status: 'announced',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23', 'wb_portal']
  },
  phase1DurationMonths: 15,
  benefitTiers: {
    status: 'announced',
    lastReviewed: REVIEW_DATE,
    sourceRefs: ['indian_express_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23'],
    phase1Window: {
      bn: 'প্রথম ১৫ মাস (জানুয়ারি ২০২৭ – মার্চ ২০২৮)',
      en: 'Initial 15 months (January 2027 – March 2028)'
    },
    phase2Window: {
      bn: '২০২৮-২৯ অর্থবর্ষ থেকে প্রস্তাবিত (এপ্রিল ২০২৮ পরবর্তী)',
      en: 'Proposed from FY 2028–29 onwards (subject to government notification)'
    },
    paymentMethod: { bn: 'আধার-লিঙ্কড ব্যাঙ্কে DBT', en: 'Aadhaar-linked bank DBT' },
    reviewCadenceDays: 15,
    disbursementSchedule: {
      bn: 'আধার-লিঙ্কড ও যাচাইকৃত ব্যাঙ্ক অ্যাকাউন্টে প্রতি মাসের দ্বিতীয় সপ্তাহে ভাতা পাঠানোর ঘোষণা (১৫ দিন অন্তর তালিকা হালনাগাদ)।',
      en: 'Announced for monthly DBT transfer during the second week of each month into Aadhaar-linked bank accounts, with Youth Welfare Department list revisions every 15 days.'
    },
    tiers: [
      {
        id: 'graduate_tech',
        label: {
          bn: 'বেকার স্নাতক ও সরকারি ভোকেশনাল / ITI ডিপ্লোমাধারী',
          en: 'Unemployed Graduates & Govt Vocational / ITI Diploma Holders'
        },
        phase1MonthlyInr: 2000,
        phase2ProposedMonthlyInr: 3000,
        statusPhase1: 'announced',
        statusPhase2: 'proposed'
      },
      {
        id: 'non_graduate',
        label: {
          bn: 'অন্যান্য যোগ্য বেকার যুবক-যুবতী (নন-গ্র্যাজুয়েট)',
          en: 'Other Eligible Unemployed Youth (Non-Graduates)'
        },
        phase1MonthlyInr: 1500,
        phase2ProposedMonthlyInr: 2000,
        statusPhase1: 'announced',
        statusPhase2: 'proposed'
      }
    ]
  },
  eligibility: {
    minAge: {
      value: 21,
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23']
    },
    maxAge: {
      value: 45,
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23'],
      note: {
        bn: '৪৫ বছর পূর্ণ হলে বা চাকরি পেলে তালিকা থেকে নাম বাদ যাবে।',
        en: 'Beneficiaries crossing age 45 or securing employment are removed from the active list.'
      }
    },
    residency: {
      value: {
        bn: 'আবেদনকারীকে পশ্চিমবঙ্গের স্থায়ী বাসিন্দা হতে হবে।',
        en: 'Applicant must be a permanent resident of West Bengal.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'the_hindu_2026_02_23']
    },
    education: {
      value: {
        bn: 'ন্যূনতম মাধ্যমিক (দশম শ্রেণি) উত্তীর্ণ হওয়া আবশ্যক বলে যাচাই প্রক্রিয়ায় স্পষ্ট হয়েছে (মাধ্যমিকের নিচে থাকা আবেদন আলাদা করা হচ্ছে); স্নাতক বা সরকারি ভোকেশনাল/ITI ডিপ্লোমা অনুযায়ী ভাতার হার নির্ধারিত হয়।',
        en: 'Minimum Class 10 (Madhyamik) pass indicated by official scrutiny filtering out below-Madhyamik applicants; Graduation or govt vocational/ITI diploma determines the higher Rs 2,000 tier.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['etv_bharat_2026_11_23', 'eisamay_2026_11_23']
    },
    employmentStatus: {
      value: {
        bn: 'বর্তমানে কর্মহীন (বেকার) হতে হবে। সরকারি বা স্থায়ী চাকরি পেলে ভাতা বন্ধ হবে।',
        en: 'Must currently be unemployed. Securing employment removes eligibility during 15-day reviews.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    },
    familyCapMembers: {
      value: 2,
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['eisamay_2026_11_23', 'etv_bharat_2026_11_23'],
      note: {
        bn: 'একটি পরিবার থেকে সর্বোচ্চ ২ জন সদস্য ভরসা প্রকল্পের সুবিধা পেতে পারবেন।',
        en: 'Maximum of 2 beneficiaries permitted from a single household.'
      }
    },
    excludedSchemes: {
      value: {
        bn: '‘অন্নপূর্ণা যোজনা’-য় (মাসে ₹৩,০০০) নাম নথিভুক্ত থাকলে একই সঙ্গে ভরসা প্রকল্পের ভাতা পাওয়া যাবে না।',
        en: 'Beneficiaries receiving Rs 3,000/month under Annapurna Yojana cannot receive Bharosa Scheme assistance concurrently.'
      },
      shortValue: {
        bn: 'অন্নপূর্ণা ভাতা একসঙ্গে নয়',
        en: 'No concurrent Annapurna benefit'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['eisamay_2026_11_23', 'etv_bharat_2026_11_23']
    },
    familyIncomeLimit: {
      value: null,
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: [],
      note: {
        bn: 'কয়েকটি সংবাদ সংক্ষিপ্তসারে পারিবারিক বার্ষিক আয় ₹১ লক্ষের কম হওয়ার উল্লেখ থাকলেও ২৩ নভেম্বরের মুখ্যমন্ত্রীর বিবৃতি বা প্রকাশিত সরকারি বিজ্ঞপ্তিতে তা নিশ্চিত হয়নি। চূড়ান্ত GO-র অপেক্ষায়।',
        en: 'Some third-party blogs cite an annual family income limit under Rs 1 lakh, but primary press quotes from the 23 Nov briefing and official portals have not yet published a ratified GO figure.'
      }
    },
    aadhaarBankLink: {
      value: {
        bn: 'ব্যাঙ্ক অ্যাকাউন্টের সঙ্গে আধার লিঙ্ক বাধ্যতামূলক এবং অ্যাকাউন্ট যাচাই করা হবে।',
        en: 'Aadhaar-linked active bank account is mandatory and subject to verification.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['eisamay_2026_11_23']
    }
  },
  applicationChannels: {
    existingApplicants: {
      value: {
        bn: 'পূর্ববর্তী যুবসাথী প্রকল্পে নথিভুক্ত প্রায় ৫৪ লক্ষ আবেদনকারীর ডিজিটাইজড তথ্য ৩১ ডিসেম্বর ২০২৬ পর্যন্ত যাচাই চলছে। যাঁরা শিক্ষাগত যোগ্যতার তথ্য দেননি, তাঁদের তা জমা দেওয়ার সুযোগ দেওয়া হচ্ছে।',
        en: 'Verification of ~54 lakh existing digitized records from the earlier scheme runs until 31 Dec 2026. Applicants who omitted education details are being given a window to submit them.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    },
    newApplicants: {
      value: {
        bn: 'যাঁরা আগে আবেদন করেননি বা তালিকা থেকে বাদ পড়েছেন, তাঁরা বয়স ও শিক্ষাগত যোগ্যতার নথিসহ ‘আপনার সরকার আপনার পাশে’ বা CMO/CMRO গ্রিভেন্স সেলে আবেদন জানাতে পারবেন; যুব কল্যাণ দপ্তর তা যাচাই করবে।',
        en: 'New or excluded applicants can submit age and qualification records via the Apnar Sarkar Apnar Pashe outreach programme or CMO grievance cell, which forwards cases to the Youth Welfare Department.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23', 'wb_cmo_portal']
    },
    officialPortalUrl: {
      value: null,
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_portal', 'wb_youth_sports_portal'],
      note: {
        bn: 'ভরসা প্রকল্পের জন্য স্বতন্ত্র কোনো সরকারি অনলাইন আবেদন পোর্টাল এখনো আনুষ্ঠানিকভাবে বিজ্ঞপ্তি আকারে প্রকাশিত হয়নি।',
        en: 'No standalone Bharosa Scheme online application URL has been officially gazetted yet; consult wb.gov.in, sportsandyouth.wb.gov.in, or cmo.wb.gov.in.'
      }
    },
    officialStatusPortalUrl: {
      value: null,
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_portal', 'wb_youth_sports_portal']
    },
    officialGoUrl: {
      value: null,
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['wb_portal', 'wb_youth_sports_portal'],
      note: {
        bn: '২৩ নভেম্বরের মন্ত্রিসভার অনুমোদনের পর আনুষ্ঠানিক গেজেট/সরকারি নির্দেশিকা (GO) PDF প্রকাশ অপেক্ষমাণ।',
        en: 'Formal Government Order (GO) / Gazette PDF following the 23 Nov 2026 Cabinet clearance is awaited.'
      }
    },
    helpline: {
      value: null,
      status: 'pending',
      lastReviewed: REVIEW_DATE,
      sourceRefs: [],
      note: {
        bn: 'ভরসা প্রকল্পের জন্য আলাদা সরকারি হেল্পলাইন নম্বর সরকারি নির্দেশিকায় নিশ্চিত হলে এখানে যুক্ত হবে।',
        en: 'Dedicated Bharosa helpline will be published once confirmed in an official departmental notice.'
      }
    }
  },
  requiredDocuments: {
    official: [
      {
        bn: 'বয়স ও শিক্ষাগত যোগ্যতার প্রমাণপত্র (মাধ্যমিক / স্নাতক / সরকারি ভোকেশনাল বা ITI সার্টিফিকেট)',
        en: 'Proof of age and educational qualification (Madhyamik / Graduation / Govt Vocational or ITI certificate)',
        status: 'announced',
        sourceRefs: ['etv_bharat_2026_11_23', 'eisamay_2026_11_23']
      },
      {
        bn: 'আধার কার্ড এবং আধার-লিঙ্কড সক্রিয় ব্যাঙ্ক অ্যাকাউন্ট',
        en: 'Aadhaar card and Aadhaar-linked active bank account',
        status: 'announced',
        sourceRefs: ['eisamay_2026_11_23']
      }
    ],
    preparatory: [
      {
        bn: 'পশ্চিমবঙ্গের স্থায়ী বসবাসের প্রমাণপত্র (ভোটার কার্ড / রেশন কার্ড / ডোমিসাইল প্রমাণ)',
        en: 'West Bengal permanent residence proof (Voter ID / Ration Card / Domicile proof)'
      },
      {
        bn: 'মাধ্যমিক ও উচ্চমাধ্যমিক/স্নাতক বা ITI/ভোকেশনাল মার্কশিট ও পাশের সার্টিফিকেট',
        en: 'Madhyamik, Graduation, or Govt Vocational/ITI mark sheets and pass certificates'
      },
      {
        bn: 'সক্রিয় ব্যাঙ্ক পাসবইয়ের প্রথম পাতা (IFSC কোডসহ ও DBT সক্রিয়)',
        en: 'Active bank passbook first page (with IFSC and Aadhaar/DBT seeding)'
      },
      {
        bn: 'পারিবারিক আয়ের শংসাপত্র (যদি চূড়ান্ত সরকারি নির্দেশিকায় চাওয়া হয়)',
        en: 'Family income certificate (if required by final departmental circular)',
        note: {
          bn: 'চূড়ান্ত সরকারি বিজ্ঞপ্তি অনুযায়ী প্রয়োজনীয়তা নিশ্চিত হবে।',
          en: 'Requirement subject to formal departmental GO.'
        }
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
      title: { bn: 'নবান্ন মন্ত্রিসভায় ‘ভরসা’ কর্মসূচির অনুমোদন', en: 'State Cabinet clears Bharosa Scheme restructuring' },
      detail: {
        bn: 'যুবসাথীর নাম বদলে ‘ভরসা’ কর্মসূচি ঘোষণা; প্রথম ১৫ মাস ₹২,০০০ (স্নাতক/ITI/ভোকেশনাল) ও ₹১,৫০০ (নন-গ্র্যাজুয়েট) ভাতা, পারিবারিক সীমা ২ জন এবং অন্নপূর্ণা যোজনার প্রাপকদের বাদ রাখার সিদ্ধান্ত।',
        en: 'Cabinet renames Yuva Sathi to Bharosa, sets 15-month Phase-1 rates (Rs 2,000 / Rs 1,500), 2-per-family cap, and Annapurna Yojana overlap exclusion.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'the_hindu_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23']
    },
    {
      id: 'verification',
      dateLabel: { bn: '৩১ ডিসেম্বর ২০২৬ পর্যন্ত', en: 'Through 31 December 2026' },
      isoDate: '2026-12-31',
      title: { bn: 'পূর্ববর্তী ৫৪ লক্ষ আবেদনকারীর তালিকা যাচাই', en: 'Verification deadline for ~54 lakh existing records' },
      detail: {
        bn: 'অন্নপূর্ণা যোজনার প্রাপক ও মাধ্যমিকের নিচে থাকা আবেদন আলাদা করা এবং অসম্পূর্ণ শিক্ষাগত যোগ্যতার তথ্য সংগ্রহ।',
        en: 'Segregating Annapurna beneficiaries and below-Madhyamik entries while updating missing education details.'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    },
    {
      id: 'first-payment',
      dateLabel: { bn: 'জানুয়ারি ২০২৭ থেকে (১৫ মাস)', en: 'Starting January 2027 (15 months)' },
      isoDate: '2027-01-01',
      title: { bn: 'ভরসা প্রকল্পের প্রথম পর্যায়ের ভাতা চালু', en: 'Phase-1 monthly DBT rollout scheduled' },
      detail: {
        bn: 'মাসের দ্বিতীয় সপ্তাহে আধার-লিঙ্কড ব্যাঙ্ক অ্যাকাউন্টে ভাতা পাঠানোর ঘোষণা (কিছু সংবাদ প্রতিবেদনে আনুষ্ঠানিক প্রথম কিস্তি ফেব্রুয়ারি ২০২৭ উল্লিখিত; চূড়ান্ত সরকারি নির্দেশিকা অপেক্ষমাণ)।',
        en: 'Monthly DBT scheduled for second week of each month (some press notes cite January start while others refer to February disbursement cycle; formal GO awaited).'
      },
      status: 'announced',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23']
    },
    {
      id: 'proposed-increase',
      dateLabel: { bn: '২০২৮–২৯ অর্থবর্ষ (প্রস্তাবিত)', en: 'FY 2028–29 (Proposed)' },
      title: { bn: 'ভাতার হার বাড়িয়ে ₹৩,০০০ ও ₹২,০০০ করার লক্ষ্যমাত্রা', en: 'Proposed scale-up to Rs 3,000 and Rs 2,000' },
      detail: {
        bn: '১৫ মাসের প্রাথমিক পর্যায়ের পর সংকল্প পত্র অনুযায়ী ভাতা বাড়ানোর প্রতিশ্রুতি।',
        en: 'Committed enhancement following the initial 15-month phase, subject to future budget notification.'
      },
      status: 'proposed',
      lastReviewed: REVIEW_DATE,
      sourceRefs: ['indian_express_2026_11_23', 'etv_bharat_2026_11_23']
    }
  ],
  updates: [
    {
      id: 'cabinet-2026-11-23',
      date: '2026-11-23',
      title: {
        bn: 'নবান্ন মন্ত্রিসভায় ‘ভরসা’ প্রকল্পের অনুমোদন: জানুয়ারি ২০২৭ থেকে ₹২,০০০ ও ₹১,৫০০ ভাতা',
        en: 'WB Cabinet approves Bharosa Scheme: Rs 2,000 & Rs 1,500 monthly tiers from Jan 2027'
      },
      summary: {
        bn: 'মুখ্যমন্ত্রী শুভেন্দু অধিকারী ঘোষণা করেছেন যে পূর্ববর্তী ‘যুবসাথী’ নাম বদলে ‘ভরসা’ করা হয়েছে। প্রথম ১৫ মাস স্নাতক ও সরকারি ভোকেশনাল/ITI ডিপ্লোমাধারীরা ₹২,০০০ এবং নন-গ্র্যাজুয়েটরা ₹১,৫০০ পাবেন; ২০২৮-২৯ অর্থবর্ষে ₹৩,০০০ ও ₹২,০০০ হবে।',
        en: 'CM Suvendu Adhikari announced renaming Yuva Sathi to Bharosa, setting 15-month Phase-1 rates at Rs 2,000 (graduates & govt vocational/ITI) and Rs 1,500 (non-graduates), rising to Rs 3,000 / Rs 2,000 in FY 2028–29.'
      },
      status: 'announced',
      sourceRefs: ['indian_express_2026_11_23', 'the_hindu_2026_11_23', 'eisamay_2026_11_23', 'etv_bharat_2026_11_23']
    },
    {
      id: 'scrutiny-2026-11-23',
      date: '2026-11-23',
      title: {
        bn: '৩১ ডিসেম্বরের মধ্যে ৫৪ লক্ষ আবেদন যাচাই, পরিবারে সর্বোচ্চ ২ জন ও অন্নপূর্ণা বাদ নিয়ম',
        en: 'Dec 31 deadline for 54 lakh record verification; max 2 per family & Annapurna exclusion'
      },
      summary: {
        bn: '২,৫২,৯৩০ জন অন্নপূর্ণা যোজনার প্রাপক ও মাধ্যমিকের নিচে যোগ্যতা থাকা ১,১৬,৬২৫ জনকে আলাদা করা হচ্ছে। বাদ পড়া বা নতুন যোগ্য আবেদনকারীরা ‘আপনার সরকার আপনার পাশে’ / CMO গ্রিভেন্স সেলে নথি জমা দিতে পারবেন।',
        en: '2,52,930 Annapurna Yojana recipients and 1,16,625 below-Madhyamik applicants are being filtered out. New/excluded candidates may apply via Apnar Sarkar Apnar Pashe or CMO grievance cell.'
      },
      status: 'announced',
      sourceRefs: ['etv_bharat_2026_11_23', 'eisamay_2026_11_23']
    },
    {
      id: 'go-pending-2026-11-25',
      date: '2026-11-25',
      title: {
        bn: 'সরকারি নির্দেশিকা (GO) ও নির্দিষ্ট পোর্টাল পর্যালোচনা — এখনো প্রকাশিত হয়নি',
        en: 'Official GO and dedicated Bharosa portal review — awaiting departmental publication'
      },
      summary: {
        bn: 'wb.gov.in ও sportsandyouth.wb.gov.in পর্যালোচনা করে দেখা গেছে এখনো ভরসা প্রকল্পের আনুষ্ঠানিক PDF বিজ্ঞপ্তি বা আলাদা আবেদন URL প্রকাশিত হয়নি।',
        en: 'As of 25 Nov 2026, wb.gov.in and sportsandyouth.wb.gov.in have not yet posted a downloadable Bharosa GO PDF or dedicated application portal.'
      },
      status: 'pending',
      sourceRefs: ['wb_portal', 'wb_youth_sports_portal']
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
      q: 'ভরসা প্রকল্পের ভাতা কবে থেকে চালু হওয়ার ঘোষণা হয়েছে?',
      a: 'ভরসার প্রথম পর্যায়ের ভাতা জানুয়ারি ২০২৭ থেকে শুরু করার ঘোষণা হয়েছে। উচ্চতর হার আলাদা প্রস্তাব। ভাতার সর্বশেষ তথ্যের জন্য সরকারি নির্দেশিকা দেখুন।'
    },
    {
      q: 'বাংলার যুবসাথী আবেদন কি এখনো খোলা আছে? (Is the Yuva Sathi application still open?)',
      a: 'আলাদাভাবে পুরানো ‘বাংলার যুবসাথী’ আবেদন চালু নেই—২৩ নভেম্বর ২০২৬-এ এটিকে ভরসা প্রকল্পে পুনর্গঠন করা হয়েছে। তবে আগের ~৫৪ লক্ষ আবেদনের যাচাই ও শিক্ষাগত নথি আপডেট ৩১ ডিসেম্বর ২০২৬ পর্যন্ত চলছে; নতুন ও বাদ পড়া প্রার্থীরা ‘আপনার সরকার আপনার পাশে’ বা CMO গ্রিভেন্স সেলে আবেদন জানাতে পারবেন।'
    },
    {
      q: 'ভরসা প্রকল্পে কারা যোগ্য?',
      a: 'পশ্চিমবঙ্গের ২১ থেকে ৪৫ বছর বয়সী স্থায়ী কর্মহীন বাসিন্দা, যাঁদের অন্তত মাধ্যমিক পাশের নথি রয়েছে, তাঁরা যোগ্য। একটি পরিবার থেকে সর্বোচ্চ ২ জন সুবিধা পাবেন, আধার-লিঙ্কড ব্যাঙ্ক অ্যাকাউন্ট থাকতে হবে এবং অন্নপূর্ণা যোজনার (₹৩,০০০/মাস) প্রাপকেরা একই সঙ্গে ভরসা পাবেন না।'
    },
    {
      q: 'ভরসা প্রকল্পে আবেদন করতে কী প্রস্তুতি নেব?',
      a: 'আগে যুবসাথী ফর্ম জমা দিয়ে থাকলে নতুন ফর্ম তুলতে হবে না—৩১ ডিসেম্বরের মধ্যে বাকি শিক্ষাগত শংসাপত্রের তথ্য আপডেট রাখুন। নতুন আবেদনকারীরা মাধ্যমিক অ্যাডমিট, সর্বোচ্চ ডিগ্রি/ITI শংসাপত্র, বাসস্থানের প্রমাণ ও আধার-NPCI লিঙ্কড ব্যাঙ্ক পাসবই নিয়ে সরকারি ‘আপনার সরকার আপনার পাশে’ শিবির বা CMO গ্রিভেন্স সেলে জমা দিন (চূড়ান্ত ফর্ম ফর্ম্যাট সরকারি GO-তে আসবে)।'
    },
    {
      q: 'ভরসা প্রকল্পে কি অনলাইনে আবেদন করা যাবে?',
      a: '২৫ নভেম্বর ২০২৬ পর্যন্ত ভরসার জন্য আলাদা কোনো সরকারি অনলাইন আবেদন পোর্টাল URL প্রকাশিত হয়নি। মন্ত্রিসভার ঘোষণায় ‘আপনার সরকার আপনার পাশে’ ও মুখ্যমন্ত্রীর দপ্তর (cmo.wb.gov.in)-এর পথ উল্লেখ করা হয়েছে। কোনো বেসরকারি সাইটে আধার বা OTP দেবেন না।'
    },
    {
      q: 'ভরসা প্রকল্পের স্ট্যাটাস কোথায় দেখব?',
      a: 'ভরসা প্রকল্পের আলাদা অনলাইন স্ট্যাটাস পোর্টাল এখনো বিজ্ঞাপিত হয়নি; ৩১ ডিসেম্বর পর্যন্ত পুরানো ৫৪ লক্ষ তালিকা যাচাই চলছে। অনুমোদিত সরকারি আপডেটের জন্য wb.gov.in, sportsandyouth.wb.gov.in ও yubasathi.wb.gov.in দেখুন বা BDO/SDO দপ্তরে খোঁজ নিন এবং ব্যাঙ্কে NPCI DBT লিঙ্ক সক্রিয় আছে কিনা যাচাই করুন।'
    },
    {
      q: 'আগের বাংলার যুবসাথী আবেদনের কী হবে?',
      a: scheme.applicationChannels.existingApplicants.value.bn
    },
    {
      q: 'পশ্চিমবঙ্গ সরকারি যুবসাথী / ভরসা প্রকল্পে কীভাবে আবেদন করব? (How to apply for Yuva Sathi WB government?)',
      a: 'আগে যুবসাথী পোর্টাল (yubasathi.wb.gov.in) ও শিবিরে নাম নথিভুক্ত হয়েছিল। বর্তমান ভরসা কাঠামোয় পুরানো নাম যাচাই চলছে এবং নতুন বা বাদ পড়া যোগ্য যুবকেরা ‘আপনার সরকার আপনার পাশে’ শিবির বা CMO গ্রিভেন্স চ্যানেলে বয়স ও শিক্ষাগত নথিসহ আবেদন করতে পারবেন—যা যুব কল্যাণ দপ্তর যাচাই করবে।'
    },
    {
      q: 'বাংলার যুবসাথী ও ভরসা প্রকল্পের অফিসিয়াল ওয়েবসাইট কী? (What is the official website of Banglar Yuva Sathi?)',
      a: 'পূর্ববর্তী বাংলার যুবসাথীর পোর্টাল ছিল yubasathi.wb.gov.in। বর্তমান ভরসা প্রকল্প পরিচালনা করছে যুব কল্যাণ ও ক্রীড়া দপ্তর—তাই মূল সরকারি তথ্যের জন্য sportsandyouth.wb.gov.in, wb.gov.in এবং cmo.wb.gov.in অনুসরণ করুন (যুবশ্রী/এমপ্লয়মেন্ট ব্যাঙ্ক employmentbankwb.gov.in একটি আলাদা শ্রম দপ্তরের পোর্টাল)।'
    },
    {
      q: 'পশ্চিমবঙ্গ যুবশক্তি যোজনা (WB Yuva Shakti Yojana) কী?',
      a: 'যুবশক্তি বা যুবশক্তি ভরসা কার্ড ছিল উচ্চতর ভাতার নির্বাচনী ও বাজেট প্রস্তাব। বর্তমান ভরসা কর্মসূচির প্রথম পর্যায়ের ঘোষিত হার আলাদা। উচ্চতর হার ২০২৮–২৯ অর্থবর্ষ থেকে প্রস্তাবিত।'
    },
    {
      q: 'পশ্চিমবঙ্গে বেকার যুবকদের জন্য বর্তমানে কোনো প্রকল্প আছে কি? (Is there any scheme for unemployed youth?)',
      a: 'হ্যাঁ। রাজ্য স্তরে দুটি ভিন্ন সরকারি সহায়তা রয়েছে: (১) যুব কল্যাণ দপ্তরের অধীনে ‘ভরসা প্রকল্প’ (২১–৪৫ বছরের যোগ্য বেকার যুবকদের জন্য জানুয়ারি ২০২৭ থেকে মাসিক ₹২,০০০ / ₹১,৫০০), এবং (২) শ্রম দপ্তরের অধীনে এমপ্লয়মেন্ট ব্যাঙ্কের ‘যুবশ্রী’ (employmentbankwb.gov.in)।'
    },
    {
      q: 'পশ্চিমবঙ্গে বর্তমান রাজ্য সরকারের প্রধান কল্যাণমূলক প্রকল্পগুলো কী কী? (What are the BJP schemes for West Bengal?)',
      a: '২৩ নভেম্বর ২০২৬-এর সরকারি মন্ত্রিসভা ও প্রাথমিক সংবাদ সূত্রে নিশ্চিত পশ্চিমবঙ্গের প্রধান জনকল্যাণমূলক উদ্যোগগুলোর মধ্যে রয়েছে: (১) ‘ভরসা প্রকল্প’-এর বেকার ভাতা ও সরকারি চাকরির পরীক্ষার ফি মকুব, এবং (২) যোগ্য মহিলাদের জন্য মাসিক ₹৩,০০০ টাকার ‘অন্নপূর্ণা যোজনা’। সব দপ্তরীয় নতুন বিজ্ঞপ্তির জন্য wb.gov.in দেখুন।'
    }
  ],
  en: [
    {
      q: 'When are Bharosa Scheme payments scheduled to begin?',
      a: 'Bharosa’s first phase was announced to start in January 2027. The proposal for higher rates applies to a later phase. Check the official guidance for the latest payment information.'
    },
    {
      q: 'Is the Yuva Sathi application still open?',
      a: 'Standalone Banglar Yuva Sathi registration is superseded by the Bharosa restructuring, but ~54 lakh existing digitized Yuva Sathi records are under verification until 31 December 2026 (allowing pending education updates). New or omitted eligible youth can submit records via Apnar Sarkar Apnar Pashe or the CMO grievance cell.'
    },
    {
      q: 'Who is eligible for the Bharosa Scheme?',
      a: 'Unemployed permanent residents of West Bengal aged 21 to 45 with at least Class 10 (Madhyamik) education indicated by official screening, max 2 recipients per family, and an Aadhaar-linked active bank account. Women receiving Rs 3,000/month under Annapurna Yojana cannot concurrently claim Bharosa.'
    },
    {
      q: 'What should I prepare for a Bharosa application?',
      a: 'Existing Banglar Yuva Sathi registrants do not submit a new form — keep receipts safe and update missing Madhyamik, Graduation, or ITI certificates before 31 Dec 2026. New candidates should prepare age proof, education certificates, domicile proof, and Aadhaar-seeded bank details to submit at Apnar Sarkar Apnar Pashe camps or the CMO grievance route once local form serials are notified in the GO.'
    },
    {
      q: 'Can I apply for Bharosa online?',
      a: 'As of 25 November 2026, no dedicated standalone Bharosa application portal has been notified on .gov.in. Cabinet briefings pointed new candidates to Apnar Sarkar Apnar Pashe and the CMO portal (cmo.wb.gov.in). Avoid entering Aadhaar or OTPs on third-party blog "Apply Online" buttons.'
    },
    {
      q: 'Where can I check my Bharosa status?',
      a: 'No standalone online Bharosa status-check portal URL has been gazetted yet while the ~54 lakh legacy verification runs through 31 December 2026. Monitor official domains (wb.gov.in, sportsandyouth.wb.gov.in, yubasathi.wb.gov.in), ask your local BDO/SDO Youth Welfare desk, and verify NPCI Aadhaar DBT seeding at your bank branch.'
    },
    {
      q: 'What happens to an earlier Banglar Yuva Sathi application?',
      a: scheme.applicationChannels.existingApplicants.value.en
    },
    {
      q: 'How to apply for Yuva Sathi WB government?',
      a: 'Pre-election registrations were recorded on yubasathi.wb.gov.in and outreach drives. Today those records transition into Bharosa verification through 31 December 2026, while new or excluded West Bengal youth apply via Apnar Sarkar Apnar Pashe camps or the CMO grievance cell for Youth Welfare Department review.'
    },
    {
      q: 'What is the official website of Banglar Yuva Sathi?',
      a: 'The legacy portal for Banglar Yuva Sathi is yubasathi.wb.gov.in. For the restructured Bharosa Scheme, monitor sportsandyouth.wb.gov.in (Department of Youth Services & Sports), wb.gov.in, and cmo.wb.gov.in. Note that employmentbankwb.gov.in is a separate Labour Department Yuvashree portal.'
    },
    {
      q: 'What is the WB Yuva Shakti Yojana?',
      a: 'Yuvashakti, or Yuva Shakti Bharosa Card, refers to the earlier manifesto and budget proposal for higher youth allowances. The Cabinet-announced Bharosa Scheme has different first-phase rates. Higher rates are proposed from FY 2028–29.'
    },
    {
      q: 'Is there any scheme for unemployed youth?',
      a: 'Yes. West Bengal currently tracks two distinct official schemes: (1) Bharosa Scheme (Youth Welfare Department: Rs 2,000/month graduates/ITI and Rs 1,500/month non-graduates aged 21–45 starting Jan 2027, plus job exam fee waivers), and (2) Employment Bank Yuvashree (Labour Department: employmentbankwb.gov.in).'
    },
    {
      q: 'What are the BJP schemes for West Bengal?',
      a: 'Based on verified November 2026 West Bengal Cabinet briefings and primary press reporting, key welfare schemes rolled out or active under the state administration include the Bharosa Scheme youth allowance, state government job exam application fee waivers, and the Rs 3,000/month Annapurna Yojana for eligible women. Always verify full departmental scheme circulars on wb.gov.in.'
    }
  ]
};
