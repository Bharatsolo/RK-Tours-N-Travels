'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Star, GitCompareArrows } from 'lucide-react';
import { TourPackage } from '@/types';
import { formatCurrency } from '@/utils/formatCurrency';
import { getWhatsAppLink } from '@/data/contact';
import { useCompare } from '@/components/CompareProvider';

export default function PackageCard({ pkg }: { pkg: TourPackage }) {
    const { addToCompare, removeFromCompare, isInCompare } = useCompare();
    const inCompare = isInCompare(pkg.slug);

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

                {/* Compare Button */}
                <button
                    onClick={() => inCompare ? removeFromCompare(pkg.slug) : addToCompare(pkg.slug)}
                    className={`absolute top-4 right-4 p-2 rounded-full transition-all shadow-md ${inCompare
                            ? 'bg-accent text-white'
                            : 'bg-white/80 text-slate-600 hover:bg-white hover:text-accent'
                        }`}
                    title={inCompare ? 'Remove from compare' : 'Add to compare'}
                >
                    <GitCompareArrows size={16} />
                </button>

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

                {/* Pricing & CTA */}
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-400 line-through">
                            {formatCurrency(pkg.originalPrice)}
                        </p>
                        <p className="text-lg font-bold text-saffron leading-none">
                            {formatCurrency(pkg.price)}
                            <span className="text-[10px] text-slate-500 font-normal ml-1">/per person</span>
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Link
                            href={`/packages/${pkg.slug}`}
                            className="border border-primary text-primary hover:bg-primary hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                            View
                        </Link>
                        <a
                            href={getWhatsAppLink(`Hi, I'm interested in ${pkg.name}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
                        >
                            Chat
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
