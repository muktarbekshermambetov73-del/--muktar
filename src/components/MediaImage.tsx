import { useState } from 'react';
import { Glasses } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#ECEAE4] text-[#5C5A55] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Glasses className="w-8 h-8 mb-3 stroke-[1.25] text-[#8C6D46]" />
        <span className="text-xs tracking-[0.12em] uppercase font-medium">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
