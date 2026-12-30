// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Godha Foundation contributors.

export type PreviewMode = 'escores' | 'finals' | 'connect';
export type PreviewLang = 'en' | 'ml' | 'hi' | 'ur';

export interface PreviewEntry {
  dir: 'ltr' | 'rtl';
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
}

export interface CorePillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tone: 'volt' | 'crimson' | 'verified';
}

export interface RulePackBadge {
  id: string;
  discipline: string;
  tone: 'volt' | 'crimson' | 'verified' | 'neutral';
}

export const CORE_PILLARS: readonly CorePillar[] = [
  {
    id: 'centres',
    eyebrow: 'TRAIN · CENTRES & ACADEMY OS',
    title: 'Physical Academies & Range Operations',
    description:
      'Run cohorts, firing lanes, courts, and dojos offline with zero double-booking, equipment hydro-test safety holds, attendance ledgers, and 16-week periodization schedules.',
    tone: 'volt',
  },
  {
    id: 'lab',
    eyebrow: 'DEVELOP · ON-DEVICE AI LAB',
    title: 'Athlete Biomechanics & 22-Language Coaching',
    description:
      'Track deterministic ACWR workload readiness, shot-grouping telemetry, and local pose/form cues across 22 Indian languages and English — zero mandatory cloud upload.',
    tone: 'verified',
  },
  {
    id: 'escores',
    eyebrow: 'COMPETE · ESCORES PRECISION',
    title: 'ISSF 10.9 Target Telemetry & Finals',
    description:
      'Exact fixed-point integer tenths scoring, concentric target plots, 24-shot elimination brackets with Target Crimson cut lines, deterministic countback tie-breakers, and dual-key jury protest ledgers.',
    tone: 'crimson',
  },
  {
    id: 'connect',
    eyebrow: 'CONNECT · MULTI-TENANT PARTNER PLATFORM',
    title: 'Federations, Dojos & Folium VC 2.0 Proofs',
    description:
      'Power partner associations with themeable Shadow DOM Web Components, exact-code belt verification enforcing India DPDP <18 InitialsOnly privacy, and dual-key Ed25519 (eddsa-jcs-2022) Folium credentials.',
    tone: 'verified',
  },
];

export const PREVIEW_MODES: ReadonlyArray<{ id: PreviewMode; label: string }> = [
  { id: 'escores', label: 'Escores 10.9 Range' },
  { id: 'finals', label: 'Finals & Folium VC 2.0' },
  { id: 'connect', label: 'Godha Connect Dojo' },
];

export const PREVIEW_LANGUAGES: ReadonlyArray<{ id: PreviewLang; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'ml', label: 'മലയാളം' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'ur', label: 'اردو (RTL)' },
];

export const PREVIEW_DATA: Record<PreviewMode, Record<PreviewLang, PreviewEntry>> = {
  escores: {
    en: {
      dir: 'ltr',
      eyebrow: 'ESCORES 10m AIR RIFLE · APPEND-ONLY SHA-256 CHAIN',
      title: 'Lane 04 · Ananya Nair — Shot 60: 10.9 X (Total 631.4 · 48x)',
      body: 'Fixed-point integer tenths arithmetic eliminates floating-point drift, while MemKernel [U] > [T] > [A] isolation keeps on-device AI coaching notes strictly separate from ratified official range scores.',
      meta: 'PACK: issf-10m-rifle-pistol-v1 · LEDGER: 100% OFFLINE · SHA-256 INTACT',
    },
    ml: {
      dir: 'ltr',
      eyebrow: 'എസ്കോഴ്സ് 10m എയർ റൈഫിൾ · 100% ഓഫ്‌ലൈൻ',
      title: 'ലെയ്ൻ 04 · അനന്യ നായർ — ഷോട്ട് 60: 10.9 X (ആകെ 631.4 · 48x)',
      body: 'സീരീസ് 4 കഴിഞ്ഞാൽ 90 സെക്കൻഡ് ശാന്തമായി വിശ്രമിക്കൂ. ഔദ്യോഗിക മത്സര സ്കോറുകൾ [T] MemKernel സുരക്ഷിതമായി സംരക്ഷിക്കുന്നു.',
      meta: 'ON-DEVICE INDIC AUDIO · 22 INDIAN LANGUAGES · 100% OFFLINE',
    },
    hi: {
      dir: 'ltr',
      eyebrow: 'एस्कोर्स 10m एयर राइफल · 100% ऑफ़लाइन रेंज',
      title: 'लेन 04 · अनन्या नायर — शॉट 60: 10.9 X (कुल 631.4 · 48x)',
      body: 'सीरीज़ 4 के बाद 90 सेकंड का शांत श्वास विश्राम लें। प्रमाणित स्कोर [T] और कोचिंग नोट्स [A] MemKernel में अलग सुरक्षित रहते हैं।',
      meta: 'PACK: issf-10m-rifle-pistol-v1 · MEMKERNEL U > T > A · OFFLINE',
    },
    ur: {
      dir: 'rtl',
      eyebrow: 'اسکورز 10m ایئر رائفل · 100% آف لائن',
      title: 'لین 04 · اننیا نائر — شاٹ 60: 10.9 X (کل 631.4 · 48x)',
      body: 'سیریز 4 کے بعد 90 سیکنڈ کا پرسکون وقفہ لیں۔ سرکاری اسکور [T] اور کوچنگ نوٹس [A] الگ محفوظ رہتے ہیں۔',
      meta: 'RTL SUPPORT · MEMKERNEL U > T > A · SHA-256 INTACT',
    },
  },
  finals: {
    en: {
      dir: 'ltr',
      eyebrow: '24-SHOT FINALS ELIMINATION · DUAL-KEY RATIFICATION -> FOLIUM',
      title: '68th State Precision Championship — Rank #1 GOLD · W3C VC 2.0 Ready',
      body: 'Target Crimson cut lines track eliminations after shots 12, 14, 16, 18, 20, and 22. Dual-key CRO + RTS Jury ratification mints offline-verifiable Folium credentials with zero private [A] journal leakage.',
      meta: 'DUAL-KEY SIGNED · W3C VC 2.0 · ZERO [A] NOTES EXPORTED',
    },
    ml: {
      dir: 'ltr',
      eyebrow: '24-ഷോട്ട് ഫൈനൽസ് · ഫോളിയം ക്രിഡൻഷ്യൽ ബ്രിഡ്ജ്',
      title: '68-ാമത് സംസ്ഥാന ഷൂട്ടിംഗ് ചാമ്പ്യൻഷിപ്പ് — ഒന്നാം സ്ഥാനം (സ്വർണം)',
      body: 'ചീഫ് റേഞ്ച് ഓഫീസറും ജൂറി ചെയർമാനും ഒപ്പിട്ട ഫലങ്ങൾ ഓഫ്‌ലൈനായി ഫോളിയം പോർട്ട്ഫോളിയോയിലേക്ക് കയറ്റുമതി ചെയ്യാം.',
      meta: 'FOLIUM VERIFIED · W3C VC 2.0 · OFFLINE VERIFIABLE',
    },
    hi: {
      dir: 'ltr',
      eyebrow: '24-शॉट फ़ाइनल एलिमिनेशन · फ़ोलियम प्रमाणित रिकॉर्ड',
      title: '68वीं राज्य शूटिंग चैंपियनशिप — रैंक #1 स्वर्ण पदक',
      body: 'दोहरे अधिकारी हस्ताक्षर के बाद प्रमाणित परिणाम सीधे फ़ोलियम पोर्टफोलियो में बिना किसी निजी अभ्यास नोट के निर्यात होते हैं।',
      meta: 'W3C VC 2.0 · FOLIUM BRIDGE · OFFLINE VERIFIABLE',
    },
    ur: {
      dir: 'rtl',
      eyebrow: '24 شاٹ فائنلز · فولیوم مصدقہ اسناد',
      title: '68 ویں ریاستی شوٹنگ چیمپئن شپ — پہلا مقام گولڈ',
      body: 'دوہری توثیق کے بعد سرکاری نتائج براہ راست فولیوم پورٹ فولیو میں محفوظ طریقے سے برآمد کیے جا سکتے ہیں۔',
      meta: 'RTL VERIFIED · W3C VC 2.0 · ZERO CLOUD REQUIRED',
    },
  },
  connect: {
    en: {
      dir: 'ltr',
      eyebrow: 'GODHA CONNECT · DUAL-KEY ED25519 (eddsa-jcs-2022) BELT VERIFICATION',
      title: 'Exact-Code Verification: A. M. (<18 DPDP InitialsOnly) — 1st Dan Shodan',
      body: 'External associations embed lightweight Shadow DOM Web Components without exposing student directories. Minor (<18) credentials enforce InitialsOnly privacy by default with W3C Bitstring Status List revocation and Folium offline verification.',
      meta: 'PACK: shotokan-karate-kyu-dan-v1 · EDDSA-JCS-2022 · DPDP <18 SAFE',
    },
    ml: {
      dir: 'ltr',
      eyebrow: 'ഗോദ കണക്ട് · ഡ്യുവൽ-കീ Ed25519 ബെൽറ്റ് പരിശോധന',
      title: 'കൃത്യമായ കോഡ് പരിശോധന: A. M. (<18 DPDP InitialsOnly) — ഷോദാൻ',
      body: 'പങ്കാളി ഡോജോകൾക്കും അസോസിയേഷനുകൾക്കും വിദ്യാർത്ഥി വിവരങ്ങൾ ചോരാതെ തന്നെ ബെൽറ്റ് സർട്ടിഫിക്കറ്റുകൾ ഓഫ്‌ലൈനായി പരിശോധിക്കാം.',
      meta: 'GODHA CONNECT · EDDSA-JCS-2022 · W3C BITSTRING STATUS',
    },
    hi: {
      dir: 'ltr',
      eyebrow: 'गोदा कनेक्ट · डुअल-की Ed25519 बेल्ट सत्यापन',
      title: 'सटीक कोड सत्यापन: A. M. (<18 DPDP InitialsOnly) — 1st Dan शोदान',
      body: 'साझेदार संस्थान बिना किसी छात्र सूची के सार्वजनिक किए, DPDP <18 गोपनीयता और Folium W3C VC 2.0 प्रमाण के साथ रैंक सत्यापित करते हैं।',
      meta: 'PACK: shotokan-karate-kyu-dan-v1 · FOLIUM INTEROP · ZERO PII',
    },
    ur: {
      dir: 'rtl',
      eyebrow: 'گودا کنیکٹ · ڈوئل کی Ed25519 بیلٹ تصدیق',
      title: 'درست کوڈ تصدیق: A. M. (<18 DPDP InitialsOnly) — فرسٹ ڈان شودان',
      body: 'شراکت دار ادارے کم عمر کھلاڑیوں کی رازداری اور W3C VC 2.0 ثبوت کے ساتھ آف لائن رینک کی تصدیق کر سکتے ہیں۔',
      meta: 'RTL SAFE · EDDSA-JCS-2022 · DPDP <18 COMPLIANT',
    },
  },
};

export const RULE_PACKS: readonly RulePackBadge[] = [
  { id: 'issf-10m-rifle-pistol-v1', discipline: 'Shooting', tone: 'volt' },
  { id: 'shotokan-karate-kyu-dan-v1', discipline: 'Shotokan Karate', tone: 'verified' },
  { id: 'wa-athletics-track-field-v1', discipline: 'Athletics', tone: 'verified' },
  { id: 'bwf-badminton-v1', discipline: 'Badminton', tone: 'neutral' },
  { id: 'wa-archery-outdoor-indoor-v1', discipline: 'Archery', tone: 'crimson' },
  { id: 'kalari-martial-arts-v1', discipline: 'Kalaripayattu', tone: 'volt' },
  { id: 'aquatics-swimming-v1', discipline: 'Aquatics', tone: 'neutral' },
];
