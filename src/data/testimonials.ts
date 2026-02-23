export interface Testimonial {
    name: string;
    location: string;
    rating: number;
    text: string;
    packageName: string;
}

export const testimonials: Testimonial[] = [
    {
        name: 'Priya Sharma',
        location: 'Delhi',
        rating: 5,
        text: 'Booked the Dubai package for our anniversary. Everything was perfectly arranged — hotel, desert safari, Burj Khalifa tickets. RK Tours N Travels made our trip truly special!',
        packageName: 'Dazzling Dubai'
    },
    {
        name: 'Rahul Verma',
        location: 'Mumbai',
        rating: 5,
        text: 'Kerala houseboat experience was magical! The team arranged everything from pick-up to drop-off. Munnar tea gardens were breathtaking. Will definitely book again.',
        packageName: 'Gods Own Country: Kerala'
    },
    {
        name: 'Sneha Reddy',
        location: 'Hyderabad',
        rating: 5,
        text: 'Went to Bali with my husband. The private pool villa, Jimbaran sunset dinner — everything was dreamy. Thank you RK Tours N Travels for the best honeymoon!',
        packageName: 'Beautiful Bali'
    },
    {
        name: 'Amit Patel',
        location: 'Ahmedabad',
        rating: 4,
        text: 'Thailand trip with friends was amazing! Coral Island, Alcazar show, everything was well-organized. Great value for money. Only wish we had one more day!',
        packageName: 'Amazing Thailand'
    },
    {
        name: 'Kavitha Nair',
        location: 'Bengaluru',
        rating: 5,
        text: 'Family trip to Singapore was hassle-free. Kids loved Universal Studios and Night Safari. RK Tours N Travels handled everything perfectly. Highly recommend!',
        packageName: 'Splendid Singapore'
    },
    {
        name: 'Rajesh Kumar',
        location: 'Kolkata',
        rating: 5,
        text: 'The Varanasi spiritual tour was a life-changing experience. Ganga Aarti, sunrise boat ride, Sarnath — everything was deeply moving. Excellent arrangements by the team.',
        packageName: 'Spiritual Kashi'
    }
];
