import React, { useEffect, useState } from 'react';
import { MAPS_URLS, PageView } from '../data/weddingData';

interface EventScheduleViewProps {
  onNavigate: (view: PageView) => void;
}

type DayFilter = 'all' | 'day1' | 'day2';

export const EventScheduleView: React.FC<EventScheduleViewProps> = ({ onNavigate }) => {
  const [dayFilter, setDayFilter] = useState<DayFilter>('all');
  const [visibleSet, setVisibleSet] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.milestone-item');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-milestone-id');
            if (id) {
              setVisibleSet((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dayFilter]);

  const showDay1 = dayFilter === 'all' || dayFilter === 'day1';
  const showDay2 = dayFilter === 'all' || dayFilter === 'day2';

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* HERO HEADER */}
        <section className="relative bg-emerald-deep text-paper py-gutter-xl px-page-margin overflow-hidden border-b-4 border-turmeric">
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
            <defs>
              <pattern id="damaskPatternSched" width="60" height="60" patternUnits="userSpaceOnUse">
                <path
                  d="M30 6 C38 18 54 18 54 30 C54 42 38 42 30 54 C22 42 6 42 6 30 C6 18 22 18 30 6 Z"
                  fill="none"
                  stroke="#f2d27a"
                  strokeWidth="1.2"
                />
                <circle cx="30" cy="30" r="4" fill="#d99a0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#damaskPatternSched)" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <p className="font-headline text-headline-md text-gold-lt mb-gutter-xs">
              <span className="lang-bn">অনুষ্ঠানের পূর্ণাঙ্গ বিবরণ</span>
              <span className="lang-en font-title italic text-title-lg">Wedding Celebrations</span>
            </p>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-paper font-bold mb-gutter-md">
              <span className="lang-bn block">শুভ পরিণয় · সময়সূচি</span>
              <span className="lang-en font-title italic text-gold-lt block">
                Event Schedule &amp; Details
              </span>
            </h1>

            <div className="inline-flex flex-wrap justify-center gap-gutter-sm mt-gutter-sm">
              <button
                type="button"
                onClick={() => setDayFilter('all')}
                className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                  dayFilter === 'all'
                    ? 'bg-turmeric text-emerald-ink border-gold-lt'
                    : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                }`}
              >
                <span className="lang-bn">সব অনুষ্ঠান</span>
                <span className="lang-en font-label">All Events</span>
              </button>
              <button
                type="button"
                onClick={() => setDayFilter('day1')}
                className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                  dayFilter === 'day1'
                    ? 'bg-turmeric text-emerald-ink border-gold-lt'
                    : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                }`}
              >
                <span className="lang-bn">১ মার্চ (বিবাহ)</span>
                <span className="lang-en font-label">1st March · Wedding</span>
              </button>
              <button
                type="button"
                onClick={() => setDayFilter('day2')}
                className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                  dayFilter === 'day2'
                    ? 'bg-turmeric text-emerald-ink border-gold-lt'
                    : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                }`}
              >
                <span className="lang-bn">২ মার্চ (বৌভাত)</span>
                <span className="lang-en font-label">2nd March · Reception</span>
              </button>
            </div>
          </div>
        </section>

        {/* DETAILED EVENT TIMELINE */}
        <section className="py-section px-page-margin bg-ivory">
          <div className="relative z-10 max-w-4xl mx-auto">
            <div id="scheduleTimeline" className="relative">
              <div
                className="timeline-rail absolute left-5 md:left-6 top-6 bottom-6 w-0.5 bg-turmeric/40 pointer-events-none"
                aria-hidden="true"
              />

              {/* CEREMONY 1: GAYE HOLUD */}
              {showDay1 && (
                <div
                  data-milestone-id="m1"
                  className={`milestone-item relative pl-14 md:pl-16 pb-gutter-xl ${
                    visibleSet['m1'] ? 'is-visible' : ''
                  }`}
                >
                  <div
                    className="milestone-dot absolute left-0 md:left-1 top-6 w-10 h-10 rounded-full bg-light-primary text-gold-lt border-2 border-turmeric shadow-md flex items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-md">wb_sunny</span>
                  </div>

                  <article className="event-card bg-turmeric border-2 border-turmeric-deep rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-md border-b border-emerald-ink/20 pb-gutter-md mb-gutter-md">
                      <div>
                        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-paper text-sindoor-deep border border-sindoor-deep/30 font-body text-label-sm font-bold mb-gutter-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            wb_sunny
                          </span>
                          <span className="lang-bn">১ মার্চ, ২০২৭ · সকাল ১০:০০</span>
                          <span className="lang-en font-label">1st March 2027 · 10:00 AM</span>
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile text-emerald-ink font-bold">
                          <span className="lang-bn block">গাত্রহরিদ্রা ও তত্ত্ব</span>
                          <span className="lang-en font-title italic text-title-lg text-sindoor-deep block">
                            Gaye Holud (Haldi Ceremony)
                          </span>
                        </h2>
                      </div>
                      <svg viewBox="0 0 64 48" className="w-16 h-12 shrink-0" fill="none" aria-hidden="true">
                        <path
                          d="M12 24 H52 C50 38 40 44 32 44 C24 44 14 38 12 24 Z"
                          fill="#a87200"
                          stroke="#3e134f"
                          strokeWidth="2"
                        />
                        <path d="M18 24 C22 14 42 14 46 24 Z" fill="#fffaf0" />
                        <path d="M36 16 C40 6 52 6 54 14 C48 18 42 18 36 16 Z" fill="#5b2170" />
                      </svg>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                      <div className="md:col-span-2 space-y-gutter-sm">
                        <p className="font-body text-body-md text-emerald-ink font-medium">
                          <span className="lang-bn block">
                            বরের বাড়ি থেকে আসা হলুদ ও তত্ত্বের ডালার সাথে কনে ও বরের মঙ্গল স্নান এবং
                            হলুদ ছোঁয়ানো।
                          </span>
                          <span className="lang-en font-title text-body-lg text-emerald-ink block">
                            Auspicious turmeric blessing with ceremonial Tatta gifts, conch shells,
                            and traditional Uludhwani before the wedding bath.
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-paper text-emerald-deep font-body text-label-sm font-semibold border border-turmeric-deep/40">
                            <span className="lang-bn">তত্ত্ব দর্শন</span>{' '}
                            <span className="lang-en font-label">Tatta Ritual</span>
                          </span>
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-paper text-emerald-deep font-body text-label-sm font-semibold border border-turmeric-deep/40">
                            <span className="lang-bn">মঙ্গল স্নান</span>{' '}
                            <span className="lang-en font-label">Mangal Snan</span>
                          </span>
                        </div>
                      </div>
                      <div className="bg-ivory-2 rounded-lg p-gutter-md border border-turmeric/40 space-y-gutter-xs">
                        <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                          Attire &amp; Venue
                        </p>
                        <p className="font-body text-label-sm text-light-on-surface font-bold">
                          <span className="lang-bn">পোশাক: বাসন্তী বা হলুদ রঙের শাড়ি ও পাঞ্জাবি</span>
                          <span className="lang-en font-title block font-normal">
                            Turmeric Yellow / Basanti Cotton &amp; Silk
                          </span>
                        </p>
                        <p className="font-body text-label-sm text-light-primary">
                          <span className="lang-bn">
                            স্থান: নিজ নিজ বাসভবন (বাথুয়াড়ী ও মহম্মদপুর)
                          </span>
                          <span className="lang-en font-label block">
                            Residences at Bathuari &amp; Mohammadpur
                          </span>
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              )}

              {/* CEREMONY 2: SHUBHO BIBAHO */}
              {showDay1 && (
                <div
                  data-milestone-id="m2"
                  className={`milestone-item relative pl-14 md:pl-16 pb-gutter-xl ${
                    visibleSet['m2'] ? 'is-visible' : ''
                  }`}
                >
                  <div
                    className="milestone-dot absolute left-0 md:left-1 top-6 w-10 h-10 rounded-full bg-light-secondary text-gold-lt border-2 border-gold-lt shadow-lg flex items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-md">favorite</span>
                  </div>

                  <article className="event-card bg-paper border-4 border-turmeric rounded-xl p-gutter-lg sm:p-gutter-xl shadow-2xl">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-md border-b border-turmeric/40 pb-gutter-md mb-gutter-md">
                      <div>
                        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary border border-gold-lt font-body text-label-sm font-bold mb-gutter-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            favorite
                          </span>
                          <span className="lang-bn">১ মার্চ, ২০২৭ · সন্ধ্যা ৭:০০ (মূল অনুষ্ঠান)</span>
                          <span className="lang-en font-label">
                            1st March 2027 · 7:00 PM · Main Ceremony
                          </span>
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile text-light-secondary font-extrabold">
                          <span className="lang-bn block">শুভ বিবাহ ও শুভদৃষ্টি</span>
                          <span className="lang-en font-title italic text-title-lg text-light-primary block">
                            Shubho Bibaho &amp; Shubhodrishti (The Wedding)
                          </span>
                        </h2>
                      </div>
                      <svg viewBox="0 0 96 54" className="w-24 h-14 shrink-0" fill="none" aria-hidden="true">
                        <path
                          d="M12 44 L26 10 L40 44 Z"
                          fill="#fffaf0"
                          stroke="#d99a0b"
                          strokeWidth="2"
                        />
                        <ellipse
                          cx="26"
                          cy="45"
                          rx="16"
                          ry="4"
                          fill="#f2d27a"
                          stroke="#a87200"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="54"
                          y="28"
                          width="28"
                          height="16"
                          rx="4"
                          fill="#a3172a"
                          stroke="#f2d27a"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M51 28 C51 16 85 16 85 28 Z"
                          fill="#d99a0b"
                          stroke="#7a0f1d"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                      <div className="md:col-span-2 space-y-gutter-sm">
                        <p className="font-body text-body-md text-light-on-surface">
                          <span className="lang-bn block">
                            বর বরণ, সাত পাক, শুভদৃষ্টি, মালাবদল এবং বৈদিক মন্ত্রোচ্চারণের মধ্য দিয়ে
                            সিঁদুরদান ও প্রীতিভোজ।
                          </span>
                          <span className="lang-en font-title text-body-lg text-light-on-surface-variant block">
                            Welcoming the groom (Bor Boron), seven sacred circles (Saat Paak), first
                            auspicious glance (Shubhodrishti), exchange of garlands, and Sindoor
                            Daan.
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-ivory-2 text-light-secondary font-body text-label-sm font-bold border border-turmeric">
                            <span className="lang-bn">বর বরণ · ৭:০০ সন্ধ্যা</span>{' '}
                            <span className="lang-en font-label">Bor Boron 7:00 PM</span>
                          </span>
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-ivory-2 text-light-secondary font-body text-label-sm font-bold border border-turmeric">
                            <span className="lang-bn">শুভদৃষ্টি ও মালাবদল</span>{' '}
                            <span className="lang-en font-label">Shubhodrishti &amp; Mala Bodol</span>
                          </span>
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-ivory-2 text-light-secondary font-body text-label-sm font-bold border border-turmeric">
                            <span className="lang-bn">সিঁদুরদান</span>{' '}
                            <span className="lang-en font-label">Sindoor Daan</span>
                          </span>
                        </div>
                      </div>
                      <div className="bg-ivory-2 rounded-lg p-gutter-md border border-turmeric space-y-gutter-sm">
                        <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                          Attire &amp; Venue
                        </p>
                        <p className="font-body text-label-sm text-light-on-surface font-bold">
                          <span className="lang-bn">পোশাক: বেনারসি শাড়ি, ধুতি-পাঞ্জাবি</span>
                          <span className="lang-en font-title block font-normal">
                            Traditional Bengali Silk · Banarasi &amp; Dhoti-Panjabi
                          </span>
                        </p>
                        <p className="font-body text-label-sm text-light-primary font-bold">
                          <span className="lang-bn">পাল ভবন, বাথুয়াড়ী, পূর্ব মেদিনীপুর</span>
                          <span className="lang-en font-label block font-normal">
                            Pal Bhavan, Bathuari, Purba Medinipur
                          </span>
                        </p>
                        <a
                          href={MAPS_URLS.wedding}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-emerald-deep transition-colors"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            location_on
                          </span>
                          <span>PP Mam Wedding · Map</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </div>
              )}

              {/* CEREMONY 3: BOUBHAT */}
              {showDay2 && (
                <div
                  data-milestone-id="m3"
                  className={`milestone-item relative pl-14 md:pl-16 ${
                    visibleSet['m3'] ? 'is-visible' : ''
                  }`}
                >
                  <div
                    className="milestone-dot absolute left-0 md:left-1 top-6 w-10 h-10 rounded-full bg-light-primary text-gold-lt border-2 border-turmeric shadow-md flex items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-body-md">restaurant</span>
                  </div>

                  <article className="event-card bg-paper border-2 border-turmeric-deep rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-md border-b border-turmeric/30 pb-gutter-md mb-gutter-md">
                      <div>
                        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-ivory-2 text-light-primary border border-turmeric font-body text-label-sm font-bold mb-gutter-sm">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            restaurant
                          </span>
                          <span className="lang-bn">২ মার্চ, ২০২৭ · দুপুর ১২:০০</span>
                          <span className="lang-en font-label">2nd March 2027 · 12:00 PM</span>
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile text-light-primary font-bold">
                          <span className="lang-bn block">বৌভাত ও প্রীতিভোজ</span>
                          <span className="lang-en font-title italic text-title-lg text-light-secondary block">
                            Boubhat &amp; Wedding Reception
                          </span>
                        </h2>
                      </div>
                      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" fill="none" aria-hidden="true">
                        <path
                          d="M22 22 C16 12 24 6 32 16 C40 6 48 12 42 22"
                          fill="#5b2170"
                          stroke="#f2d27a"
                          strokeWidth="1.2"
                        />
                        <circle cx="32" cy="20" r="7" fill="#6b5636" />
                        <ellipse
                          cx="32"
                          cy="42"
                          rx="15"
                          ry="14"
                          fill="#d99a0b"
                          stroke="#a87200"
                          strokeWidth="2"
                        />
                        <circle cx="32" cy="42" r="4" fill="#a3172a" />
                      </svg>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                      <div className="md:col-span-2 space-y-gutter-sm">
                        <p className="font-body text-body-md text-light-on-surface">
                          <span className="lang-bn block">
                            নববধূকে ঘরে বরণ, ভাত-কাপড়ের অনুষ্ঠান, গুরুজনদের আশীর্বাদ এবং মহম্মদপুরের
                            বাড়িতে সাদর প্রীতিভোজ।
                          </span>
                          <span className="lang-en font-title text-body-lg text-light-on-surface-variant block">
                            Welcoming the bride to her new home with the traditional Bhat-Kapor vow,
                            elders’ blessings (Ashirbad), and a grand Bengali feast.
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-ivory-2 text-light-on-surface font-body text-label-sm border border-turmeric/40">
                            <span className="lang-bn">ভাত-কাপড়</span>{' '}
                            <span className="lang-en font-label">Bhat-Kapor</span>
                          </span>
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-ivory-2 text-light-on-surface font-body text-label-sm border border-turmeric/40">
                            <span className="lang-bn">আশীর্বাদ</span>{' '}
                            <span className="lang-en font-label">Ashirbad</span>
                          </span>
                          <span className="px-gutter-md py-gutter-xs rounded-md bg-ivory-2 text-light-on-surface font-body text-label-sm border border-turmeric/40">
                            <span className="lang-bn">প্রীতিভোজ</span>{' '}
                            <span className="lang-en font-label">Reception Feast</span>
                          </span>
                        </div>
                      </div>
                      <div className="bg-ivory-2 rounded-lg p-gutter-md border border-turmeric/40 space-y-gutter-sm">
                        <p className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                          Attire &amp; Venue
                        </p>
                        <p className="font-body text-label-sm text-light-on-surface font-bold">
                          <span className="lang-bn">পোশাক: উৎসবের সিল্ক শাড়ি ও পাঞ্জাবি</span>
                          <span className="lang-en font-title block font-normal">
                            Festive Ethnic · Silk Saree &amp; Kurta
                          </span>
                        </p>
                        <p className="font-body text-label-sm text-light-secondary font-bold">
                          <span className="lang-bn">মাইতি ভবন, মহম্মদপুর, পূর্ব মেদিনীপুর</span>
                          <span className="lang-en font-label block font-normal">
                            Maity Bhavan, Mohammadpur, Purba Medinipur
                          </span>
                        </p>
                        <a
                          href={MAPS_URLS.reception}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm hover:bg-sindoor-deep transition-colors"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            location_on
                          </span>
                          <span>Reception · Map</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </div>
              )}
            </div>

            {/* CTA TO RSVP SCREEN */}
            <div className="text-center pt-gutter-xl">
              <button
                type="button"
                onClick={() => onNavigate('rsvp')}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-gold-lt shadow-xl hover:bg-emerald-deep transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  mail
                </span>
                <span className="lang-bn font-body text-body-lg font-bold">
                  উপস্থিতি ও শুভেচ্ছা জানান
                </span>
                <span className="lang-en font-label text-label-lg uppercase tracking-wider">
                  Confirm RSVP &amp; Wishes
                </span>
              </button>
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
