import { useState } from 'react';
import { Award } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  style?: React.CSSProperties;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  style,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#052419] via-[#093827] to-[#0E4D36] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl border border-[#C99B3B]/40 bg-[#C99B3B]/10 flex items-center justify-center mb-3">
          <Award className="w-6 h-6 text-[#E5C16C]" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-[#F6E3B4]">
          {fallbackTitle || alt}
        </p>
        <p className="text-xs text-white/70 mt-1">SAMIM CHICKEN CENTER</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
