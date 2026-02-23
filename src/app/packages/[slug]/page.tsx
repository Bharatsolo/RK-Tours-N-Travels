import { notFound } from 'next/navigation';
import { MapPin, Clock, CheckCircle, XCircle } from 'lucide-react';
import { packages } from '@/data/packages';
import { formatCurrency } from '@/utils/formatCurrency';
import { getWhatsAppLink, contactInfo } from '@/data/contact';
import ImageGallery from '@/components/ImageGallery';

export async function generateStaticParams() {
    return packages.map((pkg) => ({
        slug: pkg.slug,
    }));
}

export default async function PackageDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const pkg = packages.find((p) => p.slug === slug);

    if (!pkg) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-cream pb-20">
            {/* HERO with Gallery */}
            <div className="pt-20 container-custom">
                <ImageGallery images={pkg.images} alt={pkg.name} />
            </div>

            {/* Package Header */}
            <div className="container-custom mt-6 mb-8">
                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-accent text-primary-dark font-bold px-3 py-1 rounded text-sm uppercase tracking-wide">
                        {pkg.category}
                    </span>
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded text-sm flex items-center gap-1">
                        <Clock size={16} /> {pkg.duration}
                    </span>
                    {pkg.isBestSeller && (
                        <span className="bg-saffron/10 text-saffron font-bold px-3 py-1 rounded text-sm">⭐ Best Seller</span>
                    )}
                </div>
                <h1 className="text-3xl md:text-5xl font-bold font-serif text-primary-dark mb-2">{pkg.name}</h1>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <MapPin size={16} className="text-accent" />
                    <span>{pkg.highlights.slice(0, 3).join(' • ')}</span>
                </div>
            </div>

            <div className="container-custom grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* LEFT CONTENT */}
                <div className="lg:col-span-2 space-y-12">
                    {/* Overview */}
                    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold font-serif text-primary-dark mb-4">Overview</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">{pkg.description}</p>
                    </section>

                    {/* Trip Highlights */}
                    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold font-serif text-primary-dark mb-6">Trip Highlights</h2>
                        <ul className="grid sm:grid-cols-2 gap-4">
                            {pkg.highlights.map((highlight, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-slate-700">
                                    <CheckCircle size={20} className="text-accent shrink-0" />
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Day-by-Day Itinerary */}
                    {pkg.itinerary.length > 0 && (
                        <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold font-serif text-primary-dark mb-8">Day-by-Day Itinerary</h2>
                            <div className="space-y-0">
                                {pkg.itinerary.map((item, idx) => (
                                    <div key={idx} className="relative pl-10 pb-8 last:pb-0 group">
                                        {idx < pkg.itinerary.length - 1 && (
                                            <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-gradient-to-b from-accent to-accent/20" />
                                        )}
                                        <div className="absolute left-0 top-0 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                                            {item.day}
                                        </div>
                                        <div className="bg-cream/50 rounded-lg p-4 border border-amber-100/50 hover:border-accent/30 transition-colors">
                                            <h4 className="font-bold text-primary-dark text-base mb-1">{item.title}</h4>
                                            <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Inclusions & Exclusions */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <section className="bg-green-50 p-6 rounded-xl border border-green-100">
                            <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                                <CheckCircle size={20} /> Inclusions
                            </h3>
                            <ul className="space-y-2">
                                {pkg.inclusions.map((item, idx) => (
                                    <li key={idx} className="text-sm text-green-900">• {item}</li>
                                ))}
                            </ul>
                        </section>

                        <section className="bg-red-50 p-6 rounded-xl border border-red-100">
                            <h3 className="font-bold text-red-800 mb-4 flex items-center gap-2">
                                <XCircle size={20} /> Exclusions
                            </h3>
                            <ul className="space-y-2">
                                {pkg.exclusions.map((item, idx) => (
                                    <li key={idx} className="text-sm text-red-900">• {item}</li>
                                ))}
                            </ul>
                        </section>
                    </div>
                </div>

                {/* RIGHT SIDEBAR (Sticky) */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                        <div className="mb-6">
                            <p className="text-slate-500 text-sm mb-1">Starting from</p>
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-bold text-primary-dark">{formatCurrency(pkg.price)}</span>
                                <span className="text-slate-400 line-through mb-1">{formatCurrency(pkg.originalPrice)}</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">per person on twin sharing</p>
                        </div>

                        <div className="space-y-4">
                            <a
                                href={getWhatsAppLink(`Hi RK Tours, I am interested in booking: ${pkg.name} (${pkg.duration})`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full text-center bg-[#25D366] hover:bg-green-600 text-white font-bold py-4 rounded-lg shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
                            >
                                Chat on WhatsApp
                            </a>
                            <a
                                href={`tel:${contactInfo.phone}`}
                                className="block w-full text-center border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 rounded-lg transition-colors"
                            >
                                Call: {contactInfo.phone}
                            </a>
                        </div>

                        <div className="mt-6 text-center text-xs text-slate-400">
                            *Prices subject to availability. Terms apply.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
