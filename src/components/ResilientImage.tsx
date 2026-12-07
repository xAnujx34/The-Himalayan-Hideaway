import React, { useState } from 'react';
import { Mountain } from 'lucide-react';
import { IMAGE_ASSETS, ImageAssetKey, ResponsiveImageAsset } from '../data/images';

interface ResilientImageProps {
  asset?: ImageAssetKey | ResponsiveImageAsset;
  src?: string;
  alt: string;
  sizes?: string;
  width?: number;
  height?: number;
  className?: string;
  pictureClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = React.memo(
  ({
    asset,
    src,
    alt,
    sizes = '(max-width: 768px) 100vw, 50vw',
    width,
    height,
    className = '',
    pictureClassName = '',
    loading = 'lazy',
    decoding,
    fetchPriority = 'auto',
    fallbackTitle,
  }) => {
    const [hasError, setHasError] = useState(false);

    const resolvedAsset: ResponsiveImageAsset | undefined =
      typeof asset === 'string' ? IMAGE_ASSETS[asset] : asset;

    const finalSrc = resolvedAsset ? resolvedAsset.fallbackSrc : src || '';
    const finalWidth = width ?? resolvedAsset?.width;
    const finalHeight = height ?? resolvedAsset?.height;
    const finalDecoding = decoding ?? (loading === 'eager' ? 'sync' : 'async');

    if (hasError || !finalSrc) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant p-6 text-center ${className}`}
        >
          <Mountain className="w-8 h-8 text-tertiary/80" aria-hidden="true" />
          <span className="font-headline text-lg text-on-surface">
            {fallbackTitle || 'The Himalayan Hideaway'}
          </span>
        </div>
      );
    }

    if (resolvedAsset) {
      return (
        <picture className={pictureClassName || undefined}>
          <source type="image/avif" srcSet={resolvedAsset.avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={resolvedAsset.webpSrcSet} sizes={sizes} />
          <img
            src={finalSrc}
            alt={alt}
            width={finalWidth}
            height={finalHeight}
            loading={loading}
            decoding={finalDecoding}
            fetchPriority={fetchPriority}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={className}
          />
        </picture>
      );
    }

    return (
      <img
        src={finalSrc}
        alt={alt}
        width={finalWidth}
        height={finalHeight}
        loading={loading}
        decoding={finalDecoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }
);

ResilientImage.displayName = 'ResilientImage';
