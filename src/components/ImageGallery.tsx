'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ImageGalleryProps {
    images: string[];
    alt: string;
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="space-y-3">
            {/* Main Image */}
            <div className="relative h-[50vh] md:h-[60vh] w-full rounded-xl overflow-hidden shadow-2xl">
                <Image
                    src={images[activeIndex]}
                    alt={`${alt} - Photo ${activeIndex + 1}`}
                    fill
                    className="object-cover transition-all duration-500"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Photo counter */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                    {activeIndex + 1} / {images.length}
                </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`relative w-20 h-16 md:w-24 md:h-18 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${idx === activeIndex
                                    ? 'border-accent shadow-lg scale-105'
                                    : 'border-transparent opacity-60 hover:opacity-100'
                                }`}
                        >
                            <Image
                                src={img}
                                alt={`${alt} thumbnail ${idx + 1}`}
                                fill
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
