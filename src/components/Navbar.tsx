import React from 'react';
import type { LangMode, PageView } from '../data/weddingData';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView) => void;
  lang: LangMode;
  onLangChange: (lang: LangMode) => void;
  curtainOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  lang,
  onLangChange,
  curtainOpen,
}) => {
  const navItems: { view: PageView; labelBn: string; labelEn: string }[] = [
    { view: 'invitation', labelBn: 'আমন্ত্রণপত্র', labelEn: 'Invitation' },
    { view: 'schedule', labelBn: 'সময়সূচি', labelEn: 'Schedule' },
    { view: 'story', labelBn: 'আমাদের গল্প', labelEn: 'Our Story' },
    { view: 'rsvp', labelBn: 'উপস্থিতি ও শুভেচ্ছা', labelEn: 'RSVP & Wishes' },
  ];

  // On the main Invitation view, keep the exact Stitch floating language bar + subtle quick-nav pill bar once curtain opens
  if (activeView === 'invitation') {
    return (
      <>
        {curtainOpen && (
          <nav
            aria-label="Page Navigation"
            className="fixed top-4 left-4 z-[60] hidden md:inline-flex items-center gap-1 rounded-full bg-emerald-ink/90 border border-turmeric/70 px-2 py-1 shadow-xl backdrop-blur-sm"
          >
            {navItems.map((item) => {
              const isActive = item.view === 'invitation';
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigate(item.view)}
                  className={`px-3 py-1 rounded-full text-label-sm font-label transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-turmeric text-emerald-ink font-bold'
                      : 'text-gold-lt hover:text-paper hover:bg-emerald-deep/70'
                  }`}
                >
                  <span className="lang-bn">{item.labelBn}</span>
                  <span className="lang-en">{item.labelEn}</span>
                </button>
              );
            })}
          </nav>
        )}

        {curtainOpen && (
          <nav
            id="langModeBar"
            aria-label="Language Switcher"
            className="fixed top-4 right-4 z-[60] inline-flex items-center rounded-full bg-emerald-deep/95 border border-turmeric p-1 shadow-xl"
          >
            <button
              type="button"
              onClick={() => onLangChange(lang === 'bn' ? 'en' : 'bn')}
              aria-label="Toggle language between Bengali and English"
              className="px-3.5 py-1 rounded-full bg-turmeric text-emerald-ink font-bold text-label-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow"
            >
              <span className={lang === 'bn' ? 'underline underline-offset-2' : 'opacity-75'}>ব</span>
              <span>/</span>
              <span className={lang === 'en' ? 'underline underline-offset-2' : 'opacity-75'}>E</span>
            </button>
          </nav>
        )}
      </>
    );
  }

  // On Schedule, Our Story, and RSVP & Wishes views, use the exact Stitch sticky emerald-ink header
  return (
    <header className="sticky top-0 z-40 bg-emerald-ink text-paper border-b-2 border-turmeric shadow-lg">
      <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('invitation')}
          className="inline-flex items-center gap-gutter-xs text-gold-lt hover:text-paper transition-colors font-body text-body-md font-bold cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            arrow_back
          </span>
          <span className="lang-bn">মূল আমন্ত্রণপত্র</span>
          <span className="lang-en font-label uppercase tracking-wider text-label-sm">
            Main Invitation
          </span>
        </button>

        <nav aria-label="Wedding Sections" className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('invitation')}
            className="font-label text-label-sm text-paper/85 hover:text-gold-lt transition-colors cursor-pointer"
          >
            <span className="lang-bn">আমন্ত্রণ</span>
            <span className="lang-en">Invitation</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('schedule')}
            className={`font-label text-label-sm transition-colors cursor-pointer ${
              activeView === 'schedule'
                ? 'text-gold-lt font-bold underline underline-offset-4'
                : 'text-paper/85 hover:text-gold-lt'
            }`}
          >
            <span className="lang-bn">সময়সূচি</span>
            <span className="lang-en">Schedule</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className={`font-label text-label-sm transition-colors cursor-pointer ${
              activeView === 'story'
                ? 'text-gold-lt font-bold underline underline-offset-4'
                : 'text-paper/85 hover:text-gold-lt'
            }`}
          >
            <span className="lang-bn">আমাদের গল্প</span>
            <span className="lang-en">Our Story</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rsvp')}
            className={`font-label text-label-sm transition-colors cursor-pointer ${
              activeView === 'rsvp'
                ? 'text-gold-lt font-bold underline underline-offset-4'
                : 'text-paper/85 hover:text-gold-lt'
            }`}
          >
            <span className="lang-bn">উপস্থিতি ও শুভেচ্ছা</span>
            <span className="lang-en">RSVP &amp; Wishes</span>
          </button>

          <button
            type="button"
            onClick={() => onLangChange(lang === 'bn' ? 'en' : 'bn')}
            aria-label="Toggle language between Bengali and English"
            className="px-3 py-1 rounded-full bg-turmeric text-emerald-ink font-bold text-label-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow ml-1"
          >
            <span className={lang === 'bn' ? 'underline underline-offset-2' : 'opacity-75'}>ব</span>
            <span>/</span>
            <span className={lang === 'en' ? 'underline underline-offset-2' : 'opacity-75'}>E</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
