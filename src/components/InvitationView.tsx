import React, { useEffect, useRef, useState } from 'react';
import {
  IMAGES,
  LangMode,
  MAPS_URLS,
  PageView,
  toBnDigits,
} from '../data/weddingData';
import { SafeImage } from './SafeImage';

interface InvitationViewProps {
  lang: LangMode;
  curtainOpen: boolean;
  onOpenCurtain: () => void;
  onNavigate: (view: PageView) => void;
}

const WEDDING_TARGET_MS = new Date('2027-03-01T19:00:00+05:30').getTime();

export const InvitationView: React.FC<InvitationViewProps> = ({
  lang,
  curtainOpen,
  onOpenCurtain,
  onNavigate,
}) => {
  const [curtainDismissed, setCurtainDismissed] = useState(curtainOpen);
  const [letterOpen, setLetterOpen] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  const heroBgRef = useRef<HTMLImageElement | null>(null);
  const heroPurpleTintRef = useRef<HTMLDivElement | null>(null);
  const heroFrostRef = useRef<HTMLDivElement | null>(null);
  const heroCalligraphyRef = useRef<HTMLDivElement | null>(null);
  const eventsSectionRef = useRef<HTMLElement | null>(null);
  const [eventsRevealed, setEventsRevealed] = useState(false);

  // Sync curtain dismissal after transition ends
  useEffect(() => {
    if (curtainOpen && !curtainDismissed) {
      const t = window.setTimeout(() => setCurtainDismissed(true), 1250);
      return () => window.clearTimeout(t);
    }
  }, [curtainOpen, curtainDismissed]);

  // Observer for automatic sequential reveal of events timeline cards when scrolling downwards
  useEffect(() => {
    const el = eventsSectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setEventsRevealed(true);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Live countdown to 1st March 2027 7:00 PM IST
  useEffect(() => {
    const updateClock = () => {
      const diff = Math.max(0, WEDDING_TARGET_MS - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setCountdown({ days, hours, mins, secs });
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-reactive hero tint, fading of names calligraphy on upper scroll, and rotating alpona motifs
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      const ratio = Math.min(1, Math.max(0, scrollY / (window.innerHeight * 0.75)));
      if (heroPurpleTintRef.current) {
        heroPurpleTintRef.current.style.opacity = String((ratio * 0.78).toFixed(3));
      }
      if (heroFrostRef.current) {
        heroFrostRef.current.style.opacity = String((1 - ratio * 0.65).toFixed(3));
      }
      if (heroBgRef.current) {
        const b = (1.45 - ratio * 0.55).toFixed(3);
        heroBgRef.current.style.filter = `brightness(${b}) contrast(0.95) saturate(1.05)`;
      }

      // Smoothly fade out "শুভ পরিণয় · অভিজিৎ ও প্রগতি" calligraphy when scrolling toward the upper edge
      if (heroCalligraphyRef.current) {
        const fade = Math.max(0, Math.min(1, 1 - scrollY / 240));
        const yShift = -Math.min(48, scrollY * 0.22);
        heroCalligraphyRef.current.style.opacity = String(fade.toFixed(3));
        heroCalligraphyRef.current.style.transform = `translateY(${yShift.toFixed(1)}px)`;
      }

      const alponas = document.querySelectorAll<SVGElement>('.scroll-alpona');
      alponas.forEach((svg) => {
        const dir = Number(svg.dataset.rotateDir || '1');
        const angle = (scrollY * 0.08 * dir) % 360;
        svg.style.transform = `rotate(${angle}deg)`;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');
  const fmt = (n: number, minPad = true) => {
    const raw = minPad ? pad(n) : String(n);
    return lang === 'bn' ? toBnDigits(raw) : raw;
  };

  return (
    <>
      {/* 1. FULL-SCREEN VELVET CURTAIN COVER */}
      {!curtainDismissed && (
        <div
          id="curtainOverlay"
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
            curtainOpen ? 'curtains-open' : ''
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="শুভ পরিণয় পর্দা"
        >
          <div className="curtain-panel curtain-left absolute inset-y-0 left-0 w-1/2 velvet-pleats border-r-4 border-turmeric shadow-2xl">
            <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-b from-turmeric to-turmeric-deep border-t border-gold-lt" />
          </div>
          <div className="curtain-panel curtain-right absolute inset-y-0 right-0 w-1/2 velvet-pleats border-l-4 border-turmeric shadow-2xl">
            <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-b from-turmeric to-turmeric-deep border-t border-gold-lt" />
          </div>

          {/* Top Gold-Tasseled Valance */}
          <div className="curtain-center-ui absolute top-0 inset-x-0 z-20 transition-all duration-700 pointer-events-none">
            <div className="h-14 bg-gradient-to-b from-emerald-ink to-emerald-deep border-b-2 border-turmeric flex items-center justify-center shadow-lg">
              <p className="font-headline text-body-md sm:text-body-lg text-gold-lt tracking-wide">
                <span className="lang-bn">॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥</span>
                <span className="lang-en font-title italic text-paper">
                  Om Sri Prajapataye Namah
                </span>
              </p>
            </div>
            <svg
              viewBox="0 0 1440 44"
              preserveAspectRatio="none"
              className="w-full h-7 sm:h-9 drop-shadow-md"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="coverTasselGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f2d27a" />
                  <stop offset="100%" stopColor="#a87200" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L1440,0 L1440,10 Q1320,34 1200,10 Q1080,34 960,10 Q840,34 720,10 Q600,34 480,10 Q360,34 240,10 Q120,34 0,10 Z"
                fill="#3e134f"
                stroke="#d99a0b"
                strokeWidth="2"
              />
              <g fill="url(#coverTasselGrad)" stroke="#a87200" strokeWidth="1">
                <polygon points="240,10 228,40 252,40" />
                <polygon points="480,10 468,40 492,40" />
                <polygon points="720,10 708,40 732,40" />
                <polygon points="960,10 948,40 972,40" />
                <polygon points="1200,10 1188,40 1212,40" />
              </g>
            </svg>
          </div>

          {/* Center Circular Medallion + Open Curtain CTA */}
          <div className="curtain-center-ui animate-medallion-slide relative z-10 flex flex-col items-center justify-center px-gutter-md text-center transition-all duration-700">
            <div className="relative flex items-center justify-center w-80 sm:w-96 h-80 sm:h-96">
              <div
                className="medallion-aura absolute -inset-4 sm:-inset-6 rounded-full pointer-events-none z-0"
                aria-hidden="true"
              />
              <div
                className="medallion-ring absolute inset-2 sm:inset-3 rounded-full border-[5px] sm:border-[6px] border-dotted border-gold-lt pointer-events-none z-0"
                aria-hidden="true"
              />
              <div className="relative z-10 w-72 sm:w-80 h-72 sm:h-80 rounded-full overflow-hidden shadow-2xl bg-paper">
                <SafeImage
                  src={IMAGES.medallionBn}
                  alt="অভিজিৎ ও প্রগতি — Circular Bengali wedding medallion with Topor, Gathchora knot, and Sindoor Kouto"
                  className="lang-bn w-full h-full object-cover object-center"
                />
                <SafeImage
                  src={IMAGES.medallionEn}
                  alt="Abhijit & Pragati — Circular English calligraphy wedding medallion with Topor, Gathchora knot, and Sindoor Kouto"
                  className="lang-en w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <button
              id="openCurtain"
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                onOpenCurtain();
              }}
              className="mt-gutter-lg inline-flex flex-col sm:flex-row items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-gold-lt shadow-xl hover:bg-emerald-deep active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-lt"
            >
              <span className="lang-bn font-body text-body-lg font-bold">
                পর্দা সরাতে ছুঁয়ে দিন
              </span>
              <span className="lang-en font-label text-label-lg text-paper uppercase tracking-wider">
                Tap to Open Curtains
              </span>
            </button>
          </div>
        </div>
      )}

      {/* MAIN PAGE CONTENT */}
      <main className="relative min-h-screen w-full">
        {/* Faint Background Swastik Watermark */}
        <div
          className="fixed inset-0 flex items-center justify-center pointer-events-none select-none z-[1]"
          aria-hidden="true"
        >
          <SafeImage
            src={IMAGES.swastik}
            alt=""
            className="w-[300px] sm:w-[440px] md:w-[540px] h-auto opacity-[0.04]"
          />
        </div>

        {/* Reusable Traditional Bengali Alpona SVG Symbol */}
        <svg className="hidden" aria-hidden="true">
          <symbol id="alponaMotif" viewBox="0 0 240 240">
            <circle
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeDasharray="3 6"
            />
            <circle cx="120" cy="120" r="102" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <circle
              cx="120"
              cy="120"
              r="88"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="8 5"
            />
            <circle cx="120" cy="120" r="58" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle
              cx="120"
              cy="120"
              r="30"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M120 18 C130 42 130 56 120 62 C110 56 110 42 120 18 Z" />
              <path d="M120 222 C130 198 130 184 120 178 C110 184 110 198 120 222 Z" />
              <path d="M18 120 C42 110 56 110 62 120 C56 130 42 130 18 120 Z" />
              <path d="M222 120 C198 110 184 110 178 120 C184 130 198 130 222 120 Z" />
              <path d="M48 48 C68 58 78 68 78 78 C68 78 58 68 48 48 Z" />
              <path d="M192 48 C172 58 162 68 162 78 C172 78 182 68 192 48 Z" />
              <path d="M48 192 C68 182 78 172 78 162 C68 162 58 172 48 192 Z" />
              <path d="M192 192 C172 182 162 172 162 162 C172 162 182 172 192 192 Z" />
            </g>
            <path
              d="M120 64 L132 108 L176 120 L132 132 L120 176 L108 132 L64 120 L108 108 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="120" cy="120" r="8" fill="currentColor" opacity="0.55" />
            <circle cx="120" cy="12" r="3" fill="currentColor" />
            <circle cx="120" cy="228" r="3" fill="currentColor" />
            <circle cx="12" cy="120" r="3" fill="currentColor" />
            <circle cx="228" cy="120" r="3" fill="currentColor" />
          </symbol>
        </svg>

        {/* 2. HERO SECTION (#top) */}
        <section
          id="top"
          className={`relative min-h-screen flex flex-col items-center justify-between py-gutter-xl px-page-margin bg-ivory text-paper overflow-hidden ${
            curtainOpen ? 'hero-curtains-parted' : ''
          }`}
        >
          <img
            ref={heroBgRef}
            id="heroBgImg"
            src={IMAGES.mandapBg}
            referrerPolicy="no-referrer"
            alt="Traditional Bengali wedding mandap inside an ornate Zamindari thakurdalan courtyard with brass lamps, marigold garlands, and warm ambient lighting"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-100"
            style={{
              filter: 'brightness(1.45) contrast(0.95) saturate(1.05)',
              willChange: 'filter',
            }}
          />
          <div
            ref={heroFrostRef}
            id="heroFrostOverlay"
            className="absolute inset-0 bg-paper/20 pointer-events-none"
            aria-hidden="true"
          />
          <div
            ref={heroPurpleTintRef}
            id="heroPurpleTint"
            className="absolute inset-0 bg-gradient-to-b from-emerald-ink/80 via-emerald-deep/65 to-emerald-ink/85 pointer-events-none"
            style={{ opacity: 0, willChange: 'opacity' }}
          />

          {/* Left & Right Mandap Pillars */}
          <div
            className="hero-curtain-side hero-curtain-left absolute inset-y-0 left-0 z-10 flex items-stretch pointer-events-none"
            aria-hidden="true"
          >
            <img
              src={IMAGES.pillarLeft}
              referrerPolicy="no-referrer"
              alt=""
              className="h-full w-auto max-w-[30vw] sm:max-w-[22vw] object-contain object-left drop-shadow-2xl"
            />
          </div>
          <div
            className="hero-curtain-side hero-curtain-right absolute inset-y-0 right-0 z-10 flex items-stretch justify-end pointer-events-none"
            aria-hidden="true"
          >
            <img
              src={IMAGES.pillarRight}
              referrerPolicy="no-referrer"
              alt=""
              className="h-full w-auto max-w-[30vw] sm:max-w-[22vw] object-contain object-right drop-shadow-2xl"
            />
          </div>

          {/* Swinging Chandelier */}
          <div className="relative z-10 flex flex-col items-center">
            <img
              src={IMAGES.chandelier}
              referrerPolicy="no-referrer"
              alt=""
              aria-hidden="true"
              className="w-32 sm:w-44 h-auto anim-swing drop-shadow-[0_12px_22px_rgba(39,8,52,0.45)] pointer-events-none select-none"
            />
          </div>

          {/* Butterflies */}
          <img
            src={IMAGES.butterfly1}
            referrerPolicy="no-referrer"
            alt=""
            aria-hidden="true"
            className="w-11 sm:w-14 h-auto absolute top-32 left-10 sm:left-32 z-10 anim-butterfly opacity-90 drop-shadow-md pointer-events-none select-none"
          />
          <img
            src={IMAGES.butterfly2}
            referrerPolicy="no-referrer"
            alt=""
            aria-hidden="true"
            className="w-10 sm:w-12 h-auto absolute bottom-36 right-10 sm:right-36 z-10 anim-butterfly opacity-90 drop-shadow-md pointer-events-none select-none"
            style={{ animationDelay: '2s' }}
          />

          {/* Center Calligraphy Hero Banner with Zoom-In Entrance Animation */}
          <div className="hero-zoom-stage relative z-10 max-w-3xl w-full mx-auto text-center flex flex-col items-center gap-gutter-md my-auto py-gutter-md">
            <div
              className="absolute -inset-x-10 -inset-y-8 rounded-full blur-2xl pointer-events-none z-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 38%, rgba(255,255,255,0.38) 66%, rgba(255,255,255,0) 86%)',
              }}
              aria-hidden="true"
            />
            {/* Bengali text increased by 2 points with Rajon Shoily font in Purple */}
            <span className="hero-seq-1 relative z-10 font-['Rajon_Shoily',serif] text-xl sm:text-2xl md:text-[1.75rem] text-[#5b2170] font-bold tracking-wider text-center drop-shadow-sm">
              <span className="lang-bn">॥ শুভ বিবাহের সাদর আমন্ত্রণ ॥</span>
              <span className="lang-en font-title italic text-base sm:text-lg block mt-gutter-xs text-[#5b2170]">
                Auspicious Wedding Invitation
              </span>
            </span>

            {/* Names Calligraphy with Scroll Fading and Zoom-In Animation */}
            <div
              ref={heroCalligraphyRef}
              className="hero-seq-2 hero-calligraphy-zoom relative z-10 w-full max-w-3xl will-change-transform"
            >
              <SafeImage
                src={IMAGES.heroCalligraphyBn}
                alt="শুভ পরিণয় · অভিজিৎ ও প্রগতি — Vibrant red Bengali calligraphic title with luminous metallic gold outline, Topor, Sindoor Kouto, Gathchora knot, and butterflies"
                className="lang-bn w-full h-auto object-contain calligraphy-red-shadow"
              />
              <SafeImage
                src={IMAGES.heroCalligraphyEn}
                alt="Shubho Porinoy · Abhijit & Pragati — Vibrant red English calligraphic title with luminous metallic gold outline, Topor, Sindoor Kouto, Gathchora knot, and butterflies"
                className="lang-en w-full h-auto object-contain calligraphy-red-shadow"
              />
            </div>

            <div className="hero-seq-3 relative z-10 mt-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-emerald-deep/90 border-2 border-turmeric shadow-lg">
              <span className="lang-bn font-body text-body-md sm:text-body-lg text-paper font-medium block">
                ১৬ই ফাল্গুন, ১৪৩৩ (ইং ০১/০৩/২০২৭, সোমবার)
              </span>
              <span className="lang-en font-label text-label-lg text-gold-lt block">
                Monday, 1st March 2027 · 16th Falgun, 1433
              </span>
            </div>
          </div>

          {/* Bottom Smooth-Scroll Cue */}
          <a
            href="#couple"
            className="relative z-10 inline-flex flex-col items-center gap-gutter-xs text-gold-lt hover:text-paper transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-lt rounded-full bg-emerald-ink/75 border border-turmeric/40 px-gutter-lg py-gutter-xs shadow-md"
          >
            <span className="lang-bn font-body text-label-sm">নিচে নামুন</span>
            <span className="lang-en font-label text-label-sm uppercase tracking-widest">
              Scroll Down
            </span>
            <span className="material-symbols-outlined anim-bob" aria-hidden="true">
              keyboard_double_arrow_down
            </span>
          </a>
        </section>

        {/* 3. COUPLE & FAMILIES (#couple) */}
        <section
          id="couple"
          className="relative py-section px-page-margin bg-ivory alpona-bg-pattern text-light-on-surface border-t-4 border-turmeric overflow-hidden"
        >
          <svg
            data-rotate-dir="1"
            className="scroll-alpona w-56 sm:w-72 h-56 sm:h-72 absolute -left-24 -top-20 text-emerald opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona hidden md:block w-48 h-48 absolute -left-24 top-1/2 -translate-y-1/2 text-emerald opacity-[0.14] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="1"
            className="scroll-alpona hidden md:block w-48 h-48 absolute -right-24 top-1/2 -translate-y-1/2 text-sindoor opacity-[0.14] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona w-56 sm:w-72 h-56 sm:h-72 absolute -right-24 -bottom-20 text-sindoor opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>

          <div className="relative z-10 max-w-5xl mx-auto">
            <header className="text-center mb-gutter-xl">
              <p className="mb-gutter-xs">
                <span className="lang-bn font-headline text-headline-md text-light-primary">
                  দুই পরিবারের মিলন
                </span>
                <span className="lang-en font-title italic text-title-lg text-light-primary">
                  Union of Two Families
                </span>
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary">
                <span className="lang-bn block">পাত্র ও পাত্রী</span>
                <span className="lang-en font-title italic text-title-lg text-light-primary block">
                  The Groom &amp; The Bride
                </span>
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-gutter-xl items-center">
              {/* Groom Column */}
              <div className="md:col-span-5 flex flex-col items-center text-center">
                <img
                  src={IMAGES.topor}
                  referrerPolicy="no-referrer"
                  alt=""
                  aria-hidden="true"
                  className="w-16 sm:w-20 h-auto -mb-3 z-10 anim-bob drop-shadow-md pointer-events-none select-none"
                />
                <div className="w-52 h-64 rounded-full p-gutter-xs bg-gradient-to-b from-gold-lt via-turmeric to-turmeric-deep shadow-xl">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-paper bg-paper">
                    <SafeImage
                      src={IMAGES.groom}
                      alt="পাত্র অভিজিৎ মাইতি — Groom Abhijit Maity"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <article className="mt-gutter-lg relative w-full max-w-md px-12 sm:px-14 py-10 sm:py-12 text-light-on-secondary drop-shadow-xl flex flex-col items-center justify-center">
                  <img
                    src={IMAGES.ornateLabel}
                    referrerPolicy="no-referrer"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
                  />
                  <div className="relative z-10 w-full">
                    <h3 className="font-headline text-headline-md text-gold-lt mb-gutter-xs">
                      <span className="lang-bn block">পাত্র - অভিজিৎ মাইতি</span>
                      <span className="lang-en font-title text-title-lg text-paper block">
                        Groom — Abhijit Maity
                      </span>
                    </h3>
                    <div className="space-y-gutter-xs font-body text-body-md text-paper mt-gutter-sm">
                      <p className="lang-bn">পিতা - ভরত চন্দ্র মাইতি</p>
                      <p className="lang-bn">মাতা - কবিতা মাইতি</p>
                      <p className="lang-bn pt-gutter-xs text-gold-lt">
                        নিবাস - মহম্মদপুর, ভগবানপুর, পূর্ব মেদিনীপুর, ৭২১৬০১
                      </p>
                      <p className="lang-en font-title text-body-lg text-paper pt-gutter-xs">
                        Son of Bharat Chandra Maity &amp; Kabita Maity
                      </p>
                      <p className="lang-en font-label text-label-sm text-gold-lt text-balance">
                        Mohammadpur, Bhagwanpur, Purba Medinipur, 721601
                      </p>
                    </div>
                  </div>
                </article>
              </div>

              {/* Center Divider: Mangal Kalash + Pulsing Badge */}
              <div className="md:col-span-1 flex flex-col items-center justify-center gap-gutter-md py-gutter-md">
                <img
                  src={IMAGES.mangalKalash}
                  referrerPolicy="no-referrer"
                  alt=""
                  aria-hidden="true"
                  className="w-14 sm:w-16 h-auto anim-bob drop-shadow-md pointer-events-none select-none"
                />
                <div className="w-14 h-14 rounded-full bg-maroon text-gold-lt border-2 border-turmeric shadow-lg flex items-center justify-center anim-pulse-badge">
                  <span className="lang-bn font-headline text-headline-md font-bold">ও</span>
                  <span className="lang-en font-title italic text-title-lg font-bold">&amp;</span>
                </div>
              </div>

              {/* Bride Column */}
              <div className="md:col-span-5 flex flex-col items-center text-center">
                <img
                  src={IMAGES.sindoorKouto}
                  referrerPolicy="no-referrer"
                  alt=""
                  aria-hidden="true"
                  className="w-10 sm:w-12 h-auto -mb-3 z-10 anim-bob drop-shadow-md pointer-events-none select-none"
                  style={{ animationDelay: '0.7s' }}
                />
                <div className="w-52 h-64 rounded-full p-gutter-xs bg-gradient-to-b from-gold-lt via-turmeric to-turmeric-deep shadow-xl">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-paper bg-paper">
                    <SafeImage
                      src={IMAGES.bride}
                      alt="পাত্রী প্রগতি পাল — Bride Pragati Pal"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <article className="mt-gutter-lg relative w-full max-w-md px-12 sm:px-14 py-10 sm:py-12 text-light-on-secondary drop-shadow-xl flex flex-col items-center justify-center">
                  <img
                    src={IMAGES.ornateLabel}
                    referrerPolicy="no-referrer"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
                  />
                  <div className="relative z-10 w-full">
                    <h3 className="font-headline text-headline-md text-gold-lt mb-gutter-xs">
                      <span className="lang-bn block">পাত্রী - প্রগতি পাল</span>
                      <span className="lang-en font-title text-title-lg text-paper block">
                        Bride — Pragati Pal
                      </span>
                    </h3>
                    <div className="space-y-gutter-xs font-body text-body-md text-paper mt-gutter-sm">
                      <p className="lang-bn">পিতা - প্রভাত পাল</p>
                      <p className="lang-bn">মাতা - গৌরী পাল</p>
                      <p className="lang-bn pt-gutter-xs text-gold-lt">
                        নিবাস - বাথুয়াড়ী (Bathuari), পূর্ব মেদিনীপুর, ৭২১৪২৯
                      </p>
                      <p className="lang-en font-title text-body-lg text-paper pt-gutter-xs">
                        Daughter of Prabhat Pal &amp; Gouri Pal
                      </p>
                      <p className="lang-en font-label text-label-sm text-gold-lt">
                        Bathuari, Purba Medinipur, 721429
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Animated Palanquin (Palki) */}
            <div className="mt-gutter-xl pt-gutter-lg w-screen relative left-1/2 -translate-x-1/2 overflow-hidden">
              <div className="w-full overflow-hidden -mb-1">
                <div className="anim-palki inline-block">
                  <img
                    src={IMAGES.palki}
                    referrerPolicy="no-referrer"
                    alt=""
                    aria-hidden="true"
                    className="w-36 sm:w-44 md:w-48 h-auto anim-palki-step drop-shadow-md pointer-events-none select-none"
                  />
                </div>
              </div>
              <div className="w-full border-b-2 border-dashed border-turmeric-deep" />
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE INVITATION LETTER (#chithi) */}
        <section
          id="chithi"
          className="relative py-section px-page-margin bg-ivory-2 alpona-bg-pattern text-light-on-surface overflow-hidden"
        >
          <svg
            data-rotate-dir="1"
            className="scroll-alpona w-64 sm:w-80 h-64 sm:h-80 absolute -left-24 top-8 text-emerald opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona w-64 sm:w-80 h-64 sm:h-80 absolute -right-24 bottom-8 text-sindoor opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona hidden md:block w-44 h-44 absolute -left-20 bottom-12 text-sindoor opacity-[0.14] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <img
            src={IMAGES.pankha}
            referrerPolicy="no-referrer"
            alt=""
            aria-hidden="true"
            className="hidden sm:block w-24 md:w-28 h-auto absolute right-6 md:right-14 top-16 opacity-90 anim-fan drop-shadow-md pointer-events-none select-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <header className="text-center mb-gutter-xl">
              <p className="mb-gutter-xs">
                <span className="lang-bn font-headline text-headline-md text-light-secondary">
                  আপনার জন্য একটি চিঠি
                </span>
                <span className="lang-en font-title italic text-title-lg text-light-secondary">
                  A Letter For You
                </span>
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                <span className="lang-bn block">সাদর নিমন্ত্রণ</span>
                <span className="lang-en font-title italic text-title-lg text-light-secondary block">
                  Cordial Wedding Invitation
                </span>
              </h2>
            </header>

            <div
              id="folderContainer"
              className={`perspective-folder relative max-w-2xl mx-auto ${
                letterOpen ? 'folder-opened' : ''
              }`}
            >
              <button
                id="openFolder"
                type="button"
                aria-expanded={letterOpen}
                aria-controls="letterBody"
                onClick={() => setLetterOpen(true)}
                className="envelope-shell group w-full text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric rounded-xl"
              >
                <div className="relative rounded-xl bg-emerald-deep text-paper border-2 border-turmeric shadow-2xl pt-24 sm:pt-28 pb-gutter-xl px-gutter-md sm:px-gutter-xl transition-colors group-hover:bg-light-primary">
                  <div
                    className="absolute top-1 inset-x-5 h-3 bg-paper/95 rounded-b-sm border-x border-b border-turmeric/50 shadow-inner"
                    aria-hidden="true"
                  />
                  <div
                    className="envelope-flap absolute top-0 inset-x-0 h-28 sm:h-32 z-20 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 600 130"
                      preserveAspectRatio="none"
                      className="w-full h-full drop-shadow-[0_6px_10px_rgba(39,8,52,0.5)]"
                    >
                      <defs>
                        <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#4e1a64" />
                          <stop offset="100%" stopColor="#270834" />
                        </linearGradient>
                      </defs>
                      <polygon points="0,0 600,0 300,122" fill="url(#flapGrad)" />
                      <polyline
                        points="2,2 300,120 598,2"
                        fill="none"
                        stroke="#d99a0b"
                        strokeWidth="3"
                      />
                      <polyline
                        points="22,8 300,108 578,8"
                        fill="none"
                        stroke="#f2d27a"
                        strokeWidth="1.2"
                        strokeDasharray="6 4"
                        opacity="0.85"
                      />
                    </svg>
                  </div>

                  {/* Sindoor Wax Seal + Lock Clasp */}
                  <div
                    className="letter-lock-clasp absolute left-1/2 top-20 sm:top-24 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
                    aria-hidden="true"
                  >
                    <div className="w-16 h-16 rounded-full bg-light-secondary border-2 border-gold-lt shadow-[0_8px_18px_rgba(0,0,0,0.45)] flex items-center justify-center relative">
                      <div className="absolute inset-1 rounded-full border border-dashed border-gold-lt/70" />
                      <span className="lang-bn font-headline text-headline-md text-gold-lt font-bold">
                        শুভ
                      </span>
                      <span className="lang-en font-title italic text-label-lg text-gold-lt font-bold">
                        A&amp;P
                      </span>
                    </div>
                    <span className="-mt-2.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-turmeric border-2 border-emerald-ink text-emerald-ink shadow-md">
                      <span className="material-symbols-outlined text-[15px]">lock</span>
                    </span>
                  </div>

                  <div className="relative z-10 mt-gutter-md border border-dashed border-gold-lt/80 rounded-lg p-gutter-md sm:p-gutter-lg flex flex-col items-center gap-gutter-xs bg-emerald-ink/25">
                    <p className="lang-bn font-headline text-headline-md text-gold-lt">
                      শুভ পরিণয় · নিমন্ত্রণ পত্র
                    </p>
                    <p className="lang-en font-label text-label-lg text-paper uppercase tracking-widest">
                      Wedding Invitation
                    </p>
                    <p className="font-headline text-headline-lg-mobile text-paper font-bold">
                      <span className="lang-bn block">অভিজিৎ ও প্রগতি</span>
                      <span className="lang-en font-title text-title-lg text-gold-lt block">
                        Abhijit &amp; Pragati
                      </span>
                    </p>
                    <span className="mt-gutter-sm inline-flex flex-col sm:flex-row items-center gap-gutter-xs px-gutter-lg py-gutter-xs rounded-full bg-turmeric text-emerald-ink font-body text-label-sm font-bold shadow">
                      <span className="inline-flex items-center gap-gutter-xs">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          lock_open
                        </span>
                        <span className="lang-bn">তালা খুলে চিঠি পড়ুন</span>
                      </span>
                      <span className="lang-en font-label uppercase tracking-wider">
                        Tap to Unseal Letter
                      </span>
                    </span>
                  </div>
                </div>
              </button>

              <article id="letterBody" className="letter-parchment">
                <div className="mt-gutter-md bg-paper text-light-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl border-2 border-turmeric-deep shadow-2xl">
                  <div className="border border-turmeric rounded-lg p-gutter-md sm:p-gutter-lg">
                    <div className="flex justify-center mb-gutter-md">
                      <svg viewBox="0 0 80 56" className="w-20 h-14" fill="none" aria-hidden="true">
                        <rect
                          x="16"
                          y="34"
                          width="20"
                          height="16"
                          rx="3"
                          fill="#3e134f"
                          stroke="#d99a0b"
                          strokeWidth="1.5"
                        />
                        <rect x="21" y="29" width="10" height="5" fill="#d99a0b" />
                        <path
                          d="M27 32 C34 16 48 8 64 6 C58 20 46 28 31 33 Z"
                          fill="#fffaf0"
                          stroke="#a87200"
                          strokeWidth="1.5"
                        />
                        <path d="M27 32 L58 10" stroke="#a3172a" strokeWidth="1.2" />
                      </svg>
                    </div>

                    <div className="lang-bn space-y-gutter-md font-body text-body-md sm:text-body-lg text-light-on-surface leading-relaxed text-pretty">
                      <p className="text-center font-bold text-light-secondary">
                        ।। শ্রী শ্রী প্রাজাপতায় নমঃ ।।
                      </p>
                      <p className="font-semibold">যথাবিহিত সম্মান পুরঃ সর নিবেদন মিদং -</p>
                      <p>মহাশয় / মহাশয়া,</p>
                      <p>
                        প্রাজাপত্য ঋষির নিবন্ধে বৈদিক মন্ত্রোচ্চারন ও সানাই শঙ্খ ধ্বনির মধ্য দিয়ে
                        আগামী ১৬ই ফাল্গুন, ১৪৩৩ (ইং ০১/০৩/২০২৭, সোমবার) আমার একমাত্র পুত্র আয়ুষ্মান
                        অভিজিৎ-এর সহিত বাথুয়াড়ী গ্রাম নিবাসী শ্রী যুক্ত প্রভাত পাল মহাশয়ের জ্যেষ্ঠ
                        কন্যা আয়ুষ্মতী প্রগতি-র সহিত শুভ পরিণয় অনুষ্ঠিত হইবে।।
                      </p>
                      <p>
                        এতদুপলক্ষে আপনি/আপনারা ১৭ই ফাল্গুন, ১৪৩৩ (ইং ০২/০৩/২০২৭, সোমবার) আমার
                        মহম্মদপুর স্থিত বাড়ীতে আয়োজিত শুভ অনুষ্ঠানে উপস্থিত থাকিয়া নবদম্পতিকে
                        আশীর্বাদ দান ও প্রীতিভোজে অংশগ্রহণ করিয়া বাধিত করিবেন। হৃদয়ের আন্তরিকতায়
                        সাদর আমন্ত্রণ জানাই।।
                      </p>
                      <p className="text-right font-semibold text-light-primary pt-gutter-sm">
                        পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।।
                      </p>
                      <div className="text-right pt-gutter-sm space-y-gutter-xs">
                        <p className="font-semibold text-light-primary">নিবেদন ইতি</p>
                        <p className="font-bold text-light-secondary">উভয় পরিবারের পক্ষ হইতে</p>
                      </div>
                    </div>

                    <div className="lang-en space-y-gutter-md font-body text-body-lg text-light-on-surface leading-relaxed text-pretty">
                      <p className="text-center font-title text-title-lg text-light-secondary">
                        || Om Sri Prajapataye Namah ||
                      </p>
                      <p className="font-semibold">Dear Sir / Madam,</p>
                      <p>
                        With the blessings of the Almighty, amidst Vedic chants, shehnai melodies,
                        and the auspicious sound of conch shells, the sacred wedding of my only son,{' '}
                        <strong>Abhijit</strong>, with <strong>Pragati</strong>, eldest daughter of
                        Sri Prabhat Pal of Bathuari, will be solemnized on{' '}
                        <strong>Monday, 1st March 2027</strong> (16th Falgun, 1433).
                      </p>
                      <p>
                        We cordially invite you and your family to grace the reception feast at our
                        Mohammadpur residence on <strong>Tuesday, 2nd March 2027</strong> (17th
                        Falgun, 1433), to bless the newlyweds and share in our joy.
                      </p>
                      <div className="text-right pt-gutter-sm space-y-gutter-xs">
                        <p className="font-semibold text-light-primary italic">With warm regards,</p>
                        <p className="font-semibold text-light-secondary">From both families</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. AUSPICIOUS DATE & LIVE COUNTDOWN (#date) */}
        <section
          id="date"
          className="relative py-section px-page-margin bg-ivory alpona-bg-pattern text-light-on-surface overflow-hidden"
        >
          <svg
            data-rotate-dir="1"
            className="scroll-alpona w-56 sm:w-72 h-56 sm:h-72 absolute -right-24 top-8 text-emerald opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona w-56 sm:w-72 h-56 sm:h-72 absolute -left-24 bottom-8 text-sindoor opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="1"
            className="scroll-alpona hidden md:block w-44 h-44 absolute -right-20 bottom-14 text-sindoor opacity-[0.14] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="flex items-center justify-between max-w-xl mx-auto mb-gutter-xl">
              <img
                src={IMAGES.templeBell}
                referrerPolicy="no-referrer"
                alt=""
                aria-hidden="true"
                className="w-10 sm:w-12 h-auto anim-swing drop-shadow-md pointer-events-none select-none"
              />
              <header className="text-center">
                <p className="mb-gutter-xs">
                  <span className="lang-bn font-headline text-headline-md text-light-primary">
                    শুভ লগ্ন
                  </span>
                  <span className="lang-en font-title italic text-title-lg text-light-primary">
                    Auspicious Moment
                  </span>
                </p>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary">
                  <span className="lang-bn block">শুভ দিনটি</span>
                  <span className="lang-en font-title italic text-title-lg text-light-primary block">
                    Save the Date
                  </span>
                </h2>
              </header>
              <img
                src={IMAGES.templeBell}
                referrerPolicy="no-referrer"
                alt=""
                aria-hidden="true"
                className="w-10 sm:w-12 h-auto anim-swing drop-shadow-md pointer-events-none select-none"
                style={{ animationDelay: '1s' }}
              />
            </div>

            <div className="flex items-center justify-center gap-gutter-md md:gap-gutter-xl mb-gutter-xl">
              <img
                src={IMAGES.diya}
                referrerPolicy="no-referrer"
                alt=""
                aria-hidden="true"
                className="hidden sm:block w-16 md:w-20 h-auto anim-bob drop-shadow-md pointer-events-none select-none"
              />
              <div
                id="dateSlider"
                className={`date-slider-3d relative w-full max-w-md h-48 select-none ${
                  dateRevealed ? 'date-revealed' : ''
                }`}
              >
                <div className="notched-plaque w-full h-full bg-emerald-deep text-paper border-2 border-turmeric flex flex-col items-center justify-center p-gutter-lg text-center shadow-xl">
                  <span className="font-label text-label-lg text-gold-lt uppercase tracking-widest mb-gutter-xs">
                    Auspicious Muhurat
                  </span>
                  <p className="lang-bn font-headline text-headline-md sm:text-headline-lg-mobile text-paper font-bold">
                    ১ মার্চ, ২০২৭ · সোমবার
                  </p>
                  <p className="lang-en font-title text-title-lg text-paper font-semibold">
                    1st March 2027 · Monday
                  </p>
                  <p className="font-body text-body-md text-gold-lt mt-gutter-xs">
                    <span className="lang-bn">সন্ধ্যা ৭টা থেকে</span>
                    <span className="lang-en font-label">From 7:00 PM Onwards</span>
                  </p>
                </div>

                <button
                  id="dateCoverBtn"
                  type="button"
                  aria-expanded={dateRevealed}
                  onClick={() => setDateRevealed(true)}
                  className="date-cover absolute inset-0 w-full h-full rounded-xl bg-light-secondary text-light-on-secondary border-2 border-gold-lt shadow-2xl flex flex-col items-center justify-center p-gutter-lg text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric"
                >
                  <span className="lang-bn font-headline text-headline-md text-paper font-bold mb-gutter-xs">
                    শুভ দিনটি কবে?
                  </span>
                  <span className="lang-en font-title text-title-lg text-paper font-semibold mb-gutter-xs">
                    When is the Big Day?
                  </span>
                  <span className="font-body text-body-md text-gold-lt">
                    <span className="lang-bn">✦ কার্ডটি সরিয়ে দেখুন</span>
                    <span className="lang-en font-label uppercase tracking-wider text-label-sm">
                      Slide to Reveal
                    </span>
                  </span>
                </button>
              </div>
              <div
                className="hidden sm:block anim-bob pointer-events-none select-none"
                style={{ animationDelay: '0.6s' }}
                aria-hidden="true"
              >
                <img
                  src={IMAGES.diya}
                  referrerPolicy="no-referrer"
                  alt=""
                  className="w-16 md:w-20 h-auto -scale-x-100 drop-shadow-md"
                />
              </div>
            </div>

            {/* Live Countdown */}
            <div className="text-center">
              <h3 className="font-headline text-headline-md text-light-primary mb-gutter-xs">
                <span className="lang-bn">শুভক্ষণের আর বাকি</span>
                <span className="lang-en font-title italic text-title-lg text-light-secondary block">
                  Countdown to the Auspicious Hour
                </span>
              </h3>
              <p className="font-body text-label-sm text-light-on-surface-variant mb-gutter-lg">
                <span className="lang-bn">১ মার্চ, ২০২৭ · সন্ধ্যা ৭:০০ থেকে</span>
                <span className="lang-en font-label">1st March 2027 · 7:00 PM IST Onwards</span>
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md max-w-xl mx-auto">
                <div className="bg-paper border-2 border-turmeric rounded-lg p-gutter-md shadow-md">
                  <div className="font-headline text-headline-lg-mobile text-light-secondary font-extrabold tabular-nums">
                    {fmt(countdown.days, false)}
                  </div>
                  <div className="font-body text-label-sm text-light-on-surface-variant">
                    <span className="lang-bn">দিন</span> <span className="lang-en font-label">Days</span>
                  </div>
                </div>
                <div className="bg-paper border-2 border-turmeric rounded-lg p-gutter-md shadow-md">
                  <div className="font-headline text-headline-lg-mobile text-light-secondary font-extrabold tabular-nums">
                    {fmt(countdown.hours)}
                  </div>
                  <div className="font-body text-label-sm text-light-on-surface-variant">
                    <span className="lang-bn">ঘণ্টা</span>{' '}
                    <span className="lang-en font-label">Hours</span>
                  </div>
                </div>
                <div className="bg-paper border-2 border-turmeric rounded-lg p-gutter-md shadow-md">
                  <div className="font-headline text-headline-lg-mobile text-light-secondary font-extrabold tabular-nums">
                    {fmt(countdown.mins)}
                  </div>
                  <div className="font-body text-label-sm text-light-on-surface-variant">
                    <span className="lang-bn">মিনিট</span>{' '}
                    <span className="lang-en font-label">Mins</span>
                  </div>
                </div>
                <div className="bg-paper border-2 border-turmeric rounded-lg p-gutter-md shadow-md">
                  <div className="font-headline text-headline-lg-mobile text-light-secondary font-extrabold tabular-nums">
                    {fmt(countdown.secs)}
                  </div>
                  <div className="font-body text-label-sm text-light-on-surface-variant">
                    <span className="lang-bn">সেকেন্ড</span>{' '}
                    <span className="lang-en font-label">Secs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-gutter-xl flex items-center justify-center gap-gutter-xl">
              <img
                src={IMAGES.shankha}
                referrerPolicy="no-referrer"
                alt=""
                aria-hidden="true"
                className="w-16 sm:w-20 h-auto anim-bob drop-shadow-md pointer-events-none select-none"
              />
              <img
                src={IMAGES.mangalKalash}
                referrerPolicy="no-referrer"
                alt=""
                aria-hidden="true"
                className="w-16 sm:w-20 h-auto anim-bob drop-shadow-md pointer-events-none select-none"
                style={{ animationDelay: '0.7s' }}
              />
              <img
                src={IMAGES.sehnai}
                referrerPolicy="no-referrer"
                alt=""
                aria-hidden="true"
                className="w-20 sm:w-24 h-auto anim-bob drop-shadow-md pointer-events-none select-none"
                style={{ animationDelay: '1.4s' }}
              />
            </div>
          </div>
        </section>

        {/* 6. EVENTS TIMELINE (#events) */}
        <section
          id="events"
          ref={eventsSectionRef}
          className="relative py-section px-page-margin bg-emerald-deep text-paper overflow-hidden"
        >
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
            <defs>
              <pattern id="damaskPatternMain" width="60" height="60" patternUnits="userSpaceOnUse">
                <path
                  d="M30 6 C38 18 54 18 54 30 C54 42 38 42 30 54 C22 42 6 42 6 30 C6 18 22 18 30 6 Z"
                  fill="none"
                  stroke="#f2d27a"
                  strokeWidth="1.2"
                />
                <circle cx="30" cy="30" r="4" fill="#d99a0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#damaskPatternMain)" />
          </svg>
          <svg
            viewBox="0 0 320 320"
            className="w-96 h-96 absolute -right-28 bottom-0 opacity-15 pointer-events-none anim-spin"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="160" cy="160" r="145" stroke="#f2d27a" strokeWidth="2" strokeDasharray="10 6" />
            <circle cx="160" cy="160" r="100" stroke="#d99a0b" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto">
            <header className="text-center mb-gutter-xl">
              <p className="mb-gutter-xs">
                <span className="lang-bn font-headline text-headline-md text-gold-lt">
                  অনুষ্ঠানের সময়সূচি
                </span>
                <span className="lang-en font-title italic text-title-lg text-gold-lt">
                  Wedding Itinerary
                </span>
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-paper">
                <span className="lang-bn block">উৎসবের দিনগুলি</span>
                <span className="lang-en font-title italic text-title-lg text-gold-lt block">
                  The Celebrations
                </span>
              </h2>
            </header>

            <div className="relative space-y-gutter-xl before:content-[''] before:absolute before:left-5 md:before:left-1/2 before:top-2 before:bottom-2 before:w-0.5 before:bg-turmeric">
              {/* Event 1: Haldi - Automatically appears on scroll downwards */}
              <div
                className={`timeline-event-card relative flex flex-col md:flex-row md:justify-between items-start md:items-center pl-12 md:pl-0 ${
                  eventsRevealed ? 'is-revealed' : ''
                }`}
                style={{ transitionDelay: '100ms' }}
              >
                <div className="w-full md:w-5/12 md:text-right">
                  <article className="bg-turmeric haldi-gold-metallic border-2 border-turmeric-deep rounded-lg p-gutter-lg shadow-lg flex items-center justify-between gap-gutter-md">
                    <SafeImage
                      src={IMAGES.gatraHaridra}
                      alt="গাত্রহরিদ্রা — Gaye Holud ritual illustration"
                      className="w-20 sm:w-24 h-auto shrink-0 object-contain drop-shadow-md"
                    />
                    <div className="flex-1 text-right">
                      <span className="font-body text-label-sm text-sindoor-deep font-bold block mb-gutter-xs">
                        <span className="lang-bn">১ মার্চ · সকাল ১০টায়</span>
                        <span className="lang-en font-label">1st March · 10:00 AM</span>
                      </span>
                      <h3 className="lang-bn font-headline text-headline-md text-emerald-ink font-extrabold mb-gutter-xs">
                        গাত্রহরিদ্রা
                      </h3>
                      <p className="lang-en font-title italic text-title-lg text-sindoor-deep font-semibold">
                        Haldi Ceremony
                      </p>
                    </div>
                  </article>
                </div>
                <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-turmeric border-2 border-paper shadow-md" />
                <div className="hidden md:block md:w-5/12" />
              </div>

              {/* Event 2: The Wedding - Automatically appears second with staggered delay */}
              <div
                className={`timeline-event-card relative flex flex-col md:flex-row md:justify-between items-start md:items-center pl-12 md:pl-0 ${
                  eventsRevealed ? 'is-revealed' : ''
                }`}
                style={{ transitionDelay: '350ms' }}
              >
                <div className="hidden md:block md:w-5/12" />
                <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-gold-lt border-4 border-sindoor shadow-lg" />
                <div className="w-full md:w-5/12">
                  <article className="bg-paper text-light-on-surface border-4 border-turmeric rounded-lg p-gutter-lg shadow-2xl flex items-center justify-between gap-gutter-md">
                    <div className="flex-1 text-left">
                      <span className="font-body text-label-sm text-light-secondary font-bold block mb-gutter-xs">
                        <span className="lang-bn">১ মার্চ · সন্ধ্যা ৭টা</span>
                        <span className="lang-en font-label">1st March · 7:00 PM</span>
                      </span>
                      <h3 className="lang-bn font-headline text-headline-md text-light-primary font-extrabold mb-gutter-xs">
                        শুভ বিবাহ ও শুভদৃষ্টি
                      </h3>
                      <p className="lang-en font-title italic text-title-lg text-light-secondary font-semibold">
                        The Wedding
                      </p>
                    </div>
                    <SafeImage
                      src={IMAGES.shubhoBibaho}
                      alt="শুভ বিবাহ ও শুভদৃষ্টি — Sindoor Daan illustration"
                      className="w-20 sm:w-24 h-auto shrink-0 object-contain drop-shadow-md"
                    />
                  </article>
                </div>
              </div>

              {/* Event 3: Boubhat - Automatically appears third with staggered delay */}
              <div
                className={`timeline-event-card relative flex flex-col md:flex-row md:justify-between items-start md:items-center pl-12 md:pl-0 ${
                  eventsRevealed ? 'is-revealed' : ''
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                <div className="w-full md:w-5/12 md:text-right">
                  <article className="bg-paper text-light-on-surface border-2 border-turmeric-deep rounded-lg p-gutter-lg shadow-lg flex items-center justify-between gap-gutter-md">
                    <SafeImage
                      src={IMAGES.boubhatCouple}
                      alt="বৌভাত — Boubhat reception couple illustration"
                      className="w-20 sm:w-24 h-auto shrink-0 object-contain drop-shadow-md"
                    />
                    <div className="flex-1 text-right">
                      <span className="font-body text-label-sm text-light-secondary font-bold block mb-gutter-xs">
                        <span className="lang-bn">২ মার্চ · দুপুর ১২টা</span>
                        <span className="lang-en font-label">2nd March · 12:00 PM</span>
                      </span>
                      <h3 className="lang-bn font-headline text-headline-md text-light-primary font-extrabold mb-gutter-xs">
                        বৌভাত
                      </h3>
                      <p className="lang-en font-title italic text-title-lg text-light-secondary font-semibold">
                        Reception
                      </p>
                    </div>
                  </article>
                </div>
                <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-turmeric border-2 border-paper shadow-md" />
                <div className="hidden md:block md:w-5/12" />
              </div>
            </div>

            <div className="mt-gutter-xl text-center">
              <button
                type="button"
                onClick={() => onNavigate('schedule')}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full bg-turmeric text-emerald-ink border-2 border-gold-lt font-body text-body-md font-bold shadow-lg hover:bg-gold-lt transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  calendar_month
                </span>
                <span className="lang-bn">বিস্তারিত সময়সূচি ও পোশাক দেখুন</span>
                <span className="lang-en font-label uppercase tracking-wider text-label-sm">
                  Explore Full Schedule &amp; Attire
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 7. VENUE & MAP 1 — WEDDING (#venue) */}
        <section
          id="venue"
          className="relative py-section px-page-margin bg-ivory alpona-bg-pattern text-light-on-surface border-b border-turmeric-deep/30 overflow-hidden"
        >
          <svg
            data-rotate-dir="1"
            className="scroll-alpona w-52 sm:w-64 h-52 sm:h-64 absolute -left-20 top-8 text-sindoor opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona w-52 sm:w-64 h-52 sm:h-64 absolute -right-20 bottom-8 text-emerald opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto">
            <header className="text-center mb-gutter-xl">
              <p className="mb-gutter-xs">
                <span className="lang-bn font-headline text-headline-md text-light-primary">
                  ঠিকানা
                </span>
                <span className="lang-en font-title italic text-title-lg text-light-primary">
                  Venue &amp; Directions
                </span>
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary">
                <span className="lang-bn block">বিবাহের স্থান</span>
                <span className="lang-en font-title italic text-title-lg text-light-primary block">
                  Wedding Venue
                </span>
              </h2>
            </header>

            <article className="bg-paper border-4 border-double border-turmeric-deep rounded-xl p-gutter-lg sm:p-gutter-xl shadow-xl text-center">
              <h3 className="font-headline text-headline-lg-mobile text-light-primary font-bold mb-gutter-sm">
                <span className="lang-bn block">পাল ভবন</span>
                <span className="lang-en font-title text-title-lg text-light-secondary block">
                  Pal Bhavan
                </span>
              </h3>
              <p className="lang-bn font-body text-body-lg text-light-on-surface mb-gutter-xs">
                বাথুয়াড়ী, (বাথুয়াড়ী স্কুলের সামনে) পূর্ব মেদিনীপুর, ৭২১৪২৯
              </p>
              <p className="lang-en font-title text-body-lg text-light-on-surface-variant mb-gutter-lg">
                Bathuari (Opposite Bathuari School), Purba Medinipur, 721429
              </p>

              <a
                href={MAPS_URLS.wedding}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative rounded-lg overflow-hidden border-2 border-turmeric bg-ivory-2 p-gutter-lg mb-gutter-md group hover:border-light-primary transition-colors"
              >
                <svg viewBox="0 0 360 110" className="w-full h-24 mb-gutter-sm" fill="none" aria-hidden="true">
                  <path
                    d="M10 85 Q90 25 180 55 T350 30"
                    stroke="#5b2170"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                  <circle cx="180" cy="55" r="14" fill="#a3172a" className="anim-pulse-badge" />
                  <circle cx="180" cy="55" r="5" fill="#fffaf0" />
                </svg>
                <span className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-md group-hover:bg-emerald-deep">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    location_on
                  </span>
                  <span>PP Mam Wedding · Google Map</span>
                </span>
              </a>
            </article>

            <div className="mt-gutter-xl w-screen relative left-1/2 -translate-x-1/2 overflow-hidden">
              <div className="w-full overflow-hidden -mb-1">
                <div className="anim-palki inline-block">
                  <img
                    src={IMAGES.palki}
                    referrerPolicy="no-referrer"
                    alt=""
                    aria-hidden="true"
                    className="w-36 sm:w-44 md:w-48 h-auto anim-palki-step drop-shadow-md pointer-events-none select-none"
                  />
                </div>
              </div>
              <div className="w-full border-b-2 border-dashed border-turmeric-deep" />
            </div>
          </div>
        </section>

        {/* 8. VENUE & MAP 2 — RECEPTION (#reception-venue) */}
        <section
          id="reception-venue"
          className="relative py-section px-page-margin bg-ivory-2 alpona-bg-pattern text-light-on-surface overflow-hidden"
        >
          <svg
            data-rotate-dir="-1"
            className="scroll-alpona w-52 sm:w-64 h-52 sm:h-64 absolute -right-20 top-8 text-sindoor opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>
          <svg
            data-rotate-dir="1"
            className="scroll-alpona w-52 sm:w-64 h-52 sm:h-64 absolute -left-20 bottom-8 text-emerald opacity-[0.16] pointer-events-none"
            aria-hidden="true"
          >
            <use href="#alponaMotif" />
          </svg>

          <div className="relative z-10 max-w-3xl mx-auto">
            <header className="text-center mb-gutter-xl">
              <p className="mb-gutter-xs">
                <span className="lang-bn font-headline text-headline-md text-light-secondary">
                  ঠিকানা
                </span>
                <span className="lang-en font-title italic text-title-lg text-light-secondary">
                  Venue &amp; Directions
                </span>
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                <span className="lang-bn block">বৌভাত অনুষ্ঠান</span>
                <span className="lang-en font-title italic text-title-lg text-light-secondary block">
                  Reception Venue
                </span>
              </h2>
            </header>

            <article className="bg-paper border-4 border-double border-turmeric-deep rounded-xl p-gutter-lg sm:p-gutter-xl shadow-xl text-center">
              <h3 className="font-headline text-headline-lg-mobile text-light-secondary font-bold mb-gutter-sm">
                <span className="lang-bn block">মাইতি ভবন</span>
                <span className="lang-en font-title text-title-lg text-light-primary block">
                  Maity Bhavan
                </span>
              </h3>
              <p className="lang-bn font-body text-body-lg text-light-on-surface mb-gutter-xs">
                মহম্মদপুর, ভগবানপুর, পূর্ব মেদিনীপুর, ৭২১৬০১
              </p>
              <p className="lang-en font-title text-body-lg text-light-on-surface-variant mb-gutter-lg">
                Mohammadpur, Bhagwanpur, Purba Medinipur, 721601
              </p>

              <a
                href={MAPS_URLS.reception}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative rounded-lg overflow-hidden border-2 border-turmeric bg-ivory p-gutter-lg group hover:border-light-secondary transition-colors"
              >
                <svg viewBox="0 0 360 110" className="w-full h-24 mb-gutter-sm" fill="none" aria-hidden="true">
                  <path
                    d="M10 35 Q110 85 190 50 T350 70"
                    stroke="#a3172a"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                  <circle cx="190" cy="50" r="14" fill="#5b2170" className="anim-pulse-badge" />
                  <circle cx="190" cy="50" r="5" fill="#fffaf0" />
                </svg>
                <span className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg shadow-md group-hover:bg-sindoor-deep">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    location_on
                  </span>
                  <span>Abhijit-pp Mam Reception · Google Map</span>
                </span>
              </a>
            </article>

            {/* Quick Navigation Cards to Our Story & RSVP */}
            <div className="mt-gutter-xl flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-paper border-2 border-gold-lt shadow-lg hover:bg-emerald-deep transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  photo_library
                </span>
                <span className="lang-bn font-body text-body-md font-bold">
                  আমাদের গল্প ও অ্যালবাম দেখুন
                </span>
                <span className="lang-en font-label text-label-lg uppercase tracking-wider">
                  View Our Story Gallery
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

        {/* 9. CLOSING & FOOTER (#closing) */}
        <footer
          id="closing"
          className="relative py-section px-page-margin bg-emerald-ink text-paper text-center overflow-hidden border-t-4 border-turmeric"
        >
          <div className="absolute inset-0 pointer-events-none opacity-40" aria-hidden="true">
            <span className="absolute top-12 left-1/4 w-2 h-2 rounded-full bg-gold-lt anim-bob" />
            <span
              className="absolute top-28 right-1/3 w-1.5 h-1.5 rounded-full bg-turmeric anim-bob"
              style={{ animationDelay: '1s' }}
            />
            <span
              className="absolute bottom-20 left-1/3 w-2 h-2 rounded-full bg-gold-lt anim-bob"
              style={{ animationDelay: '1.8s' }}
            />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-gutter-lg">
            <div className="w-56 sm:w-64 h-56 sm:h-64 rounded-full overflow-hidden border-4 border-turmeric shadow-2xl bg-paper">
              <SafeImage
                src={IMAGES.medallionBn}
                alt="অভিজিৎ ও প্রগতি — Circular Bengali wedding medallion with Topor, Gathchora knot, and Sindoor Kouto"
                className="lang-bn w-full h-full object-cover object-center"
              />
              <SafeImage
                src={IMAGES.medallionEn}
                alt="Abhijit & Pragati — Circular English calligraphy wedding medallion with Topor, Gathchora knot, and Sindoor Kouto"
                className="lang-en w-full h-full object-cover object-center"
              />
            </div>

            <img
              src={IMAGES.kulo}
              referrerPolicy="no-referrer"
              alt=""
              aria-hidden="true"
              className="w-24 sm:w-28 h-auto anim-kulo drop-shadow-lg pointer-events-none select-none"
            />

            <blockquote className="font-body text-body-lg sm:text-headline-md text-paper text-balance leading-relaxed">
              <span className="lang-bn block">
                “দুটি হৃদয়ের মিলনে, দুটি পরিবারের বন্ধনে, শুরু হোক ভালোবাসার এক নতুন অধ্যায়।”
              </span>
              <span className="lang-en font-title italic text-title-lg text-gold-lt block mt-gutter-sm">
                “In the union of two hearts and the bond of two families, may a new chapter of love
                begin.”
              </span>
            </blockquote>

            <p className="font-headline text-headline-md text-gold-lt">
              <span className="lang-bn">আপনাদের সাদর আমন্ত্রণ।</span>
              <span className="lang-en font-title text-title-lg text-paper block">
                You are cordially invited.
              </span>
            </p>

            <div className="pt-gutter-md border-t border-turmeric-deep/50 w-full">
              <p className="font-title text-title-lg text-gold-lt">
                <span className="lang-bn">শুভ পরিণয় · </span>Shubho Porinoy · 02.03.2027
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};
