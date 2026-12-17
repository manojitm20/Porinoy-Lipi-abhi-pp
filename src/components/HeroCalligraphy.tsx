import React from 'react';
import { useAssets } from '../context/AssetsContext';
import { IMAGES } from '../data/weddingData';
import { SafeImage } from './SafeImage';

export const HeroCalligraphy: React.FC = () => {
  const { getAssetUrl } = useAssets();

  return (
    <div className="relative flex flex-col items-center justify-center text-center px-2 sm:px-6 py-1 select-none">
      {/* Bengali Calligraphy Artwork */}
      <SafeImage
        src={getAssetUrl('heroCalligraphyBn', IMAGES.heroCalligraphyBn)}
        alt="শুভ পরিণয় · অভিজিৎ ও প্রগতি"
        className="lang-bn w-full max-w-[310px] sm:max-w-[460px] md:max-w-[560px] h-auto mx-auto object-contain calligraphy-red-shadow"
      />

      {/* English Calligraphy Artwork */}
      <SafeImage
        src={getAssetUrl('heroCalligraphyEn', IMAGES.heroCalligraphyEn)}
        alt="Shubho Porinoy · Abhijit & Pragati"
        className="lang-en w-full max-w-[310px] sm:max-w-[460px] md:max-w-[560px] h-auto mx-auto object-contain calligraphy-red-shadow"
      />

      {/* Decorative Golden Ornamental Divider Below Calligraphy */}
      <div className="mt-2 sm:mt-3 flex items-center justify-center gap-2.5 w-full max-w-xs sm:max-w-sm">
        <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#d99a0b] to-[#a3172a]" />
        <span className="w-2.5 h-2.5 rotate-45 bg-[#d99a0b] border border-[#fffaf0] shadow-sm" />
        <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#d99a0b] to-[#a3172a]" />
      </div>
    </div>
  );
};
