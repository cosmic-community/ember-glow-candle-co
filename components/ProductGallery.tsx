'use client';

import { useState } from 'react';

interface ProductGalleryProps {
  images: { url: string; imgix_url: string }[];
  productTitle: string;
}

export default function ProductGallery({
  images,
  productTitle,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-cream-100 rounded-2xl flex items-center justify-center text-8xl">
        🕯️
      </div>
    );
  }

  const activeImage = images[activeIndex];

  if (!activeImage) {
    return (
      <div className="aspect-square bg-cream-100 rounded-2xl flex items-center justify-center text-8xl">
        🕯️
      </div>
    );
  }

  return (
    <div>
      {/* Main Image */}
      <div className="aspect-square rounded-2xl overflow-hidden bg-cream-100 mb-4">
        <img
          src={`${activeImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
          alt={`${productTitle} - Image ${activeIndex + 1}`}
          width={600}
          height={600}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all ${
                idx === activeIndex
                  ? 'border-amber-500 ring-2 ring-amber-200'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                alt={`${productTitle} thumbnail ${idx + 1}`}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}