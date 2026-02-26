'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const destinations = [
    { name: 'Maldives', slug: 'maldives-tour', image: '/images/photo-1514282401047-d79a71a590e8.jpg', size: 'large' },
    { name: 'Dubai', slug: 'dubai-tour', image: '/images/photo-1518684079-3c830dcef090.jpg', size: 'small' },
    { name: 'Bali', slug: 'bali-tour', image: '/images/photo-1537996194471-e657df975ab4.jpg', size: 'small' },
    { name: 'Kerala', slug: 'kerala-tour', image: '/images/photo-1602216056096-3b40cc0c9944.jpg', size: 'tall' },
    { name: 'Thailand', slug: 'thailand-tour', image: '/images/photo-1552465011-b4e21bf6e79a.jpg', size: 'wide' },
];

export default function DestinationGallery() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            {destinations.map((dest, idx) => {
                let colSpan = 'col-span-1';
                let rowSpan = 'row-span-1';

                if (dest.size === 'large') {
                    colSpan = 'col-span-2 md:col-span-2';
                    rowSpan = 'row-span-2';
                } else if (dest.size === 'wide') {
                    colSpan = 'col-span-2 md:col-span-2';
                } else if (dest.size === 'tall') {
                    rowSpan = 'row-span-2';
                }

                return (
                    <Link
                        key={idx}
                        href={`/packages/${dest.slug}`}
                        className={`relative rounded-2xl overflow-hidden group ${colSpan} ${rowSpan}`}
                    >
                        <Image
                            src={dest.image}
                            alt={dest.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                        <div className="absolute inset-0 p-6 flex flex-col justify-end">
                            <h3 className="text-white font-bold font-serif text-2xl lg:text-3xl mb-1 translate-y-2 group-hover:translate-y-0 transition-transform">
                                {dest.name}
                            </h3>
                            <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all font-medium">
                                View Packages <ArrowUpRight size={18} />
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
