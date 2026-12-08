import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface FloralImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function FloralImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: FloralImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F6F0] via-[#E9D5D0]/35 to-[#173D32]/10 p-6 text-center text-[#173D32] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="h-8 w-8 text-[#B69A65] mb-3" strokeWidth={1.25} />
        <p className="font-editorial text-lg tracking-wide text-[#173D32] max-w-xs">{alt}</p>
        <span className="mt-1 text-xs uppercase tracking-[0.2em] text-[#173D32]/60">
          THE FLOWERS TOWN
        </span>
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
    />
  );
}
