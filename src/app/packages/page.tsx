import Link from 'next/link';
import PackageCard from '@/components/PackageCard';
import { packages } from '@/data/packages';

export default async function PackagesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
    const { category } = await searchParams;
    const filteredPackages = category
        ? packages.filter(p => p.category === category)
        : packages;

    return (
        <div className="pt-24 min-h-screen bg-cream">
            <div className="container-custom section-padding">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary-dark">
                        {category === 'international' ? 'International Packages' : category === 'domestic' ? 'Domestic Packages' : 'All Tour Packages'}
                    </h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Explore our handpicked itineraries for the most beautiful destinations.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex justify-center gap-4 mb-12">
                    <Link
                        href="/packages"
                        className={`px-6 py-2 rounded-full font-medium transition-colors ${!category ? 'bg-primary text-white' : 'bg-white text-slate-600 hover:bg-gray-100'}`}
                    >
                        All
                    </Link>
                    <Link
                        href="/packages?category=international"
                        className={`px-6 py-2 rounded-full font-medium transition-colors ${category === 'international' ? 'bg-primary text-white' : 'bg-white text-slate-600 hover:bg-gray-100'}`}
                    >
                        International
                    </Link>
                    <Link
                        href="/packages?category=domestic"
                        className={`px-6 py-2 rounded-full font-medium transition-colors ${category === 'domestic' ? 'bg-primary text-white' : 'bg-white text-slate-600 hover:bg-gray-100'}`}
                    >
                        Domestic
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPackages.map((pkg) => (
                        <PackageCard key={pkg.slug} pkg={pkg} />
                    ))}
                </div>

                {filteredPackages.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                        No packages found in this category.
                    </div>
                )}
            </div>
        </div>
    );
}
