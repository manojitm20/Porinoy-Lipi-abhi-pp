import React, { useEffect, useState } from 'react';
import { LangMode, PageView, STORY_ITEMS, toBnDigits } from '../data/weddingData';
import { SafeImage } from './SafeImage';

interface StoryGalleryViewProps {
  lang: LangMode;
  onNavigate: (view: PageView) => void;
}

type ChapterFilter = 'all' | 'early' | 'celebration';

export const StoryGalleryView: React.FC<StoryGalleryViewProps> = ({ lang, onNavigate }) => {
  const [filter, setFilter] = useState<ChapterFilter>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems = STORY_ITEMS.filter(
    (item) => filter === 'all' || item.chapter === filter
  );

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % STORY_ITEMS.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + STORY_ITEMS.length) % STORY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx]);

  const activeStory = lightboxIdx !== null ? STORY_ITEMS[lightboxIdx] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* HERO HEADER */}
        <section className="relative bg-emerald-deep text-paper py-gutter-xl px-page-margin overflow-hidden border-b-4 border-turmeric">
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
            <defs>
              <pattern id="damaskPatternStory" width="60" height="60" patternUnits="userSpaceOnUse">
                <path
                  d="M30 6 C38 18 54 18 54 30 C54 42 38 42 30 54 C22 42 6 42 6 30 C6 18 22 18 30 6 Z"
                  fill="none"
                  stroke="#f2d27a"
                  strokeWidth="1.2"
                />
                <circle cx="30" cy="30" r="4" fill="#d99a0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#damaskPatternStory)" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <p className="font-headline text-headline-md text-gold-lt mb-gutter-xs">
              <span className="lang-bn">স্মৃতির অ্যালবাম</span>
              <span className="lang-en font-title italic text-title-lg">Memories &amp; Milestones</span>
            </p>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-paper font-bold mb-gutter-md">
              <span className="lang-bn block">আমাদের গল্প</span>
              <span className="lang-en font-title italic text-gold-lt block">
                Our Story · Polaroid Keepsakes
              </span>
            </h1>
            <p className="font-body text-body-md text-paper/90 max-w-2xl mx-auto mb-gutter-lg">
              <span className="lang-bn block">
                প্রথম আলাপ থেকে শুরু করে শুভ পরিণয় পর্যন্ত অভিজিৎ ও প্রগতির পথচলার কিছু প্রিয় মুহূর্ত।
              </span>
              <span className="lang-en font-title text-body-lg text-paper/90 block">
                Six treasured chapters from Abhijit &amp; Pragati’s journey—tap any Polaroid to
                view up close.
              </span>
            </p>

            {/* Chapter Filter Tabs */}
            <div role="tablist" aria-label="Story Chapters" className="inline-flex flex-wrap justify-center gap-gutter-sm">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                  filter === 'all'
                    ? 'bg-turmeric text-emerald-ink border-gold-lt'
                    : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                }`}
              >
                <span className="lang-bn">সব মুহূর্ত (৬)</span>
                <span className="lang-en font-label">All Moments (6)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'early'}
                onClick={() => setFilter('early')}
                className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                  filter === 'early'
                    ? 'bg-turmeric text-emerald-ink border-gold-lt'
                    : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                }`}
              >
                <span className="lang-bn">প্রথম দিনের স্মৃতি</span>
                <span className="lang-en font-label">Early Chapters</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'celebration'}
                onClick={() => setFilter('celebration')}
                className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                  filter === 'celebration'
                    ? 'bg-turmeric text-emerald-ink border-gold-lt'
                    : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                }`}
              >
                <span className="lang-bn">উৎসব ও আশীর্বাদ</span>
                <span className="lang-en font-label">Festivals &amp; Ashirbad</span>
              </button>
            </div>
          </div>
        </section>

        {/* POLAROID GALLERY GRID */}
        <section className="py-section px-page-margin bg-ivory">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
              {visibleItems.map((story) => (
                <article key={story.id} className="polaroid-card flex">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(story.id)}
                    className={`story-trigger group w-full h-full flex flex-col text-left bg-paper border-2 ${
                      story.id === 5 ? 'border-turmeric' : 'border-turmeric-deep'
                    } rounded-md p-gutter-md pb-gutter-lg shadow-xl ${
                      story.tiltClass
                    } hover:rotate-0 transition-transform duration-reveal-enter cursor-pointer focus:outline-none focus:ring-2 focus:ring-turmeric`}
                  >
                    <div
                      className="w-full flex justify-center -mt-gutter-lg mb-gutter-sm"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-5 rounded-sm bg-gold-lt/90 border border-turmeric-deep shadow-sm">
                        <span className={`w-2 h-2 rounded-full ${story.pinColorClass}`} />
                      </span>
                    </div>
                    <div className="w-full aspect-square overflow-hidden rounded-sm border border-turmeric/40 bg-ivory-2 mb-gutter-md">
                      <SafeImage
                        src={story.image}
                        alt={story.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-reveal-enter"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between gap-gutter-xs">
                      <div>
                        <p className="font-label text-label-sm text-light-secondary font-bold uppercase tracking-wider mb-gutter-xs">
                          <span className="lang-bn">{story.metaBn}</span>
                          <span className="lang-en">{story.metaEn}</span>
                        </p>
                        <h2 className="font-headline text-headline-md text-light-primary leading-snug">
                          <span className="lang-bn block">{story.titleBn}</span>
                          <span className="lang-en font-title text-title-lg block">
                            {story.titleEn}
                          </span>
                        </h2>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        <span className="lang-bn block">{story.descBn}</span>
                        <span className="lang-en block">{story.descEn}</span>
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>

            {/* Bottom Navigation CTAs */}
            <div className="mt-section pt-gutter-lg border-t border-turmeric/40 flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('schedule')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-paper border-2 border-gold-lt shadow-lg hover:bg-emerald-deep transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  calendar_month
                </span>
                <span className="lang-bn font-body text-body-md font-bold">
                  অনুষ্ঠানের সময়সূচি দেখুন
                </span>
                <span className="lang-en font-label text-label-lg uppercase tracking-wider">
                  View Event Schedule
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rsvp')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-secondary text-paper border-2 border-gold-lt shadow-lg hover:bg-sindoor-deep transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  favorite
                </span>
                <span className="lang-bn font-body text-body-md font-bold">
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

      {/* POLAROID LIGHTBOX MODAL */}
      {activeStory && (
        <div
          id="storyLightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'bn' ? activeStory.titleBn : activeStory.titleEn}
          className="fixed inset-0 z-50 bg-emerald-ink/90 flex items-center justify-center p-gutter-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="relative w-full max-w-2xl bg-paper border-4 border-turmeric rounded-xl p-gutter-lg shadow-2xl">
            <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
              <p className="font-label text-label-sm text-light-secondary font-bold uppercase tracking-wider">
                {lang === 'bn' ? activeStory.metaBn : activeStory.metaEn}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close Polaroid viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory-2 text-light-on-surface border border-turmeric-deep hover:bg-turmeric hover:text-emerald-ink transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="w-full aspect-square max-h-96 overflow-hidden rounded-md border-2 border-turmeric/50 bg-ivory-2 mb-gutter-md">
              <SafeImage
                src={activeStory.image}
                alt={activeStory.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="font-headline text-headline-lg-mobile text-light-primary mb-gutter-xs">
              {lang === 'bn' ? activeStory.titleBn : activeStory.titleEn}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">
              {lang === 'bn' ? activeStory.descBn : activeStory.descEn}
            </p>

            <div className="flex items-center justify-between gap-gutter-md border-t border-turmeric/30 pt-gutter-md">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + STORY_ITEMS.length) % STORY_ITEMS.length
                  )
                }
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-ivory-2 text-light-on-surface border border-turmeric-deep font-label text-label-sm hover:bg-turmeric hover:text-emerald-ink transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_back
                </span>
                <span className="lang-bn">আগের ছবি</span>
                <span className="lang-en">Previous</span>
              </button>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {lang === 'bn'
                  ? `${toBnDigits(activeStory.id + 1)} / ${toBnDigits(STORY_ITEMS.length)}`
                  : `${activeStory.id + 1} / ${STORY_ITEMS.length}`}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % STORY_ITEMS.length
                  )
                }
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-paper border border-gold-lt font-label text-label-sm hover:bg-emerald-deep transition-colors cursor-pointer"
              >
                <span className="lang-bn">পরের ছবি</span>
                <span className="lang-en">Next</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-emerald-ink text-gold-lt py-gutter-lg px-page-margin text-center border-t-4 border-turmeric">
        <p className="font-title text-title-lg">
          <span className="lang-bn">শুভ পরিণয় · </span>Shubho Porinoy · Abhijit &amp; Pragati ·
          01–02 March 2027
        </p>
      </footer>
    </div>
  );
};
