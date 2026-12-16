export type LangMode = 'bn' | 'en';
export type PageView = 'invitation' | 'schedule' | 'story' | 'rsvp';

const BASE = '/assets/aistudio/stitch_bengali_heritage_wedding_invitation';

export const IMAGES = {
  medallionBn: `${BASE}/uploaded_image_01a971.png/screen.png`,
  medallionEn: `${BASE}/uploaded_image_01a971.png/screen.png`,
  mandapBg: `${BASE}/festive_bengali_wedding_mandap_46b19d.jpg/screen.jpeg`,
  pillarLeft: `${BASE}/left_pillwr/screen.png`,
  pillarRight: `${BASE}/left_pillwr/screen.png`,
  chandelier: `${BASE}/chandeliar/screen.png`,
  butterfly1: `${BASE}/butterfly_1/screen.png`,
  butterfly2: `${BASE}/butterfly_2/screen.png`,
  heroCalligraphyBn: `${BASE}/uploaded_image_310bbf.png/screen.png`,
  heroCalligraphyEn: `${BASE}/uploaded_image_310bbf.png/screen.png`,
  swastik: `${BASE}/swastik_sign/screen.png`,
  topor: `${BASE}/topor/screen.png`,
  groom: `${BASE}/groom/screen.png`,
  bride: `${BASE}/bride/screen.png`,
  ornateLabel: `${BASE}/label/screen.png`,
  mangalKalash: `${BASE}/mangal_kalash/screen.png`,
  sindoorKouto: `${BASE}/sindoor_kouto/screen.png`,
  palki: `${BASE}/the_gliding_palki/screen.png`,
  pankha: `${BASE}/pankha/screen.png`,
  templeBell: `${BASE}/temple_bells/screen.png`,
  diya: `${BASE}/diyas/screen.png`,
  shankha: `${BASE}/shankha/screen.png`,
  sehnai: `${BASE}/sehnai/screen.png`,
  gatraHaridra: `${BASE}/uploaded_image_01a971.png/screen.png`,
  shubhoBibaho: `${BASE}/uploaded_image_305edf.png/screen.png`,
  boubhatCouple: `${BASE}/uploaded_image_464e4c.png/screen.png`,
  kulo: `${BASE}/tossing_kulo/screen.png`,
  gramophone: `${BASE}/gramophone/screen.png`,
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
    image: `${BASE}/uploaded_image_310bbf.png/screen.png`,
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
    image: `${BASE}/wedding_umbrella/screen.png`,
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
    image: `${BASE}/uploaded_image_305edf.png/screen.png`,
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
    image: `${BASE}/uploaded_image_464e4c.png/screen.png`,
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
    image: `${BASE}/uploaded_image_a41206.png/screen.png`,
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
    image: `${BASE}/uploaded_image_01a971.png/screen.png`,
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
