export interface TourPackage {
    slug: string;
    name: string;
    category: 'international' | 'domestic';
    duration: string;
    nights: number;
    days: number;
    price: number; // Offer Price
    originalPrice: number; // Cross-out price
    description: string;
    images: string[];
    highlights: string[];
    itinerary: { day: number; title: string; desc: string }[];
    inclusions: string[];
    exclusions: string[];
    isBestSeller?: boolean;
}

export interface ContactInfo {
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    mapUrl: string;
}
