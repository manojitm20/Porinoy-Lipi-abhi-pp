import React from 'react';

export const HeroCalligraphy: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center text-center px-2 sm:px-6 py-2 select-none">
      {/* Ornate Crown Crest: Topor + Gathchora Knot + Sindoor Kouto */}
      <div className="mb-2 sm:mb-3 flex items-center justify-center">
        <svg
          viewBox="0 0 220 56"
          className="w-40 sm:w-52 md:w-56 h-auto drop-shadow-[0_4px_10px_rgba(39,8,52,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroGoldCrest" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="45%" stopColor="#d99a0b" />
              <stop offset="100%" stopColor="#a87200" />
            </linearGradient>
          </defs>
          {/* Decorative Side Flourishes */}
          <path
            d="M12 36 Q38 18 62 32"
            stroke="url(#heroGoldCrest)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M208 36 Q182 18 158 32"
            stroke="url(#heroGoldCrest)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Left: Topor */}
          <path d="M68 42 L80 10 L92 42 Z" fill="#fffaf0" stroke="#d99a0b" strokeWidth="2" />
          <ellipse cx="80" cy="43" rx="14" ry="3.8" fill="#f2d27a" stroke="#a87200" strokeWidth="1.5" />
          <circle cx="80" cy="8" r="2.6" fill="#a3172a" />
          {/* Center: Gathchora Knot */}
          <path d="M98 28 C104 18 116 18 122 28 C116 38 104 38 98 28 Z" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.8" />
          <circle cx="110" cy="28" r="4.2" fill="#f2d27a" />
          {/* Right: Sindoor Kouto */}
          <rect x="128" y="25" width="24" height="17" rx="4" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.8" />
          <path d="M125 25 C125 14 155 14 155 25 Z" fill="#d99a0b" stroke="#7a0f1d" strokeWidth="1.4" />
          <circle cx="140" cy="14" r="2.4" fill="#fffaf0" />
        </svg>
      </div>

      {/* Bengali Calligraphy */}
      <div className="lang-bn flex flex-col items-center">
        <p
          className="font-['Rajon_Shoily',serif] text-2xl sm:text-3xl md:text-4xl font-bold text-[#a3172a] tracking-wide mb-1"
          style={{
            textShadow:
              '0 1px 0 #f2d27a, 0 -1px 0 #f2d27a, 1px 0 0 #f2d27a, -1px 0 0 #f2d27a, 0 5px 14px rgba(39,8,52,0.28)',
          }}
        >
          শুভ পরিণয়
        </p>

        <h1
          className="font-['Rajon_Shoily',serif] text-[2.45rem] sm:text-6xl md:text-[4.35rem] font-extrabold text-[#a3172a] leading-[1.16] tracking-normal"
          style={{
            textShadow:
              '0 1.5px 0 #f2d27a, 0 -1.5px 0 #f2d27a, 1.5px 0 0 #f2d27a, -1.5px 0 0 #f2d27a, 0 8px 22px rgba(91,33,112,0.32)',
          }}
        >
          অভিজিৎ <span className="text-[#5b2170] inline-block mx-0.5 sm:mx-1">ও</span> প্রগতি
        </h1>
      </div>

      {/* English Calligraphy */}
      <div className="lang-en flex flex-col items-center">
        <p
          className="font-title italic text-2xl sm:text-3xl md:text-4xl font-bold text-[#a3172a] tracking-wide mb-1"
          style={{
            textShadow:
              '0 1px 0 #f2d27a, 0 -1px 0 #f2d27a, 1px 0 0 #f2d27a, -1px 0 0 #f2d27a, 0 5px 14px rgba(39,8,52,0.28)',
          }}
        >
          Shubho Porinoy
        </p>

        <h1
          className="font-title font-extrabold text-4xl sm:text-6xl md:text-[4.2rem] text-[#a3172a] leading-[1.15] tracking-wide"
          style={{
            textShadow:
              '0 1.5px 0 #f2d27a, 0 -1.5px 0 #f2d27a, 1.5px 0 0 #f2d27a, -1.5px 0 0 #f2d27a, 0 8px 22px rgba(91,33,112,0.32)',
          }}
        >
          Abhijit <span className="text-[#5b2170] inline-block mx-1">&amp;</span> Pragati
        </h1>
      </div>

      {/* Decorative Golden Ornamental Divider Below Calligraphy */}
      <div className="mt-2 sm:mt-3 flex items-center justify-center gap-2.5 w-full max-w-xs sm:max-w-sm">
        <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#d99a0b] to-[#a3172a]" />
        <span className="w-2.5 h-2.5 rotate-45 bg-[#d99a0b] border border-[#fffaf0] shadow-sm" />
        <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#d99a0b] to-[#a3172a]" />
      </div>
    </div>
  );
};
