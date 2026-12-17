import React from 'react';
import { useAssets } from '../context/AssetsContext';
import { IMAGES } from '../data/weddingData';
import { SafeImage } from './SafeImage';

export const SwastikWatermarkSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getAssetUrl } = useAssets();
  return (
    <SafeImage
      src={getAssetUrl('swastik', IMAGES.swastik)}
      alt=""
      aria-hidden="true"
      className={`max-w-full h-auto object-contain ${className}`}
    />
  );
};

export const MandapPillarSvg: React.FC<{ side: 'left' | 'right'; className?: string }> = ({
  side,
  className = '',
}) => {
  const { getAssetUrl } = useAssets();
  const key = side === 'left' ? 'pillarLeft' : 'pillarRight';
  const fallback = side === 'left' ? IMAGES.pillarLeft : IMAGES.pillarRight;
  return (
    <SafeImage
      src={getAssetUrl(key, fallback)}
      alt=""
      aria-hidden="true"
      className={`max-w-full h-full w-auto object-contain ${
        side === 'left' ? 'object-left' : 'object-right'
      } ${className}`}
    />
  );
};

export const ButterflySvg: React.FC<{
  variant?: 1 | 2;
  className?: string;
  style?: React.CSSProperties;
}> = ({ variant = 1, className = '', style }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl(variant === 1 ? 'butterfly1' : 'butterfly2');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
        style={style}
      />
    );
  }
  return (
    <svg viewBox="0 0 80 68" className={className} style={style} fill="none" aria-hidden="true">
      <path
        d="M40 30 C28 6 4 8 8 28 C12 42 28 38 40 34 Z"
        fill={variant === 1 ? '#d99a0b' : '#a3172a'}
        stroke="#f2d27a"
        strokeWidth="1.8"
      />
      <path
        d="M40 30 C52 6 76 8 72 28 C68 42 52 38 40 34 Z"
        fill={variant === 1 ? '#d99a0b' : '#a3172a'}
        stroke="#f2d27a"
        strokeWidth="1.8"
      />
      <path
        d="M40 34 C26 38 14 54 24 60 C34 64 38 48 40 38 Z"
        fill={variant === 1 ? '#5b2170' : '#d99a0b'}
        stroke="#f2d27a"
        strokeWidth="1.5"
      />
      <path
        d="M40 34 C54 38 66 54 56 60 C46 64 42 48 40 38 Z"
        fill={variant === 1 ? '#5b2170' : '#d99a0b'}
        stroke="#f2d27a"
        strokeWidth="1.5"
      />
      <ellipse cx="40" cy="36" rx="3" ry="13" fill="#270834" />
      <path
        d="M39 24 Q33 14 29 12 M41 24 Q47 14 51 12"
        stroke="#270834"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const ToporSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('topor');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 96 72" className={className} fill="none" aria-hidden="true">
      <path d="M22 58 L48 10 L74 58 Z" fill="#fffaf0" stroke="#d99a0b" strokeWidth="2.5" />
      <path d="M31 44 L48 16 L65 44" fill="none" stroke="#f2d27a" strokeWidth="1.5" />
      <ellipse cx="48" cy="59" rx="30" ry="7" fill="#f2d27a" stroke="#a87200" strokeWidth="2" />
      <circle cx="48" cy="9" r="4" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.2" />
      <circle cx="38" cy="59" r="2.2" fill="#a3172a" />
      <circle cx="48" cy="59" r="2.2" fill="#5b2170" />
      <circle cx="58" cy="59" r="2.2" fill="#a3172a" />
    </svg>
  );
};

export const SindoorKoutoSvg: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('sindoorKouto');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
        style={style}
      />
    );
  }
  return (
    <svg viewBox="0 0 72 64" className={className} style={style} fill="none" aria-hidden="true">
      <rect x="16" y="30" width="40" height="24" rx="5" fill="#a3172a" stroke="#f2d27a" strokeWidth="2.2" />
      <path d="M12 30 C12 14 60 14 60 30 Z" fill="#d99a0b" stroke="#7a0f1d" strokeWidth="1.8" />
      <circle cx="36" cy="13" r="4" fill="#fffaf0" stroke="#a87200" strokeWidth="1.5" />
      <ellipse cx="36" cy="42" rx="10" ry="4" fill="#f2d27a" opacity="0.4" />
    </svg>
  );
};

export const GroomPortraitArt: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('groom');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt="পাত্র অভিজিৎ মাইতি — Groom Abhijit Maity"
        className={className}
      />
    );
  }
  return (
    <svg viewBox="0 0 240 296" className={className} fill="none" aria-label="পাত্র অভিজিৎ মাইতি — Groom Abhijit Maity">
      <defs>
        <radialGradient id="groomBg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="55%" stopColor="#f4ecd8" />
          <stop offset="100%" stopColor="#d99a0b" stopOpacity="0.45" />
        </radialGradient>
        <linearGradient id="groomShawl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5b2170" />
          <stop offset="100%" stopColor="#3e134f" />
        </linearGradient>
      </defs>
      <rect width="240" height="296" fill="url(#groomBg)" />
      <circle cx="120" cy="108" r="72" fill="none" stroke="#d99a0b" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.45" />
      <circle cx="120" cy="108" r="56" fill="#fffaf0" opacity="0.55" />

      <path d="M36 296 C38 228 70 198 120 198 C170 198 202 228 204 296 Z" fill="#fffaf0" stroke="#d99a0b" strokeWidth="2.5" />
      <path d="M98 198 L120 218 L142 198" fill="none" stroke="#d99a0b" strokeWidth="3" />
      <line x1="120" y1="218" x2="120" y2="274" stroke="#d99a0b" strokeWidth="2.5" strokeDasharray="4 4" />
      <path d="M62 212 C74 235 84 268 88 296 L64 296 C54 265 48 238 62 212 Z" fill="url(#groomShawl)" stroke="#f2d27a" strokeWidth="2" />
      <path d="M178 212 C166 235 156 268 152 296 L176 296 C186 265 192 238 178 212 Z" fill="url(#groomShawl)" stroke="#f2d27a" strokeWidth="2" />
      <path d="M84 205 Q120 264 156 205" fill="none" stroke="#d99a0b" strokeWidth="10" strokeLinecap="round" />
      <path d="M84 205 Q120 264 156 205" fill="none" stroke="#fffaf0" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />

      <rect x="106" y="170" width="28" height="32" rx="10" fill="#e8b896" />
      <ellipse cx="120" cy="128" rx="40" ry="48" fill="#f1c5a4" stroke="#c8926e" strokeWidth="1.5" />
      <path d="M80 120 C78 86 96 72 120 72 C144 72 162 86 160 120 C150 96 135 90 120 92 C102 90 90 98 80 120 Z" fill="#270834" />
      <path d="M96 116 Q104 112 112 116" stroke="#270834" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M128 116 Q136 112 144 116" stroke="#270834" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="104" cy="124" r="3.5" fill="#270834" />
      <circle cx="136" cy="124" r="3.5" fill="#270834" />
      <path d="M118 98 L120 110 L122 98 Z" fill="#fffaf0" />
      <circle cx="120" cy="112" r="2.2" fill="#a3172a" />
      <path d="M108 148 Q120 157 132 148" stroke="#7a1e2b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M88 86 L120 28 L152 86 Z" fill="#fffaf0" stroke="#d99a0b" strokeWidth="2.5" />
      <ellipse cx="120" cy="86" rx="36" ry="7" fill="#f2d27a" stroke="#a87200" strokeWidth="2" />
      <circle cx="120" cy="26" r="4.5" fill="#a3172a" />
    </svg>
  );
};

export const OrnatePlaqueBgSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('ornateLabel');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`object-fill ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 420 220" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="plaqueGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a0f1d" />
          <stop offset="50%" stopColor="#a3172a" />
          <stop offset="100%" stopColor="#5b2170" />
        </linearGradient>
      </defs>
      <path
        d="M24 8 H396 L412 24 V196 L396 212 H24 L8 196 V24 Z"
        fill="url(#plaqueGrad)"
        stroke="#d99a0b"
        strokeWidth="4"
      />
      <path
        d="M32 18 H388 L402 32 V188 L388 202 H32 L18 188 V32 Z"
        fill="none"
        stroke="#f2d27a"
        strokeWidth="1.5"
        strokeDasharray="6 4"
      />
      <circle cx="24" cy="24" r="4" fill="#f2d27a" />
      <circle cx="396" cy="24" r="4" fill="#f2d27a" />
      <circle cx="24" cy="196" r="4" fill="#f2d27a" />
      <circle cx="396" cy="196" r="4" fill="#f2d27a" />
    </svg>
  );
};

export const MangalKalashSvg: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('mangalKalash');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
        style={style}
      />
    );
  }
  return (
    <svg viewBox="0 0 80 96" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M40 34 C24 14 14 22 26 36" fill="#3b7a3e" stroke="#f2d27a" strokeWidth="1.2" />
      <path d="M40 34 C56 14 66 22 54 36" fill="#3b7a3e" stroke="#f2d27a" strokeWidth="1.2" />
      <circle cx="40" cy="26" r="12" fill="#6b5636" stroke="#d99a0b" strokeWidth="1.5" />
      <path d="M26 38 H54 L50 48 C62 56 62 78 46 86 H34 C18 78 18 56 30 48 Z" fill="#d99a0b" stroke="#a87200" strokeWidth="2" />
      <ellipse cx="40" cy="38" rx="15" ry="3.5" fill="#f2d27a" />
      <path d="M40 58 V74 M32 66 H48" stroke="#a3172a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

export const PalkiSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('palki');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 220 100" className={className} fill="none" aria-hidden="true">
      <line x1="6" y1="62" x2="214" y2="62" stroke="#a87200" strokeWidth="5" strokeLinecap="round" />
      <path d="M58 62 L66 28 Q110 10 154 28 L162 62 Z" fill="#a3172a" stroke="#f2d27a" strokeWidth="2.5" />
      <rect x="64" y="62" width="92" height="22" rx="4" fill="#d99a0b" stroke="#7a0f1d" strokeWidth="2" />
      <rect x="86" y="34" width="48" height="24" rx="4" fill="#fffaf0" stroke="#f2d27a" strokeWidth="1.5" />
      <circle cx="32" cy="48" r="7" fill="#5b2170" />
      <path d="M24 88 L28 58 L38 58 L40 88" stroke="#5b2170" strokeWidth="5" strokeLinecap="round" />
      <circle cx="188" cy="48" r="7" fill="#5b2170" />
      <path d="M180 88 L184 58 L194 58 L196 88" stroke="#5b2170" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

export const PankhaSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('pankha');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 110 120" className={className} fill="none" aria-hidden="true">
      <path d="M55 12 C22 12 10 46 28 74 C38 88 50 88 55 88 C60 88 72 88 82 74 C100 46 88 12 55 12 Z" fill="#a3172a" stroke="#d99a0b" strokeWidth="3.5" />
      <circle cx="55" cy="50" r="20" fill="#f2d27a" stroke="#5b2170" strokeWidth="2" />
      <circle cx="55" cy="50" r="8" fill="#5b2170" />
      <line x1="55" y1="88" x2="55" y2="116" stroke="#a87200" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

export const TempleBellSvg: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('templeBell');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
        style={style}
      />
    );
  }
  return (
    <svg viewBox="0 0 56 76" className={className} style={style} fill="none" aria-hidden="true">
      <line x1="28" y1="0" x2="28" y2="16" stroke="#a87200" strokeWidth="3" />
      <path d="M28 16 C16 16 12 36 8 54 H48 C44 36 40 16 28 16 Z" fill="#d99a0b" stroke="#a87200" strokeWidth="2" />
      <ellipse cx="28" cy="54" rx="20" ry="4.5" fill="#f2d27a" stroke="#a87200" strokeWidth="1.5" />
      <circle cx="28" cy="60" r="4" fill="#a3172a" />
    </svg>
  );
};

export const DiyaSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('diya');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <path d="M40 12 C48 26 48 36 40 42 C32 36 32 26 40 12 Z" fill="#d99a0b" className="anim-flame" />
      <path d="M40 20 C44 28 44 34 40 38 C36 34 36 28 40 20 Z" fill="#fffaf0" className="anim-flame" />
      <path d="M16 44 H64 C60 60 50 66 40 66 C30 66 20 60 16 44 Z" fill="#a3172a" stroke="#f2d27a" strokeWidth="2" />
      <ellipse cx="40" cy="68" rx="14" ry="3.5" fill="#d99a0b" />
    </svg>
  );
};

export const ShankhaSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('shankha');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 96 64" className={className} fill="none" aria-hidden="true">
      <path d="M14 40 C14 22 44 10 72 24 C84 30 84 44 68 50 C44 58 14 52 14 40 Z" fill="#fffaf0" stroke="#d99a0b" strokeWidth="2.5" />
      <path d="M28 24 Q34 38 28 50 M42 19 Q50 38 42 53 M56 20 Q64 36 56 50" stroke="#a3172a" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
};

export const SehnaiSvg: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('sehnai');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
        style={style}
      />
    );
  }
  return (
    <svg viewBox="0 0 110 64" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M14 34 L82 22 L98 12 V52 L82 42 L14 34 Z" fill="#a3172a" stroke="#f2d27a" strokeWidth="2.2" />
      <circle cx="38" cy="32" r="2.2" fill="#f2d27a" />
      <circle cx="48" cy="31" r="2.2" fill="#f2d27a" />
      <circle cx="58" cy="30" r="2.2" fill="#f2d27a" />
      <rect x="8" y="31" width="10" height="6" rx="2" fill="#f2d27a" />
    </svg>
  );
};

export const GatraHaridraSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('gatraHaridra');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 90 80" className={className} fill="none" aria-hidden="true">
      <path d="M16 42 H74 C70 62 56 70 45 70 C34 70 20 62 16 42 Z" fill="#fffaf0" stroke="#5b2170" strokeWidth="2.5" />
      <path d="M24 42 C30 24 60 24 66 42 Z" fill="#f2d27a" stroke="#a87200" strokeWidth="1.5" />
      <circle cx="62" cy="24" r="9" fill="#d99a0b" stroke="#a3172a" strokeWidth="1.5" />
      <path d="M24 26 C34 12 48 16 44 30 Z" fill="#3b7a3e" />
    </svg>
  );
};

export const ShubhoBibahoSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('shubhoBibaho');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 96 72" className={className} fill="none" aria-hidden="true">
      <path d="M12 52 L28 14 L44 52 Z" fill="#fffaf0" stroke="#d99a0b" strokeWidth="2" />
      <ellipse cx="28" cy="53" rx="18" ry="4.5" fill="#f2d27a" stroke="#a87200" strokeWidth="1.5" />
      <rect x="54" y="34" width="28" height="18" rx="4" fill="#a3172a" stroke="#f2d27a" strokeWidth="2" />
      <path d="M51 34 C51 20 85 20 85 34 Z" fill="#d99a0b" stroke="#7a0f1d" strokeWidth="1.5" />
    </svg>
  );
};

export const BoubhatCoupleSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('boubhatCouple');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 90 80" className={className} fill="none" aria-hidden="true">
      <circle cx="34" cy="24" r="10" fill="#5b2170" stroke="#f2d27a" strokeWidth="1.5" />
      <path d="M18 66 C18 42 50 42 50 66 Z" fill="#5b2170" stroke="#f2d27a" strokeWidth="1.5" />
      <circle cx="58" cy="26" r="9" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.5" />
      <path d="M42 66 C42 44 74 44 74 66 Z" fill="#a3172a" stroke="#f2d27a" strokeWidth="1.5" />
    </svg>
  );
};

export const KuloSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('kulo');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 110 90" className={className} fill="none" aria-hidden="true">
      <path
        d="M22 18 H88 L96 72 C96 80 86 82 55 82 C24 82 14 80 14 72 Z"
        fill="#d99a0b"
        stroke="#f2d27a"
        strokeWidth="3"
      />
      <path d="M28 24 H82 L88 68 C88 73 78 75 55 75 C32 75 22 73 22 68 Z" fill="#a3172a" stroke="#fffaf0" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="55" cy="48" r="12" fill="#f2d27a" />
      <circle cx="55" cy="48" r="5" fill="#fffaf0" />
    </svg>
  );
};

export const GramophoneSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { getCustomAssetUrl } = useAssets();
  const customUrl = getCustomAssetUrl('gramophone');
  if (customUrl) {
    return (
      <SafeImage
        src={customUrl}
        alt=""
        aria-hidden="true"
        className={`max-w-full h-auto object-contain ${className}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <rect x="14" y="42" width="36" height="12" rx="3" fill="#a87200" stroke="#f2d27a" strokeWidth="2" />
      <ellipse cx="32" cy="41" rx="14" ry="3.5" fill="#270834" />
      <path d="M42 40 V26 C42 18 22 12 16 14 C12 20 14 30 22 30 C30 30 34 24 42 26" fill="#f2d27a" stroke="#d99a0b" strokeWidth="1.8" />
    </svg>
  );
};
