import { useState } from 'react';
import { BlossomIcon } from './Decorations';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  zoom?: string;
}

export function ProductImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  zoom,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FCE4EC] via-[#FFF8F0] to-[#DCC6F1]/60 text-[#C94C65] p-6 text-center ${className}`}
      >
        <BlossomIcon className="w-8 h-8 text-[#C94C65]/70" />
        <span className="font-display text-sm text-[#3D212B]/80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover transition-transform duration-500 ease-out ${className}`}
      style={{
        objectPosition,
        transform: zoom ? `scale(${zoom})` : undefined,
      }}
    />
  );
}
