import React from 'react';

interface WeddingMedallionProps {
  size?: 'cover' | 'footer';
}

export const WeddingMedallion: React.FC<WeddingMedallionProps> = ({ size = 'cover' }) => {
  const isFooter = size === 'footer';

  return (
    <div
      className={`relative w-full h-full rounded-full overflow-hidden flex flex-col items-center justify-center text-center select-none bg-gradient-to-br from-[#270834] via-[#4a185d] to-[#270834] ${
        isFooter ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      {/* Subtle Damask Alpona Mandala SVG Background */}
      <svg
        viewBox="0 0 320 320"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`medBgGrad-${size}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#6c2a85" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#3e134f" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#270834" stopOpacity="1" />
          </radialGradient>
          <linearGradient id={`medGold-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="50%" stopColor="#f2d27a" />
            <stop offset="100%" stopColor="#d99a0b" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="158" fill={`url(#medBgGrad-${size})`} />
        {/* Concentric Ornamental Alpona Rings */}
        <circle
          cx="160"
          cy="160"
          r="150"
          fill="none"
          stroke={`url(#medGold-${size})`}
          strokeWidth="2.5"
        />
        <circle
          cx="160"
          cy="160"
          r="142"
          fill="none"
          stroke="#f2d27a"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.8"
        />
        <circle
          cx="160"
          cy="160"
          r="128"
          fill="none"
          stroke="#d99a0b"
          strokeWidth="1"
          opacity="0.45"
        />
        {/* 12 Scalloped Lotus Petals Around Inner Rim */}
        <g fill="none" stroke="#f2d27a" strokeWidth="1" opacity="0.28">
          <circle cx="160" cy="160" r="102" strokeDasharray="10 6" />
          <path d="M160 22 C166 36 166 44 160 50 C154 44 154 36 160 22 Z" fill="#f2d27a" opacity="0.5" />
          <path d="M160 298 C166 284 166 276 160 270 C154 276 154 284 160 298 Z" fill="#f2d27a" opacity="0.5" />
          <path d="M22 160 C36 154 44 154 50 160 C44 166 36 166 22 160 Z" fill="#f2d27a" opacity="0.5" />
          <path d="M298 160 C284 154 276 154 270 160 C276 166 284 166 298 160 Z" fill="#f2d27a" opacity="0.5" />
        </g>
      </svg>

      {/* Top Traditional Bengali Motif: Topor + Gathchora Knot + Sindoor Kouto */}
      <div className={`relative z-10 flex items-center justify-center gap-2 ${isFooter ? 'mb-1' : 'mb-1.5 sm:mb-2'}`}>
        <svg viewBox="0 0 110 38" className={isFooter ? 'w-20 h-7' : 'w-24 sm:w-28 h-8 sm:h-9'} fill="none" aria-hidden="true">
          {/* Left: Topor */}
          <path d="M14 31 L24 7 L34 31 Z" fill="#fffaf0" stroke="#f2d27a" strokeWidth="1.6" />
          <ellipse cx="24" cy="32" rx="12" ry="3.2" fill="#f2d27a" stroke="#a87200" strokeWidth="1.2" />
          <circle cx="24" cy="6" r="2.2" fill="#d99a0b" />
          {/* Center: Gathchora Knot */}
          <path d="M44 21 C49 13 61 13 66 21 C61 29 49 29 44 21 Z" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.4" />
          <circle cx="55" cy="21" r="3.5" fill="#f2d27a" />
          {/* Right: Sindoor Kouto */}
          <rect x="76" y="18" width="20" height="14" rx="3" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.5" />
          <path d="M74 18 C74 9 98 9 98 18 Z" fill="#d99a0b" stroke="#fffaf0" strokeWidth="1.2" />
          <circle cx="86" cy="10" r="2" fill="#fffaf0" />
        </svg>
      </div>

      {/* Center Calligraphy: অভিজিৎ ও প্রগতি / Abhijit & Pragati */}
      <div className="relative z-10 flex flex-col items-center justify-center px-2">
        <span
          className={`lang-bn font-['Rajon_Shoily',serif] text-gold-lt tracking-wide drop-shadow ${
            isFooter ? 'text-xs sm:text-sm mb-0.5' : 'text-sm sm:text-base mb-1'
          }`}
        >
          ॥ শুভ পরিণয় ॥
        </span>
        <span
          className={`lang-en font-title italic text-gold-lt tracking-wide drop-shadow ${
            isFooter ? 'text-xs sm:text-sm mb-0.5' : 'text-sm sm:text-base mb-1'
          }`}
        >
          Shubho Porinoy
        </span>

        <h2
          className={`lang-bn font-['Rajon_Shoily',serif] font-bold leading-tight text-paper drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)] ${
            isFooter ? 'text-2xl sm:text-[1.75rem]' : 'text-[1.85rem] sm:text-[2.2rem]'
          }`}
          style={{
            textShadow: '0 2px 12px rgba(217, 154, 11, 0.45), 0 3px 6px rgba(0,0,0,0.6)',
          }}
        >
          অভিজিৎ
          <span className="block text-gold-lt text-lg sm:text-xl my-0.5">ও</span>
          প্রগতি
        </h2>

        <h2
          className={`lang-en font-title font-bold leading-tight text-paper drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)] ${
            isFooter ? 'text-2xl sm:text-[1.65rem]' : 'text-[1.75rem] sm:text-[2.1rem]'
          }`}
          style={{
            textShadow: '0 2px 12px rgba(217, 154, 11, 0.45), 0 3px 6px rgba(0,0,0,0.6)',
          }}
        >
          Abhijit
          <span className="block text-gold-lt text-lg sm:text-xl my-0.5">&amp;</span>
          Pragati
        </h2>

        {/* Bottom Ornamental Divider + Date */}
        <div className="mt-2 flex items-center justify-center gap-2 w-full">
          <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-gold-lt" />
          <span className="w-1.5 h-1.5 rotate-45 bg-turmeric" />
          <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-gold-lt" />
        </div>
        <p
          className={`mt-1 text-gold-lt/95 font-medium tracking-wider ${
            isFooter ? 'text-[11px]' : 'text-xs sm:text-[13px]'
          }`}
        >
          <span className="lang-bn font-body">১৬ই ফাল্গুন, ১৪৩৩ · ০১.০৩.২০২৭</span>
          <span className="lang-en font-label">1st March 2027</span>
        </p>
      </div>
    </div>
  );
};
