import { useState } from 'react';
import { Terminal } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Monochrome Visual',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0D0D10] border border-white/15 p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 flex items-center justify-center border border-white/20 mb-4">
          <Terminal className="w-5 h-5 text-white/80" strokeWidth={1.5} />
        </div>
        <span className="text-sm font-medium text-white/80">{fallbackTitle}</span>
        <span className="text-xs text-white/45 mt-1">{alt}</span>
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
