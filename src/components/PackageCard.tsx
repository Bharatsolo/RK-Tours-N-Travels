'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Star } from 'lucide-react';
import { TourPackage } from '@/types';
import { getWhatsAppLink } from '@/data/contact';

export default function PackageCard({ pkg }: { pkg: TourPackage }) {

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col h-full">
            {/* Image Container */}
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={pkg.images[0]}
                    alt={pkg.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                {/* Best Seller Tag */}
                {pkg.isBestSeller && (
                    <div className="absolute top-4 left-4 bg-saffron text-white text-xs font-bold px-3 py-1 rounded shadow-md uppercase tracking-wider">
                        Best Seller
                    </div>
                )}


                {/* Location Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white text-sm font-medium">
                    <MapPin size={16} className="text-accent" />
                    {pkg.category === 'international' ? 'International' : 'India'}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-serif text-primary-dark mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                    {pkg.name}
                </h3>

                <div className="flex items-center gap-4 text-slate-500 text-xs mb-4">
                    <div className="flex items-center gap-1">
                        <Clock size={14} className="text-accent" />
                        {pkg.duration}
                    </div>
                    <div className="flex items-center gap-1">
                        <Star size={14} className="text-accent fill-accent" />
                        4.8 (120+ Reviews)
                    </div>
                </div>

                <p className="text-slate-600 text-sm mb-6 line-clamp-2 flex-grow">
                    {pkg.description}
                </p>

                {/* Actions */}
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <Link
                        href={`/packages/${pkg.slug}`}
                        className="flex-1 text-center border border-primary text-primary hover:bg-primary hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors mr-2"
                    >
                        View Details
                    </Link>
                    <a
                        href={getWhatsAppLink(`Hi, I'm enquiring about ${pkg.name}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
                    >
                        Enquire
                    </a>
                </div>
            </div>
        </div>
    );
}
