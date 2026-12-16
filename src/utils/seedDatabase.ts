import { collection, doc, getDoc, setDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { IMAGES, STORY_ITEMS, INITIAL_WISHES } from '../data/weddingData';

export async function seedWeddingDataToFirestore() {
  try {
    // 1. Seed Wedding Metadata & Images
    const weddingMetaRef = doc(db, 'weddingInfo', 'metadata');
    const metaSnap = await getDoc(weddingMetaRef);
    if (!metaSnap.exists()) {
      await setDoc(weddingMetaRef, {
        groom: 'Abhijit Maity',
        bride: 'Pragati Pal',
        weddingDate: '2027-03-01T19:00:00+05:30',
        venueWedding: 'Pal Bhavan, Bathuari, Purba Medinipur, 721429',
        venueReception: 'Maity Bhavan, Mohammadpur, Bhagwanpur, Purba Medinipur, 721601',
        images: IMAGES,
        updatedAt: new Date().toISOString(),
      });
    }

    // 2. Seed Calligraphy, Images, and Font assets config
    const assetsRef = doc(db, 'weddingInfo', 'assetsAndFonts');
    const assetsSnap = await getDoc(assetsRef);
    if (!assetsSnap.exists()) {
      await setDoc(assetsRef, {
        fonts: [
          { name: 'Oregano', file: '/fonts/Oregano.ttf', usage: 'English translation typography' },
          { name: 'Rajon Shoily', file: '/fonts/Rajon_Shoily.ttf', usage: 'Bengali display and Galada default' },
          { name: 'FN Srabondhara Unicode', file: '/fonts/fn-srabondhara-unicode.ttf', usage: 'Traditional Bengali unicode text' },
          { name: 'Nature Beauty / HughIsLife', file: '/fonts/NatureBeauty.ttf', usage: 'Alternate English script font' }
        ],
        calligraphyAndElements: {
          heroCalligraphyBn: IMAGES.heroCalligraphyBn,
          heroCalligraphyEn: IMAGES.heroCalligraphyEn,
          medallionBn: IMAGES.medallionBn,
          medallionEn: IMAGES.medallionEn,
          chandelier: IMAGES.chandelier,
          topor: IMAGES.topor,
          sindoorKouto: IMAGES.sindoorKouto,
          mangalKalash: IMAGES.mangalKalash,
          palki: IMAGES.palki,
          pankha: IMAGES.pankha,
          swastik: IMAGES.swastik,
          diya: IMAGES.diya,
          shankha: IMAGES.shankha,
          sehnai: IMAGES.sehnai,
          kulo: IMAGES.kulo,
          gramophone: IMAGES.gramophone
        },
        savedAt: new Date().toISOString()
      });
    }

    // 3. Seed Story Items if empty
    const storiesCol = collection(db, 'storyItems');
    const storiesSnap = await getDocs(storiesCol);
    if (storiesSnap.empty) {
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

    console.log('Firebase Firestore successfully seeded with wedding details, images, calligraphy, and fonts.');
  } catch (err) {
    console.warn('Error seeding database to Firestore:', err);
  }
}
