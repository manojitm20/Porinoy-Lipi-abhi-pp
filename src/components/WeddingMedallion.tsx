import React from 'react';
import { useAssets } from '../context/AssetsContext';
import { IMAGES } from '../data/weddingData';
import { SafeImage } from './SafeImage';

interface WeddingMedallionProps {
  size?: 'cover' | 'footer';
}

export const WeddingMedallion: React.FC<WeddingMedallionProps> = () => {
  const { getAssetUrl } = useAssets();

  return (
    <div className="relative w-full h-full rounded-full overflow-hidden flex flex-col items-center justify-center text-center select-none shadow-2xl bg-[#270834]">
      <SafeImage
        src={getAssetUrl('medallionBn', IMAGES.medallionBn)}
        alt="অভিজিৎ ও প্রগতি — Bengali Wedding Medallion"
        className="lang-bn w-full h-full object-cover object-center"
      />
      <SafeImage
        src={getAssetUrl('medallionEn', IMAGES.medallionEn)}
        alt="Abhijit & Pragati — English Wedding Medallion"
        className="lang-en w-full h-full object-cover object-center"
      />
    </div>
  );
};
