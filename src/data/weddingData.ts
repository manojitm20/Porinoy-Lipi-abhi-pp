export type LangMode = 'bn' | 'en';
export type PageView = 'invitation' | 'schedule' | 'story' | 'rsvp' | 'admin';

export const IMAGES = {
  medallionBn: '/assets/aistudio/medallionBn_01444eac.jpeg',
  medallionEn: '/assets/aistudio/medallionEn_5859e6f2.jpeg',
  mandapBg: '/assets/aistudio/mandapBg_77b190ea.png',
  pillarLeft: '/assets/aistudio/pillarLeft_transparent.png',
  pillarRight: '/assets/aistudio/pillarRight_transparent.png',
  chandelier: '/assets/aistudio/chandelier_8ec5c9ac.webp',
  butterfly1: '/assets/aistudio/butterfly1_1f96620c.png',
  butterfly2: '/assets/aistudio/butterfly2_efa971c2.png',
  heroCalligraphyBn: '/assets/aistudio/heroCalligraphyBn_e5a2c911.png',
  heroCalligraphyEn: '/assets/aistudio/heroCalligraphyEn_9ef8e7c8.png',
  swastik: '/assets/aistudio/swastik_transparent.png',
  topor: '/assets/aistudio/topor_dbaa5b9f.png',
  groom: '/assets/aistudio/groom_10ff35b2.png',
  bride: '/assets/aistudio/bride_11c0ce78.png',
  ornateLabel: '/assets/aistudio/ornateLabel_f137954b.png',
  mangalKalash: '/assets/aistudio/mangalKalash_933bef24.png',
  sindoorKouto: '/assets/aistudio/sindoorKouto_6c0c94b6.png',
  palki: '/assets/aistudio/palki_3301324f.png',
  pankha: '/assets/aistudio/pankha_2e92c1d0.png',
  templeBell: '/assets/aistudio/templeBell_ed6df595.png',
  diya: '/assets/aistudio/diya_78e0ba3f.png',
  shankha: '/assets/aistudio/shankha_58f770eb.png',
  sehnai: '/assets/aistudio/sehnai_1af0071a.png',
  gatraHaridra: '/assets/aistudio/gatraHaridra_3d314cd6.png',
  shubhoBibaho: '/assets/aistudio/shubhoBibaho_ceec76a4.png',
  boubhatCouple: '/assets/aistudio/boubhatCouple_c88ec3dc.png',
  kulo: '/assets/aistudio/kulo_631a7e1f.png',
  gramophone: '/assets/aistudio/gramophone_22faf489.png',
  umbrella: '/assets/aistudio/Umbrella_2c0a131c.png',
} as const;

export const WEDDING_SONG_URL = '/assets/aistudio/Khukumonir_Be_d2ab802b.mp3';
export const WEDDING_SONG_TITLE_BN = 'খুকুমণির বে';
export const WEDDING_SONG_TITLE_EN = 'Khukumonir Be';

export interface StoryItem {
  id: number;
  chapter: 'early' | 'celebration';
  image: string;
  alt: string;
  tiltClass: string;
  pinColorClass: string;
  metaBn: string;
  metaEn: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
}

export const STORY_ITEMS: StoryItem[] = [
  {
    id: 0,
    chapter: 'early',
    image: IMAGES.heroCalligraphyBn,
    alt: 'Abhijit and Pragati browsing vintage books at a sunlit Kolkata cafe',
    tiltClass: '-rotate-2',
    pinColorClass: 'bg-light-secondary',
    metaBn: 'শীতকাল, ২০২৩ · কলেজ স্ট্রিট',
    metaEn: 'Winter 2023 · College Street',
    titleBn: 'প্রথম দেখা',
    titleEn: 'The First Chapter',
    descBn: 'পুরোনো বইয়ের গন্ধ আর রোদেলা বিকেলে আমাদের প্রথম আলাপ।',
    descEn: 'Old books, sunlit windows, and a conversation that never wanted to end.',
  },
  {
    id: 1,
    chapter: 'early',
    image: IMAGES.umbrella,
    alt: 'Abhijit and Pragati sharing clay cups of chai by the Hooghly riverfront at sunset',
    tiltClass: 'rotate-1',
    pinColorClass: 'bg-light-primary',
    metaBn: 'বসন্ত, ২০২৪ · প্রিন্সেপ ঘাট',
    metaEn: 'Spring 2024 · Prinsep Ghat',
    titleBn: 'গঙ্গার পাড়ে মাটির ভাঁড়ে চা',
    titleEn: 'Sunset Chai & Adda',
    descBn: 'গোধূলি বেলার হাওয়ায় মাটির ভাঁড়ে চা আর অফুরন্ত হাসি।',
    descEn: 'Golden reflections on the Hooghly and endless laughter over clay-cup chai.',
  },
  {
    id: 2,
    chapter: 'celebration',
    image: IMAGES.shubhoBibaho,
    alt: 'Abhijit and Pragati in traditional Bengali festive attire amidst Durga Puja lanterns',
    tiltClass: '-rotate-2',
    pinColorClass: 'bg-light-secondary',
    metaBn: 'শরৎ, ২০২৪ · শারদোৎসব',
    metaEn: 'Autumn 2024 · Durga Pujo',
    titleBn: 'আমাদের প্রথম পুজো',
    titleEn: 'Our First Pujo Together',
    descBn: 'ঢাকের আওয়াজ, শিউলি ফুল আর অষ্টমীর অঞ্জলির রঙিন সন্ধ্যা।',
    descEn: 'Dhak beats, marigold garlands, and Ashtami morning together in silk.',
  },
  {
    id: 3,
    chapter: 'early',
    image: IMAGES.boubhatCouple,
    alt: 'Abhijit and Pragati walking under a vintage umbrella in a rain-kissed heritage courtyard',
    tiltClass: 'rotate-2',
    pinColorClass: 'bg-light-primary',
    metaBn: 'বর্ষা, ২০২৫ · পুরোনো দালান',
    metaEn: 'Monsoon 2025 · Old Courtyard',
    titleBn: 'বর্ষার ছাতার নিচে',
    titleEn: 'Monsoon Under One Umbrella',
    descBn: 'শ্রাবণের ঝিরিঝিরি বৃষ্টি আর টেরাকোটা দালানের নিস্তব্ধ বিকেল।',
    descEn: 'First monsoon showers, arched colonnades, and quiet promises.',
  },
  {
    id: 4,
    chapter: 'celebration',
    image: IMAGES.gatraHaridra,
    alt: 'Abhijit and Pragati during their traditional Ashirbad engagement ceremony',
    tiltClass: '-rotate-1',
    pinColorClass: 'bg-light-secondary',
    metaBn: 'অগ্রহায়ণ, ২০২৬ · দুই পরিবার',
    metaEn: 'Nov 2026 · Both Families',
    titleBn: 'শুভ আশীর্বাদ',
    titleEn: 'The Ashirbad Blessing',
    descBn: 'ধান-দূর্বা আর গুরুজনদের স্নেহময় আশীর্বাদে দুই পরিবারের মিলন।',
    descEn: 'Sacred paddy, durva grass, and heartfelt blessings from both families.',
  },
  {
    id: 5,
    chapter: 'celebration',
    image: IMAGES.mandapBg,
    alt: 'Grand illuminated thakurdalan wedding mandap prepared for 1st March 2027',
    tiltClass: 'rotate-1',
    pinColorClass: 'bg-light-primary',
    metaBn: '১৬ই ফাল্গুন, ১৪৩৩ · শুভ দিন',
    metaEn: '1st March 2027 · The Big Day',
    titleBn: 'চিরবন্ধনের পথে',
    titleEn: 'Countdown to Forever',
    descBn: 'সানাইয়ের সুরে আর প্রদীপের আলোয় নতুন জীবনের সূচনা।',
    descEn: 'Ready to step into forever beneath the chandelier-lit thakurdalan.',
  },
];

export interface GuestWish {
  id: string;
  author: string;
  messageBn?: string;
  messageEn?: string;
  messageCustom?: string;
  accent: 'primary' | 'secondary';
}

export const INITIAL_WISHES: GuestWish[] = [
  {
    id: 'w1',
    author: 'Subrata & Ananya Maity · Kolkata',
    messageBn: '“অভিজিৎ ও প্রগতির নতুন জীবন ভালোবাসা, সুখ ও শান্তিতে ভরে উঠুক। অনেক অনেক আশীর্বাদ রইল।”',
    messageEn: '“May Abhijit & Pragati’s new journey together be filled with eternal joy, warmth, and blessings.”',
    accent: 'secondary',
  },
  {
    id: 'w2',
    author: 'Debashis Pal & Family · Purba Medinipur',
    messageBn: '“দুটি সুন্দর মনের মিলন চিরস্থায়ী হোক। শুভ পরিণয়ের অনেক শুভেচ্ছা!”',
    messageEn: '“Wishing the lovely couple a lifetime of togetherness and laughter. Heartiest congratulations!”',
    accent: 'primary',
  },
  {
    id: 'w3',
    author: 'Souvik & Friends · Bengaluru',
    messageBn: '“১লা মার্চ সন্ধ্যায় দেখা হচ্ছে! খুব আনন্দ হবে।”',
    messageEn: '“Counting down the days to celebrate with you both in Bathuari and Mohammadpur!”',
    accent: 'secondary',
  },
];

export interface RsvpSubmission {
  name: string;
  contact: string;
  attending: 'yes' | 'no';
  events: string[];
  guests: number;
  submittedAt: string;
}

export const MAPS_URLS = {
  wedding: 'https://maps.app.goo.gl/7XZrxs1sricbrehJ6',
  reception: 'https://maps.app.goo.gl/f6QwSz4ywHP6DAEF6',
};

export function toBnDigits(input: string | number): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(input).replace(/\d/g, (d) => map[Number(d)]);
}
