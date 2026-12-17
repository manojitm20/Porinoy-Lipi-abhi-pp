import React, { useEffect, useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  fallbackText,
  className = '',
  alt = '',
  onError,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [rest.src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-ivory-2 text-turmeric-deep border border-turmeric/40 text-center p-2 ${className}`}
      >
        <span className="font-title text-sm italic">{fallbackText || alt || '✦'}</span>
      </div>
    );
  }

  return (
    <img
      {...rest}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
};
