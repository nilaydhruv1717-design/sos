import React, { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  style?: React.CSSProperties;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'eager',
  decoding = 'async',
  style,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-surface-container text-deep-navy p-4 text-center rounded-lg border border-outline-variant"
        role="img"
        aria-label={fallbackLabel || alt}
      >
        <span className="material-symbols-outlined text-headline-lg text-primary mb-1" aria-hidden="true">
          image_not_supported
        </span>
        <span className="font-label text-label-sm">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
