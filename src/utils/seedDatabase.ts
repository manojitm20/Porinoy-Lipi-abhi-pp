import { collection, doc, getDoc, setDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { IMAGES, STORY_ITEMS, INITIAL_WISHES, WEDDING_SONG_URL } from '../data/weddingData';

const CURRENT_ASSET_VERSION = 2;

export async function seedWeddingDataToFirestore() {
  try {
    // 1. Seed or refresh Wedding Metadata & Public Images
    const weddingMetaRef = doc(db, 'weddingInfo', 'metadata');
    const metaSnap = await getDoc(weddingMetaRef);
    const existingVersion = metaSnap.exists() ? metaSnap.data()?.assetVersion : 0;

    if (!metaSnap.exists() || existingVersion !== CURRENT_ASSET_VERSION) {
      await setDoc(weddingMetaRef, {
        assetVersion: CURRENT_ASSET_VERSION,
        groom: 'Abhijit Maity',
        bride: 'Pragati Pal',
        weddingDate: '2027-03-01T19:00:00+05:30',
        venueWedding: 'Pal Bhavan, Bathuari, Purba Medinipur, 721429',
        venueReception: 'Maity Bhavan, Mohammadpur, Bhagwanpur, Purba Medinipur, 721601',
        images: IMAGES,
        audioUrl: WEDDING_SONG_URL,
        updatedAt: new Date().toISOString(),
      });
    }

    // 2. Seed or refresh Calligraphy, Images, and Font assets config
    const assetsRef = doc(db, 'weddingInfo', 'assetsAndFonts');
    const assetsSnap = await getDoc(assetsRef);
    const existingAssetsVersion = assetsSnap.exists() ? assetsSnap.data()?.assetVersion : 0;

    if (!assetsSnap.exists() || existingAssetsVersion !== CURRENT_ASSET_VERSION) {
      await setDoc(assetsRef, {
        assetVersion: CURRENT_ASSET_VERSION,
        fonts: [
          { name: 'Oregano', file: '/fonts/Oregano.ttf', usage: 'English translation typography' },
          { name: 'Rajon Shoily', file: '/fonts/Rajon_Shoily.ttf', usage: 'Bengali display and calligraphy' },
          { name: 'FN Srabondhara Unicode', file: '/fonts/fn-srabondhara-unicode.ttf', usage: 'Traditional Bengali unicode text' },
          { name: 'Nature Beauty / HughIsLife', file: '/fonts/NatureBeauty.ttf', usage: 'Alternate English script font' },
        ],
        calligraphyAndElements: {
          medallionBn: { type: 'component', component: 'WeddingMedallion', titleBn: 'অভিজিৎ ও প্রগতি', subtitleBn: '॥ শুভ পরিণয় ॥' },
          medallionEn: { type: 'component', component: 'WeddingMedallion', titleEn: 'Abhijit & Pragati', subtitleEn: 'Shubho Porinoy' },
          heroCalligraphyBn: { type: 'component', component: 'HeroCalligraphy', titleBn: 'শুভ পরিণয় · অভিজিৎ ও প্রগতি' },
          heroCalligraphyEn: { type: 'component', component: 'HeroCalligraphy', titleEn: 'Shubho Porinoy · Abhijit & Pragati' },
          chandelier: IMAGES.chandelier,
          mandapBg: IMAGES.mandapBg,
          bride: IMAGES.bride,
          groom: IMAGES.groom,
        },
        savedAt: new Date().toISOString(),
      });
    }

    // 3. Seed or refresh Story Items with public asset paths
    const storiesCol = collection(db, 'storyItems');
    const storiesSnap = await getDocs(storiesCol);
    const hasStaleStoryUrls = storiesSnap.docs.some((d) =>
      String(d.data()?.image || '').includes('lh3.googleusercontent.com/aida')
    );
    if (storiesSnap.empty || hasStaleStoryUrls) {
      for (const item of STORY_ITEMS) {
        await setDoc(doc(db, 'storyItems', String(item.id)), item);
      }
    }

    // 4. Seed Initial Wishes if empty
    const wishesCol = collection(db, 'wishes');
    const wishesSnap = await getDocs(wishesCol);
    if (wishesSnap.empty) {
      for (const wish of INITIAL_WISHES) {
        await setDoc(doc(db, 'wishes', wish.id), {
          author: wish.author,
          message: wish.messageCustom || wish.messageBn || '',
          accent: wish.accent,
          createdAt: new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    console.warn('Error seeding database to Firestore:', err);
  }
}
