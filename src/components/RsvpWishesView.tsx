import React, { useEffect, useState } from 'react';
import { collection, addDoc, onSnapshot, query, Timestamp } from 'firebase/firestore';
import { db } from '../firebase';
import {
  GuestWish,
  INITIAL_WISHES,
  LangMode,
  RsvpSubmission,
  toBnDigits,
} from '../data/weddingData';

interface RsvpWishesViewProps {
  lang: LangMode;
}

const RSVP_STORAGE_KEY = 'shubho_porinoy_rsvp_v1';

const CEREMONY_OPTIONS = [
  {
    value: 'Haldi (1st Mar)',
    labelBn: 'গাত্রহরিদ্রা (১ মার্চ সকাল)',
    labelEn: 'Haldi Ceremony',
    bold: false,
  },
  {
    value: 'The Wedding (1st Mar)',
    labelBn: 'শুভ বিবাহ (১ মার্চ সন্ধ্যা · পাল ভবন)',
    labelEn: 'The Wedding (Pal Bhavan)',
    bold: true,
  },
  {
    value: 'Boubhat Reception (2nd Mar)',
    labelBn: 'বৌভাত (২ মার্চ দুপুর · মাইতি ভবন)',
    labelEn: 'Boubhat Reception (Maity Bhavan)',
    bold: true,
  },
];

export const RsvpWishesView: React.FC<RsvpWishesViewProps> = ({ lang }) => {
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'The Wedding (1st Mar)',
    'Boubhat Reception (2nd Mar)',
  ]);
  const [guestCount, setGuestCount] = useState(2);
  const [rsvpConfirmation, setRsvpConfirmation] = useState<RsvpSubmission | null>(() => {
    try {
      const saved = localStorage.getItem(RSVP_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as RsvpSubmission) : null;
    } catch {
      return null;
    }
  });

  const [wishAuthor, setWishAuthor] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [wishes, setWishes] = useState<GuestWish[]>(INITIAL_WISHES);
  const [isSubmittingRsvp, setIsSubmittingRsvp] = useState(false);
  const [isSubmittingWish, setIsSubmittingWish] = useState(false);

  // Sync wishes from Firestore in real-time
  useEffect(() => {
    try {
      const q = query(collection(db, 'wishes'));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const firestoreWishes: GuestWish[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            firestoreWishes.push({
              id: docSnap.id,
              author: data.author || 'Guest',
              messageCustom: data.message || data.messageCustom,
              messageBn: data.messageBn,
              messageEn: data.messageEn,
              accent: data.accent || 'primary',
            });
          });
          if (firestoreWishes.length > 0) {
            const seen = new Set(firestoreWishes.map((w) => w.id));
            const remainingInitial = INITIAL_WISHES.filter((w) => !seen.has(w.id));
            setWishes([...firestoreWishes, ...remainingInitial]);
          }
        },
        (error) => {
          console.warn('Firestore wishes sync error:', error);
        }
      );
      return () => unsubscribe();
    } catch (err) {
      console.warn('Firestore not initialized or error:', err);
    }
  }, []);

  const toggleEvent = (val: string) => {
    setSelectedEvents((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim().slice(0, 100);
    if (!trimmedName) return;

    setIsSubmittingRsvp(true);
    const submission: RsvpSubmission = {
      name: trimmedName,
      contact: guestContact.trim().slice(0, 100),
      attending,
      events: attending === 'yes' ? selectedEvents : [],
      guests: attending === 'yes' ? guestCount : 1,
      submittedAt: new Date().toISOString(),
    };

    try {
      await Promise.allSettled([
        addDoc(collection(db, 'rsvps'), {
          ...submission,
          createdAt: Timestamp.now(),
        }),
        fetch('/api/rsvps', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        }),
      ]);
    } catch (err) {
      console.warn('Failed to save RSVP remotely:', err);
    }

    setRsvpConfirmation(submission);
    setIsSubmittingRsvp(false);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // ignore storage errors
    }
  };

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const author = wishAuthor.trim().slice(0, 100);
    const rawMsg = wishMessage.trim().slice(0, 496);
    if (!author || !rawMsg) return;

    setIsSubmittingWish(true);
    const formattedMessage = `“${rawMsg}”`.slice(0, 500);
    const accentVal: 'primary' | 'secondary' = wishes.length % 2 === 0 ? 'primary' : 'secondary';

    const newWishDoc = {
      author,
      message: formattedMessage,
      accent: accentVal,
      createdAt: new Date().toISOString(),
    };

    let savedRemotely = false;
    try {
      const results = await Promise.allSettled([
        addDoc(collection(db, 'wishes'), newWishDoc),
        fetch('/api/wishes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newWishDoc),
        }),
      ]);
      savedRemotely = results.some((r) => r.status === 'fulfilled');
    } catch (err) {
      console.warn('Failed to save wish remotely:', err);
    }

    if (!savedRemotely) {
      const localWish: GuestWish = {
        id: `w_${Date.now()}`,
        author,
        messageCustom: formattedMessage,
        accent: accentVal,
      };
      setWishes((prev) => [localWish, ...prev]);
    }

    setWishAuthor('');
    setWishMessage('');
    setIsSubmittingWish(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* HERO HEADER */}
        <section className="relative bg-emerald-deep text-paper py-gutter-xl px-page-margin border-b-4 border-turmeric overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
            <defs>
              <pattern id="damaskPatternRsvp" width="60" height="60" patternUnits="userSpaceOnUse">
                <path
                  d="M30 6 C38 18 54 18 54 30 C54 42 38 42 30 54 C22 42 6 42 6 30 C6 18 22 18 30 6 Z"
                  fill="none"
                  stroke="#f2d27a"
                  strokeWidth="1.2"
                />
                <circle cx="30" cy="30" r="4" fill="#d99a0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#damaskPatternRsvp)" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <p className="font-headline text-headline-md text-gold-lt mb-gutter-xs">
              <span className="lang-bn">আপনার উপস্থিতি আমাদের একান্ত কাম্য</span>
              <span className="lang-en font-title italic text-title-lg">
                Your Presence is Our Greatest Gift
              </span>
            </p>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-paper font-bold">
              <span className="lang-bn block">উপস্থিতি নিশ্চিতকরণ ও শুভেচ্ছা</span>
              <span className="lang-en font-title italic text-gold-lt block">
                RSVP &amp; Guest Wishes
              </span>
            </h1>
          </div>
        </section>

        {/* MAIN TWO-COLUMN LAYOUT */}
        <section className="py-section px-page-margin bg-ivory">
          <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            {/* LEFT: RSVP FORM CARD (7 cols) */}
            <div className="lg:col-span-7 bg-paper border-2 border-turmeric rounded-xl p-gutter-lg sm:p-gutter-xl shadow-xl">
              <header className="mb-gutter-lg border-b border-turmeric/30 pb-gutter-md">
                <h2 className="font-headline text-headline-md text-light-primary font-bold">
                  <span className="lang-bn block">অনুগ্রহ করে আপনার উত্তর জানান</span>
                  <span className="lang-en font-title italic text-title-lg text-light-secondary block">
                    Kindly Confirm Your Attendance
                  </span>
                </h2>
              </header>

              {rsvpConfirmation && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-gutter-lg p-gutter-md rounded-lg bg-emerald-deep text-paper border-2 border-gold-lt shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-headline text-headline-md text-gold-lt">
                        <span className="lang-bn">ধন্যবাদ! আপনার উপস্থিতি নথিভুক্ত হয়েছে।</span>
                        <span className="lang-en font-title text-title-lg">
                          Dhonyobad! Your RSVP is confirmed.
                        </span>
                      </p>
                      <p className="font-body text-body-md mt-gutter-xs">
                        {rsvpConfirmation.name} ·{' '}
                        {rsvpConfirmation.attending === 'yes'
                          ? lang === 'bn'
                            ? `মোট অতিথি: ${toBnDigits(rsvpConfirmation.guests)}`
                            : `Guests: ${rsvpConfirmation.guests}`
                          : lang === 'bn'
                          ? 'দূর থেকে আশীর্বাদ জানাবেন'
                          : 'Blessing from afar'}
                      </p>
                      {rsvpConfirmation.events.length > 0 && (
                        <p className="font-label text-label-sm text-gold-lt mt-1">
                          {rsvpConfirmation.events.join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleRsvpSubmit} className="space-y-gutter-lg">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="guestName"
                    className="block font-body text-body-md font-bold text-light-on-surface mb-gutter-xs"
                  >
                    <span className="lang-bn">অতিথির পূর্ণ নাম</span>{' '}
                    <span className="lang-en font-label">Full Name</span> *
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="যেমন: অনির্বাণ সেন / Anirban Sen"
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-gutter-md py-gutter-sm text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/30"
                  />
                </div>

                {/* Phone / Email */}
                <div>
                  <label
                    htmlFor="guestContact"
                    className="block font-body text-body-md font-bold text-light-on-surface mb-gutter-xs"
                  >
                    <span className="lang-bn">ফোন নম্বর বা ইমেল</span>{' '}
                    <span className="lang-en font-label">Phone or Email</span>
                  </label>
                  <input
                    id="guestContact"
                    type="text"
                    value={guestContact}
                    onChange={(e) => setGuestContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-gutter-md py-gutter-sm text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/30"
                  />
                </div>

                {/* Attending Radio Cards */}
                <div>
                  <span className="block font-body text-body-md font-bold text-light-on-surface mb-gutter-sm">
                    <span className="lang-bn">আপনি কি অনুষ্ঠানে উপস্থিত থাকছেন?</span>{' '}
                    <span className="lang-en font-label">Will you attend?</span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label
                      className={`flex items-center gap-gutter-sm p-gutter-md rounded-lg cursor-pointer transition-colors ${
                        attending === 'yes'
                          ? 'border-2 border-turmeric bg-ivory-2'
                          : 'border border-turmeric-deep bg-ivory'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={attending === 'yes'}
                        onChange={() => setAttending('yes')}
                        className="accent-[#5b2170]"
                      />
                      <span className="font-body text-body-md text-light-on-surface font-bold">
                        <span className="lang-bn block">হ্যাঁ, সপরিবারে আসব</span>
                        <span className="lang-en font-label text-label-sm block font-normal">
                          Joyfully Accepts
                        </span>
                      </span>
                    </label>
                    <label
                      className={`flex items-center gap-gutter-sm p-gutter-md rounded-lg cursor-pointer transition-colors ${
                        attending === 'no'
                          ? 'border-2 border-turmeric bg-ivory-2'
                          : 'border border-turmeric-deep bg-ivory'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={attending === 'no'}
                        onChange={() => setAttending('no')}
                        className="accent-[#a3172a]"
                      />
                      <span className="font-body text-body-md text-light-on-surface font-bold">
                        <span className="lang-bn block">দূর থেকে আশীর্বাদ জানাব</span>
                        <span className="lang-en font-label text-label-sm block font-normal">
                          Blessing from Afar
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Events Attending Checkboxes */}
                <div>
                  <span className="block font-body text-body-md font-bold text-light-on-surface mb-gutter-sm">
                    <span className="lang-bn">কোন কোন অনুষ্ঠানে যোগ দেবেন?</span>{' '}
                    <span className="lang-en font-label">Select Ceremonies</span>
                  </span>
                  <div className="space-y-gutter-sm">
                    {CEREMONY_OPTIONS.map((ev) => {
                      const checked = selectedEvents.includes(ev.value);
                      return (
                        <label
                          key={ev.value}
                          className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-ivory border border-turmeric/40 cursor-pointer hover:bg-ivory-2/70 transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={attending === 'no'}
                            onChange={() => toggleEvent(ev.value)}
                            className="rounded accent-[#5b2170]"
                          />
                          <span
                            className={`font-body text-body-md text-light-on-surface ${
                              ev.bold ? 'font-bold' : ''
                            } ${attending === 'no' ? 'opacity-50' : ''}`}
                          >
                            <span className="lang-bn">{ev.labelBn}</span>{' '}
                            <span className="lang-en font-label">{ev.labelEn}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Count Stepper */}
                <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-ivory-2 p-gutter-md rounded-lg border border-turmeric/40">
                  <span className="font-body text-body-md font-bold text-light-on-surface">
                    <span className="lang-bn">মোট অতিথি সংখ্যা</span>{' '}
                    <span className="lang-en font-label">Number of Guests</span>
                  </span>
                  <div className="inline-flex items-center gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      aria-label="Decrease guests"
                      className="w-10 h-10 rounded-full bg-paper border border-turmeric-deep text-light-on-surface font-bold hover:bg-turmeric hover:text-paper transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-headline text-headline-md text-light-secondary font-extrabold tabular-nums w-8 text-center">
                      {lang === 'bn' ? toBnDigits(guestCount) : guestCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                      aria-label="Increase guests"
                      className="w-10 h-10 rounded-full bg-paper border border-turmeric-deep text-light-on-surface font-bold hover:bg-turmeric hover:text-paper transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmittingRsvp}
                  className="w-full inline-flex flex-col sm:flex-row items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-gold-lt shadow-lg hover:bg-emerald-deep active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric disabled:opacity-50"
                >
                  <span className="inline-flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      send
                    </span>
                    <span className="lang-bn font-body text-body-md font-bold">
                      {isSubmittingRsvp ? 'সংরক্ষণ হচ্ছে...' : 'নিশ্চিত করুন'}
                    </span>
                  </span>
                  <span className="lang-en font-label text-label-sm uppercase tracking-wider">
                    {isSubmittingRsvp ? 'Saving...' : 'Confirm RSVP'}
                  </span>
                </button>
              </form>
            </div>

            {/* RIGHT: GUEST WISHES & BLESSINGS WALL (5 cols) */}
            <div className="lg:col-span-5 space-y-gutter-lg">
              <div className="bg-emerald-deep text-paper border-2 border-turmeric rounded-xl p-gutter-lg shadow-xl">
                <h2 className="font-headline text-headline-md text-gold-lt font-bold mb-gutter-xs">
                  <span className="lang-bn block">আশীর্বাদ ও শুভেচ্ছা লিখুন</span>
                  <span className="lang-en font-title italic text-title-lg text-paper block">
                    Leave a Blessing for the Couple
                  </span>
                </h2>
                <form onSubmit={handleWishSubmit} className="space-y-gutter-md mt-gutter-md">
                  <input
                    id="wishAuthor"
                    type="text"
                    required
                    value={wishAuthor}
                    onChange={(e) => setWishAuthor(e.target.value)}
                    placeholder="আপনার নাম ও শহর / Your Name & City"
                    className="w-full rounded-lg border border-turmeric bg-emerald-ink px-gutter-md py-gutter-sm text-paper placeholder:text-gold-lt/60 font-body text-body-md focus:border-gold-lt focus:outline-none focus:ring-2 focus:ring-gold-lt/40"
                  />
                  <textarea
                    id="wishMessage"
                    rows={3}
                    required
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    placeholder="নবদম্পতির জন্য আপনার শুভেচ্ছা বার্তা লিখুন..."
                    className="w-full rounded-lg border border-turmeric bg-emerald-ink px-gutter-md py-gutter-sm text-paper placeholder:text-gold-lt/60 font-body text-body-md focus:border-gold-lt focus:outline-none focus:ring-2 focus:ring-gold-lt/40"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingWish}
                    className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-turmeric text-emerald-ink font-body text-body-md font-bold hover:bg-gold-lt transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      auto_awesome
                    </span>
                    <span className="lang-bn">
                      {isSubmittingWish ? 'পাঠানো হচ্ছে...' : 'শুভেচ্ছা পাঠান'}
                    </span>{' '}
                    <span className="lang-en font-label">
                      {isSubmittingWish ? 'Posting...' : 'Post Blessing'}
                    </span>
                  </button>
                </form>
              </div>

              <div className="space-y-gutter-md">
                {wishes.map((wish) => (
                  <article
                    key={wish.id}
                    className="bg-paper border border-turmeric-deep rounded-xl p-gutter-lg shadow-md"
                  >
                    {wish.messageCustom ? (
                      <p className="font-body text-body-md text-light-on-surface italic">
                        {wish.messageCustom}
                      </p>
                    ) : (
                      <p className="font-body text-body-md text-light-on-surface italic">
                        <span className="lang-bn block">{wish.messageBn}</span>
                        <span className="lang-en font-title text-body-lg text-light-on-surface-variant block">
                          {wish.messageEn}
                        </span>
                      </p>
                    )}
                    <p
                      className={`font-label text-label-sm font-bold mt-gutter-sm ${
                        wish.accent === 'primary'
                          ? 'text-light-primary'
                          : 'text-light-secondary'
                      }`}
                    >
                      — {wish.author}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-emerald-ink text-gold-lt py-gutter-lg px-page-margin text-center border-t-4 border-turmeric">
        <p className="font-title text-title-lg">
          <span className="lang-bn">শুভ পরিণয় · </span>Shubho Porinoy · Abhijit &amp; Pragati ·
          01–02 March 2027
        </p>
      </footer>
    </div>
  );
};
