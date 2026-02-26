import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function TopBanner() {
    return (
        <div className="bg-primary-dark text-white py-2 px-4 relative z-50">
            <div className="container-custom flex items-center justify-center text-sm gap-2">
                <Sparkles size={16} className="text-accent hidden sm:block" />
                <span className="font-medium text-center">
                    ☀️ Taking bookings for Summer 2026! Limited slots available for premium packages.
                </span>
                <Link
                    href="/contact"
                    className="font-bold text-accent hover:text-white underline decoration-accent hover:decoration-white transition-colors flex items-center gap-1 shrink-0 ml-1"
                >
                    Book Now <ArrowRight size={14} />
                </Link>
            </div>
        </div>
    );
}
