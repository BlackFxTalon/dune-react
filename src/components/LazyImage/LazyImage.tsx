import { useState } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  webpSrc?: string;
}

export const LazyImage = ({ src, alt, className, webpSrc }: LazyImageProps) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <picture>
      {webpSrc ? <source srcSet={webpSrc} type="image/webp" /> : null}
      <img
        className={className}
        src={imgSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => {
          if (imgSrc !== '/images/backgrounds/dune-hero.jpg') {
            setImgSrc('/images/backgrounds/dune-hero.jpg');
          }
        }}
      />
    </picture>
  );
};
