'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { useCompare } from '@/components/CompareProvider';
import { packages } from '@/data/packages';
import { formatCurrency } from '@/utils/formatCurrency';
import { getWhatsAppLink } from '@/data/contact';

export default function ComparePage() {
    const { compareList, removeFromCompare, clearCompare } = useCompare();
    const comparePackages = packages.filter(p => compareList.includes(p.slug));

    if (comparePackages.length === 0) {
        return (
            <div className="pt-24 min-h-screen bg-cream pb-20">
                <div className="container-custom section-padding text-center">
                    <h1 className="text-3xl md:text-4xl font-bold font-serif text-primary-dark mb-4">Compare Packages</h1>
                    <p className="text-slate-500 mb-8">You haven&apos;t added any packages to compare yet.</p>
                    <Link href="/packages" className="btn-primary inline-block">Browse Packages</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom section-padding">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Link href="/packages" className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors mb-4">
                            <ArrowLeft size={18} /> Back to Packages
                        </Link>
                        <h1 className="text-3xl md:text-4xl font-bold font-serif text-primary-dark">Compare Packages</h1>
                    </div>
                    <button onClick={clearCompare} className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
                        <Trash2 size={14} /> Clear All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                        {/* Package Images & Names */}
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="p-4 text-left text-sm font-bold text-slate-500 w-36">Package</th>
                                {comparePackages.map(pkg => (
                                    <th key={pkg.slug} className="p-4 text-center min-w-[220px]">
                                        <div className="relative h-32 rounded-lg overflow-hidden mb-3">
                                            <Image src={pkg.images[0]} alt={pkg.name} fill className="object-cover" />
                                        </div>
                                        <h3 className="font-bold text-primary-dark text-sm">{pkg.name}</h3>
                                        <button
                                            onClick={() => removeFromCompare(pkg.slug)}
                                            className="text-xs text-red-400 hover:text-red-600 mt-1"
                                        >
                                            Remove
                                        </button>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {/* Price */}
                            <tr className="border-b border-gray-50 bg-cream/30">
                                <td className="p-4 font-bold text-sm text-slate-500">Price</td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-center">
                                        <span className="text-xl font-bold text-primary-dark">{formatCurrency(pkg.price)}</span>
                                        <span className="block text-xs text-slate-400 line-through">{formatCurrency(pkg.originalPrice)}</span>
                                    </td>
                                ))}
                            </tr>
                            {/* Duration */}
                            <tr className="border-b border-gray-50">
                                <td className="p-4 font-bold text-sm text-slate-500">Duration</td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-center text-sm text-slate-700">{pkg.duration}</td>
                                ))}
                            </tr>
                            {/* Category */}
                            <tr className="border-b border-gray-50 bg-cream/30">
                                <td className="p-4 font-bold text-sm text-slate-500">Category</td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-center">
                                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${pkg.category === 'international' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                            {pkg.category}
                                        </span>
                                    </td>
                                ))}
                            </tr>
                            {/* Highlights */}
                            <tr className="border-b border-gray-50">
                                <td className="p-4 font-bold text-sm text-slate-500 align-top">Highlights</td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-left">
                                        <ul className="space-y-1">
                                            {pkg.highlights.map((h, i) => (
                                                <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                                                    <CheckCircle size={12} className="text-accent shrink-0" /> {h}
                                                </li>
                                            ))}
                                        </ul>
                                    </td>
                                ))}
                            </tr>
                            {/* Inclusions */}
                            <tr className="border-b border-gray-50 bg-cream/30">
                                <td className="p-4 font-bold text-sm text-slate-500 align-top">Inclusions</td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-left">
                                        <ul className="space-y-1">
                                            {pkg.inclusions.map((inc, i) => (
                                                <li key={i} className="flex items-center gap-2 text-xs text-green-700">
                                                    <CheckCircle size={12} className="shrink-0" /> {inc}
                                                </li>
                                            ))}
                                        </ul>
                                    </td>
                                ))}
                            </tr>
                            {/* Exclusions */}
                            <tr className="border-b border-gray-50">
                                <td className="p-4 font-bold text-sm text-slate-500 align-top">Exclusions</td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-left">
                                        <ul className="space-y-1">
                                            {pkg.exclusions.map((exc, i) => (
                                                <li key={i} className="flex items-center gap-2 text-xs text-red-600">
                                                    <XCircle size={12} className="shrink-0" /> {exc}
                                                </li>
                                            ))}
                                        </ul>
                                    </td>
                                ))}
                            </tr>
                            {/* Actions */}
                            <tr>
                                <td className="p-4"></td>
                                {comparePackages.map(pkg => (
                                    <td key={pkg.slug} className="p-4 text-center space-y-2">
                                        <Link href={`/packages/${pkg.slug}`} className="block bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors">
                                            View Details
                                        </Link>
                                        <a
                                            href={getWhatsAppLink(`Hi, I want to book: ${pkg.name}`)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block bg-[#25D366] hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors"
                                        >
                                            Book on WhatsApp
                                        </a>
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
