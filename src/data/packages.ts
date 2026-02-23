import { TourPackage } from "@/types";

export const packages: TourPackage[] = [
    // ════════════════ INTERNATIONAL ════════════════
    {
        slug: 'russia-tour',
        name: 'Majestic Russia',
        category: 'international',
        duration: '7 Nights / 8 Days',
        nights: 7, days: 8,
        price: 89999, originalPrice: 115000,
        description: 'Embark on an unforgettable journey through Russia\'s most iconic cities — Moscow and St. Petersburg. Walk through the legendary Red Square, marvel at the colourful domes of St. Basil\'s Cathedral, and explore the world-famous Hermitage Museum. This carefully curated package includes visa assistance, comfortable 4-star hotel stays, daily breakfast, and guided city tours. Whether you\'re a history buff, art lover, or simply seeking a unique European experience, Majestic Russia promises memories that will last a lifetime.',
        images: [
            '/images/photo-1547471080-7cc2caa01a7e.jpg',
            '/images/photo-1513326738677-b964603b136d.jpg',
            '/images/photo-1520106212299-d99c443e4568.jpg',
            '/images/photo-1596484552834-6a58f850e0a1.jpg'
        ],
        highlights: ['Red Square', 'Kremlin', 'St. Basil Cathedral', 'Hermitage Museum', 'Moscow Metro Tour', 'Peterhof Palace'],
        itinerary: [
            { day: 1, title: 'Arrival in Moscow', desc: 'Arrive at Moscow airport. Meet & greet by our representative. Transfer to hotel. Evening free for leisure — explore nearby areas or rest after the long journey.' },
            { day: 2, title: 'Moscow City Tour', desc: 'Full-day guided tour of Moscow. Visit Red Square, St. Basil\'s Cathedral (outside), GUM Shopping Mall, and the iconic Moscow Metro stations known for their stunning architecture.' },
            { day: 3, title: 'Kremlin & Arbat Street', desc: 'Morning visit to the Kremlin complex and Armoury Museum. Afternoon stroll through Arbat Street — Moscow\'s famous pedestrian boulevard with street artists and cafés.' },
            { day: 4, title: 'Moscow to St. Petersburg', desc: 'Board the high-speed Sapsan train to St. Petersburg (approx. 4 hours). Arrive and transfer to hotel. Evening canal cruise through the Venice of the North.' },
            { day: 5, title: 'St. Petersburg Highlights', desc: 'Visit the magnificent Hermitage Museum (one of the world\'s largest art museums), Palace Square, and the Church of the Savior on Spilled Blood.' },
            { day: 6, title: 'Peterhof Palace', desc: 'Day trip to the stunning Peterhof Palace — Russia\'s answer to Versailles. Marvel at the Grand Cascade fountains and beautifully landscaped gardens.' },
            { day: 7, title: 'Catherine Palace & Leisure', desc: 'Morning visit to Catherine Palace in Pushkin, home to the famous Amber Room. Afternoon free for shopping or exploring on your own.' },
            { day: 8, title: 'Departure', desc: 'Breakfast at hotel. Transfer to Pulkovo Airport for your return flight. Tour ends with wonderful memories!' }
        ],
        inclusions: ['Return Flights (Delhi/Mumbai)', '4-Star Hotels', 'Daily Breakfast', 'Visa Assistance', 'Airport Transfers', 'City Tours with Guide', 'Sapsan Train Ticket', 'Travel Insurance'],
        exclusions: ['Lunch & Dinner', 'Personal Expenses', 'Tips & Gratuities', 'Camera Fees at Monuments'],
        isBestSeller: true
    },
    {
        slug: 'dubai-tour',
        name: 'Dazzling Dubai',
        category: 'international',
        duration: '5 Nights / 6 Days',
        nights: 5, days: 6,
        price: 54999, originalPrice: 75000,
        description: 'Experience the magic of Dubai — where tradition meets futuristic architecture. From the world\'s tallest building Burj Khalifa to the golden dunes of the Arabian Desert, this package covers it all. Enjoy a thrilling desert safari with BBQ dinner, cruise along the Marina under the stars, and shop till you drop at the Dubai Mall. This is the perfect family or honeymoon getaway with comfortable 4-star hotel stays and hassle-free transfers throughout.',
        images: [
            '/images/photo-1518684079-3c830dcef090.jpg',
            '/images/photo-1580674684081-7617fbf3d745.jpg',
            '/images/photo-1582672060674-bc2bd808a8b5.jpg'
        ],
        highlights: ['Burj Khalifa (124th Floor)', 'Desert Safari with BBQ', 'Marina Dhow Cruise', 'Abu Dhabi Day Trip', 'Dubai Mall & Fountain Show', 'Palm Jumeirah'],
        itinerary: [
            { day: 1, title: 'Arrival in Dubai', desc: 'Arrive at Dubai International Airport. Private transfer to your 4-star hotel. Check-in and relax. Evening free to explore nearby areas or visit the famous JBR Walk.' },
            { day: 2, title: 'Dubai City Tour & Burj Khalifa', desc: 'Half-day city tour covering Jumeirah Mosque, Dubai Museum, Gold & Spice Souks. Afternoon visit to Burj Khalifa observation deck (124th floor). Evening at Dubai Mall and the spectacular Dubai Fountain Show.' },
            { day: 3, title: 'Desert Safari Adventure', desc: 'Morning free for leisure or shopping. Afternoon pick-up for the thrilling Desert Safari — dune bashing, camel riding, sand boarding, henna painting, and BBQ dinner with belly dance entertainment under the stars.' },
            { day: 4, title: 'Abu Dhabi Day Trip', desc: 'Full-day excursion to Abu Dhabi. Visit the magnificent Sheikh Zayed Grand Mosque, Yas Island, Ferrari World (outside view), and the Corniche. Return to Dubai by evening.' },
            { day: 5, title: 'Marina Cruise & Shopping', desc: 'Morning free for leisure. Afternoon visit to Dubai Marina and Atlantis The Palm. Evening enjoy a romantic Dhow Cruise along the Marina with dinner and live entertainment.' },
            { day: 6, title: 'Departure', desc: 'Breakfast at hotel. Last-minute shopping if time permits. Transfer to Dubai Airport for your return flight home.' }
        ],
        inclusions: ['Return Flights', '4-Star Hotel', 'Dubai Visa', 'All Transfers', 'Daily Breakfast', 'Desert Safari with BBQ Dinner', 'Burj Khalifa Ticket', 'Dhow Cruise with Dinner'],
        exclusions: ['Tourism Dirham Fee', 'Lunch', 'Personal Expenses', 'Travel Insurance'],
        isBestSeller: true
    },
    {
        slug: 'malaysia-tour',
        name: 'Truly Asia: Malaysia',
        category: 'international',
        duration: '5 Nights / 6 Days',
        nights: 5, days: 6,
        price: 42999, originalPrice: 55000,
        description: 'Discover the diverse beauty of Malaysia — a tropical paradise where ancient rainforests meet modern skyscrapers. Stand in awe of the iconic Petronas Twin Towers, explore the mystical Batu Caves, and take a cable car ride to the cool Genting Highlands with its world-class casino and theme parks. This package is perfect for families, couples, or friends looking for an affordable yet luxurious Southeast Asian vacation with Indian-friendly food options available everywhere.',
        images: [
            '/images/photo-1596422846543-75c6fc197f07.jpg',
            '/images/photo-1508009603885-50cf7c579365.jpg',
            '/images/photo-1599398054066-846f28917bbe.jpg'
        ],
        highlights: ['Petronas Twin Towers', 'Batu Caves', 'Genting Highlands', 'Langkawi Island', 'KL Tower', 'Putrajaya'],
        itinerary: [
            { day: 1, title: 'Arrival in Kuala Lumpur', desc: 'Arrive at KLIA. Transfer to hotel in the heart of KL. Evening visit to the vibrant Bukit Bintang area for street food and shopping at Pavilion Mall.' },
            { day: 2, title: 'KL City Tour', desc: 'Full-day city tour. Visit Petronas Twin Towers (photo stop), KL Tower observation deck, National Mosque, Independence Square, and the colourful Batu Caves.' },
            { day: 3, title: 'Genting Highlands', desc: 'Day trip to Genting Highlands via the scenic Awana SkyWay cable car. Enjoy the cool weather, indoor theme parks, shopping, and the famous casino (optional).' },
            { day: 4, title: 'Putrajaya & Sunway Lagoon', desc: 'Morning visit to the beautiful government city of Putrajaya. Afternoon fun at Sunway Lagoon theme park with water rides, amusement park, and wildlife zoo.' },
            { day: 5, title: 'Free Day / Langkawi Option', desc: 'Free day for leisure — explore local markets, try Malaysian street food, or take an optional day trip to Langkawi island (additional cost for flights).' },
            { day: 6, title: 'Departure', desc: 'Breakfast at hotel. Free time for last-minute shopping. Transfer to KLIA for your return flight.' }
        ],
        inclusions: ['Return Flights', '3-Star Hotel', 'Daily Breakfast', 'Airport Transfers', 'City Tour', 'Genting Cable Car'],
        exclusions: ['Malaysia Tourism Tax', 'Lunch & Dinner', 'Sunway Lagoon Tickets', 'Personal Expenses'],
    },
    {
        slug: 'singapore-tour',
        name: 'Splendid Singapore',
        category: 'international',
        duration: '4 Nights / 5 Days',
        nights: 4, days: 5,
        price: 49999, originalPrice: 65000,
        description: 'Singapore is clean, safe, and incredibly fun — the perfect international destination for first-time travellers and families. Experience the futuristic Gardens by the Bay, scream your lungs out at Universal Studios, take a Night Safari tram ride through the jungle, and marvel at the Marina Bay Sands light show. With world-class food (plenty of vegetarian options!), efficient public transport, and zero language barriers, Singapore is India\'s favourite international holiday.',
        images: [
            '/images/photo-1525625293386-3f8f99389edd.jpg',
            '/images/photo-1565967511849-76a60a516170.jpg',

        ],
        highlights: ['Marina Bay Sands', 'Sentosa Island', 'Universal Studios', 'Night Safari', 'Gardens by the Bay', 'Merlion Park'],
        itinerary: [
            { day: 1, title: 'Arrival & Marina Bay', desc: 'Arrive at Changi Airport. Transfer to hotel. Evening visit to Marina Bay Sands observation deck and the spectacular Spectra Light & Water Show.' },
            { day: 2, title: 'City Tour & Gardens by the Bay', desc: 'Morning city tour — Merlion Park, Chinatown, Little India, and Orchard Road. Afternoon visit Gardens by the Bay with Cloud Forest and Flower Dome.' },
            { day: 3, title: 'Sentosa Island', desc: 'Full day at Sentosa Island. Enjoy Universal Studios Singapore with over 24 rides, S.E.A. Aquarium, and the Wings of Time night show.' },
            { day: 4, title: 'Night Safari & Shopping', desc: 'Morning free for shopping at Mustafa Centre or Orchard Road. Evening visit to the world\'s first nocturnal zoo — Night Safari with tram ride and animal shows.' },
            { day: 5, title: 'Departure', desc: 'Breakfast at hotel. Free time for last-minute purchases at Jewel Changi Airport. Transfer to airport for return flight.' }
        ],
        inclusions: ['Visa', '3-Star Hotel', 'Sentosa Pass', 'Universal Studios Ticket', 'Night Safari Ticket', 'Airport Transfers', 'Daily Breakfast'],
        exclusions: ['Flights', 'Lunch & Dinner', 'Personal Expenses'],
        isBestSeller: true
    },
    {
        slug: 'thailand-tour',
        name: 'Amazing Thailand',
        category: 'international',
        duration: '5 Nights / 6 Days',
        nights: 5, days: 6,
        price: 34999, originalPrice: 45000,
        description: 'Thailand is the most popular international destination for Indian travellers — and for good reason! This Bangkok + Pattaya combo package gives you the best of both worlds: the vibrant nightlife and shopping of Bangkok, and the beautiful beaches and island hopping of Pattaya. Visit the magnificent Grand Palace, enjoy the famous Alcazar cabaret show, splash around at Coral Island, and shop for bargains at Chatuchak Market. Delicious Indian food available everywhere!',
        images: [
            '/images/photo-1528181304800-259b08848526.jpg',
            '/images/photo-1519451241324-20b4ea2c4220.jpg',
            '/images/photo-1552465011-b4e21bf6e79a.jpg'
        ],
        highlights: ['Coral Island', 'Alcazar Show', 'Safari World', 'Marine Park', 'Grand Palace', 'Chatuchak Market'],
        itinerary: [
            { day: 1, title: 'Arrival in Bangkok', desc: 'Arrive at Suvarnabhumi Airport. Transfer to hotel. Evening free to explore the famous Khao San Road or enjoy a riverside dinner cruise (optional).' },
            { day: 2, title: 'Bangkok City & Temples', desc: 'Full-day city tour. Visit the magnificent Grand Palace, Wat Pho (Reclining Buddha), and Wat Arun. Afternoon shopping at MBK Center or Chatuchak Weekend Market.' },
            { day: 3, title: 'Bangkok to Pattaya', desc: 'Transfer to Pattaya (approx. 2 hours). Check-in at hotel. Afternoon visit Nong Nooch Tropical Garden. Evening enjoy the legendary Alcazar Cabaret Show.' },
            { day: 4, title: 'Coral Island & Water Sports', desc: 'Full-day trip to Coral Island (Koh Larn). Enjoy parasailing, banana boat rides, jet skiing, and snorkeling in crystal-clear waters. Return for Pattaya Walking Street.' },
            { day: 5, title: 'Safari World & Marine Park', desc: 'Full-day visit to Safari World and Marine Park. Watch dolphin shows, feed giraffes, and enjoy the action-packed stunt shows. Return to hotel for packing.' },
            { day: 6, title: 'Departure', desc: 'Breakfast at hotel. Transfer back to Bangkok Airport for your return flight. Tour ends with amazing Thai memories!' }
        ],
        inclusions: ['Return Flights', '3-Star Hotel', 'Daily Breakfast', 'All Transfers', 'Coral Island Tour', 'Alcazar Show Ticket'],
        exclusions: ['Visa on Arrival Fee (₹2000)', 'Lunch & Dinner', 'Water Sports at Coral Island', 'Personal Expenses'],
        isBestSeller: true
    },
    {
        slug: 'vietnam-tour',
        name: 'Vintage Vietnam',
        category: 'international',
        duration: '6 Nights / 7 Days',
        nights: 6, days: 7,
        price: 44999, originalPrice: 60000,
        description: 'Vietnam is a hidden gem of Southeast Asia — offering breathtaking natural beauty, rich history, and incredible food at very affordable prices. Cruise through the emerald waters of Ha Long Bay, walk through the ancient lantern-lit streets of Hoi An, cross the stunning Golden Bridge held by giant stone hands, and explore the bustling streets of Hanoi. This tour covers the best of Northern and Central Vietnam, giving you a taste of authentic Vietnamese culture.',
        images: [

            '/images/photo-1583417319070-4a69db38a482.jpg',
            '/images/photo-1555921015-5532091f6026.jpg'
        ],
        highlights: ['Ha Long Bay Cruise', 'Golden Bridge', 'Hoi An Ancient Town', 'Mekong Delta', 'Hanoi Old Quarter', 'Ba Na Hills'],
        itinerary: [
            { day: 1, title: 'Arrival in Hanoi', desc: 'Arrive in Hanoi — Vietnam\'s charming capital. Transfer to hotel in the Old Quarter. Evening walking tour through the narrow streets, sample Vietnamese coffee and street food.' },
            { day: 2, title: 'Hanoi City Tour', desc: 'Visit Ho Chi Minh Mausoleum, One Pillar Pagoda, Temple of Literature, and Hoan Kiem Lake. Afternoon explore the vibrant 36 Streets of the Old Quarter.' },
            { day: 3, title: 'Ha Long Bay Cruise', desc: 'Drive to Ha Long Bay (3.5 hours). Board a traditional junk boat for an overnight cruise. Kayak through limestone karsts, visit floating villages, and enjoy a seafood dinner on board.' },
            { day: 4, title: 'Ha Long to Da Nang', desc: 'Morning Tai Chi on the deck, watch the sunrise over the bay. Disembark and transfer to airport for flight to Da Nang. Check-in at beach resort.' },
            { day: 5, title: 'Golden Bridge & Ba Na Hills', desc: 'Full-day trip to Ba Na Hills. Ride the world\'s longest cable car, walk across the famous Golden Bridge, explore the French Village, and enjoy the Fantasy Park.' },
            { day: 6, title: 'Hoi An Ancient Town', desc: 'Day trip to Hoi An — a UNESCO World Heritage Site. Explore the Japanese Covered Bridge, lantern-making workshops, tailoring shops, and riverside cafés.' },
            { day: 7, title: 'Departure', desc: 'Breakfast at hotel. Last-minute beach time or shopping. Transfer to Da Nang Airport for your return flight.' }
        ],
        inclusions: ['Return Flights', '4-Star Hotels', 'Ha Long Bay Cruise (1 Night)', 'Daily Breakfast', 'Internal Flight', 'All Transfers', 'Visa Approval Letter'],
        exclusions: ['Vietnam Visa Stamping Fee', 'Lunch & Dinner', 'Personal Expenses', 'Tips'],
    },
    {
        slug: 'bali-tour',
        name: 'Beautiful Bali',
        category: 'international',
        duration: '5 Nights / 6 Days',
        nights: 5, days: 6,
        price: 46999, originalPrice: 65000,
        description: 'Bali is the ultimate romantic getaway — a paradise island where ancient temples sit among lush rice terraces, and dramatic cliffside sunsets take your breath away. This honeymoon-special package includes stays in private pool villas, a sunset dinner at Jimbaran Bay, the iconic Ubud Swing over a jungle valley, visits to stunning water temples, and thrilling water sports on pristine beaches. Bali caters beautifully to Indian vegetarians, making it the perfect dream destination.',
        images: [
            '/images/photo-1537996194471-e657df975ab4.jpg',
            '/images/photo-1555400038-63f5ba517a47.jpg',
            '/images/photo-1573790387438-4da905039392.jpg',
            '/images/photo-1558005137-d9619a5c539f.jpg'
        ],
        highlights: ['Ubud Jungle Swing', 'Kintamani Volcano', 'Sunset Dinner at Jimbaran', 'Water Sports', 'Tanah Lot Temple', 'Tegallalang Rice Terraces'],
        itinerary: [
            { day: 1, title: 'Arrival in Bali', desc: 'Arrive at Ngurah Rai Airport. Warm Balinese welcome with flower garlands. Transfer to your private pool villa in Seminyak. Evening free to explore Seminyak Beach sunset.' },
            { day: 2, title: 'Ubud Cultural Tour', desc: 'Day trip to Ubud — Bali\'s cultural heart. Visit Tegallalang Rice Terraces, Ubud Monkey Forest, Ubud Art Market, and enjoy the famous Bali Swing over lush jungle valleys.' },
            { day: 3, title: 'Kintamani & Temples', desc: 'Drive to Kintamani for breathtaking views of Mount Batur and its crater lake. Visit Tirta Empul Holy Water Temple and the ancient Gunung Kawi Temple.' },
            { day: 4, title: 'Water Sports & Beach Day', desc: 'Morning water sports at Tanjung Benoa — parasailing, banana boat, jet ski, and snorkeling. Afternoon visit Garuda Wisnu Kencana cultural park. Evening romantic sunset dinner at Jimbaran Bay beachside.' },
            { day: 5, title: 'Tanah Lot & Spa', desc: 'Visit the iconic Tanah Lot Temple perched on a rocky outcrop in the sea. Afternoon indulge in a traditional Balinese spa and massage. Evening free for shopping.' },
            { day: 6, title: 'Departure', desc: 'Breakfast at villa. Free time for last-minute shopping at Kuta or Seminyak. Transfer to airport for your return flight home.' }
        ],
        inclusions: ['Return Flights', 'Private Pool Villa', 'Daily Breakfast', 'All Transfers', 'Ubud Swing Ticket', 'Jimbaran Dinner', 'SIM Card'],
        exclusions: ['Visa on Arrival Fee', 'Lunch', 'Water Sports', 'Spa Treatments', 'Personal Expenses'],
        isBestSeller: true
    },
    {
        slug: 'maldives-tour',
        name: 'Magical Maldives',
        category: 'international',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 74999, originalPrice: 110000,
        description: 'The Maldives needs no introduction — it\'s the ultimate luxury beach destination on every traveller\'s bucket list. Stay in an overwater villa with a glass floor, wake up to turquoise lagoons, snorkel with colourful reef fish, and dine under the stars on a private sandbank. This all-inclusive package takes care of everything — flights, seaplane transfers, resort stay, and all meals — so you can focus on creating unforgettable romantic memories in paradise.',
        images: [
            '/images/photo-1514282401047-d79a71a590e8.jpg',
            '/images/photo-1540202404-a2f29016b523.jpg',
            '/images/photo-1573843981267-be1999ff37cd.jpg'
        ],
        highlights: ['Overwater Villa', 'Snorkeling with Reef Fish', 'Romantic Beach Dinner', 'Seaplane Transfer', 'Dolphin Watching', 'Spa & Wellness'],
        itinerary: [
            { day: 1, title: 'Arrival in Malé', desc: 'Arrive at Velana International Airport, Malé. Scenic seaplane transfer to your island resort (approx. 30 mins). Check into your overwater bungalow. Welcome drink and resort orientation. Evening sunset cocktails.' },
            { day: 2, title: 'Ocean Adventures', desc: 'Morning snorkeling excursion to the house reef — spot clownfish, manta rays, and sea turtles. Afternoon dolphin-watching cruise. Evening romantic beach dinner under the stars with candles and live music.' },
            { day: 3, title: 'Relaxation & Exploration', desc: 'Morning sunrise yoga session. Traditional Maldivian spa treatment with ocean views. Afternoon kayaking, stand-up paddle boarding, or simply swim in your private infinity pool. Farewell dinner at the resort\'s overwater restaurant.' },
            { day: 4, title: 'Departure', desc: 'Leisurely breakfast with lagoon views. Last dip in the pool. Seaplane transfer back to Malé Airport for your return flight. Goodbye, paradise!' }
        ],
        inclusions: ['Return Flights', 'Overwater Villa / Beach Villa', 'All Meals (Full Board)', 'Seaplane Transfers', 'House Reef Snorkeling', 'Sunset Dolphin Cruise', 'Green Tax'],
        exclusions: ['Premium Water Sports', 'Scuba Diving', 'Spa Treatments', 'Alcoholic Beverages', 'Personal Expenses'],
    },

    // ════════════════ DOMESTIC ════════════════
    {
        slug: 'kerala-tour',
        name: 'Gods Own Country: Kerala',
        category: 'domestic',
        duration: '5 Nights / 6 Days',
        nights: 5, days: 6,
        price: 18999, originalPrice: 28000,
        description: 'Kerala truly lives up to its name — God\'s Own Country. This package takes you through the misty tea plantations of Munnar, the spice gardens and wildlife of Thekkady, and the serene backwaters of Alleppey on a traditional houseboat. Wake up to the aroma of fresh Kerala coffee, feast on authentic Sadhya meals served on banana leaves, and cruise through palm-fringed canals as the sun sets over the backwaters. A rejuvenating and soul-soothing experience for every kind of traveller.',
        images: [
            '/images/photo-1602216056096-3b40cc0c9944.jpg',
            '/images/photo-1609920658906-8223bd289001.jpg',
            '/images/photo-1593693397690-362cb9666fc2.jpg'
        ],
        highlights: ['Munnar Tea Gardens', 'Thekkady Spice Plantation', 'Alleppey Houseboat', 'Cochin Fort Kochi', 'Periyar Wildlife Sanctuary', 'Kathakali Dance Show'],
        itinerary: [
            { day: 1, title: 'Arrival in Cochin', desc: 'Arrive at Cochin Airport/Railway Station. Transfer to hotel. Evening visit Fort Kochi — Chinese Fishing Nets, St. Francis Church, and a traditional Kathakali dance performance.' },
            { day: 2, title: 'Cochin to Munnar', desc: 'Drive to Munnar (4.5 hours) through scenic mountain roads. En route stop at Cheeyappara Waterfalls and spice gardens. Arrive and check-in. Evening leisure walk through the tea gardens.' },
            { day: 3, title: 'Munnar Sightseeing', desc: 'Visit Eravikulam National Park (home of the Nilgiri Tahr), Mattupetty Dam, Echo Point, and the Tata Tea Museum. Evening enjoy a bonfire at the resort (seasonal).' },
            { day: 4, title: 'Munnar to Thekkady', desc: 'Drive to Thekkady (3.5 hours). Visit a spice plantation walk — see cardamom, pepper, cinnamon, and vanilla growing naturally. Evening Periyar Lake boating for wildlife spotting.' },
            { day: 5, title: 'Thekkady to Alleppey Houseboat', desc: 'Drive to Alleppey (4 hours). Board your premium houseboat by noon. Cruise through the enchanting backwaters, enjoy fresh Kerala meals cooked on board, and watch the sunset from the deck.' },
            { day: 6, title: 'Departure from Cochin', desc: 'Disembark houseboat by 9 AM. Drive to Cochin Airport (1.5 hours). Departure with wonderful memories of God\'s Own Country!' }
        ],
        inclusions: ['AC Deluxe Hotels', 'Daily Breakfast', 'Houseboat Stay (All Meals)', 'AC Private Cab', 'Sightseeing as per Itinerary', 'Driver Allowance'],
        exclusions: ['Flights/Train Tickets', 'Lunch & Dinner (except houseboat)', 'Entry Fees at Monuments', 'Personal Expenses', 'Boating at Periyar'],
        isBestSeller: true
    },
    {
        slug: 'goa-tour',
        name: 'Goa Beach Party',
        category: 'domestic',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 14999, originalPrice: 22000,
        description: 'Goa — India\'s favourite beach destination! Whether you\'re planning a friends\' trip, family holiday, or a romantic getaway, Goa has something for everyone. Sunbathe on golden beaches, explore ancient Portuguese churches, sail on the Mandovi River cruise with live music, and chase the magnificent Dudhsagar Waterfalls through jungle trails. North Goa brings the party vibes, while South Goa offers peaceful pristine beaches. This package gives you the perfect mix of both worlds!',
        images: [
            '/images/photo-1512343879784-a960bf40e7f2.jpg',
            '/images/photo-1587922546307-776227941871.jpg',
            '/images/photo-1614082242765-7c98ca0f3df3.jpg'
        ],
        highlights: ['Calangute & Baga Beach', 'Fort Aguada', 'Dudhsagar Falls', 'Mandovi River Cruise', 'Basilica of Bom Jesus', 'Saturday Night Market'],
        itinerary: [
            { day: 1, title: 'Arrival in Goa', desc: 'Arrive at Goa Airport/Railway Station. Transfer to your beach resort. Afternoon relax at Calangute or Baga Beach. Evening enjoy the vibrant Tito\'s Lane nightlife area.' },
            { day: 2, title: 'North Goa Tour', desc: 'Full-day North Goa sightseeing — Fort Aguada, Sinquerim Beach, Anjuna Flea Market (Wednesday), Chapora Fort (Dil Chahta Hai point). Evening Mandovi River Cruise with music, dance, and dinner.' },
            { day: 3, title: 'South Goa Tour', desc: 'Visit the historic churches — Basilica of Bom Jesus and Se Cathedral. Explore peaceful Colva and Palolem Beach. Optional Dudhsagar Falls trip via jeep safari (seasonal). Evening shopping for cashews and feni.' },
            { day: 4, title: 'Departure', desc: 'Breakfast at hotel. Free morning for beach time or last-minute souvenir shopping. Transfer to airport/station for departure.' }
        ],
        inclusions: ['Beach Resort Stay', 'Daily Breakfast', 'North & South Goa Sightseeing', 'Airport/Station Transfers', 'Mandovi Cruise Tickets'],
        exclusions: ['Flights/Train', 'Lunch & Dinner', 'Water Sports', 'Dudhsagar Jeep Safari', 'Entry Fees'],
    },
    {
        slug: 'manali-tour',
        name: 'Manali Snow Special',
        category: 'domestic',
        duration: '5 Nights / 6 Days',
        nights: 5, days: 6,
        price: 16999, originalPrice: 24000,
        description: 'Escape to the snow-capped mountains of Himachal Pradesh! Manali is India\'s most popular hill station, offering breathtaking views, adventure activities, and romantic vibes. Play in the snow at Solang Valley, visit the ancient Hadimba Temple nestled in cedar forests, enjoy river rafting at Kullu, and soak in the natural hot springs of Manikaran. Whether it\'s your honeymoon or a family vacation, Manali in winter is pure magic — snow-covered mountains, cozy bonfires, and steaming momos!',
        images: [
            '/images/photo-1626621341517-bbf3d9990a23.jpg',
            '/images/photo-1599661046289-e31897846e41.jpg'
        ],
        highlights: ['Solang Valley Snow Point', 'Hadimba Temple', 'Manikaran Hot Springs', 'Kullu River Rafting', 'Rohtang Pass (Seasonal)', 'Old Manali Cafes'],
        itinerary: [
            { day: 1, title: 'Departure from Delhi', desc: 'Board your AC Volvo bus from Delhi ISBT in the evening. Overnight journey through the scenic highways of Punjab and Himachal Pradesh.' },
            { day: 2, title: 'Arrival in Manali', desc: 'Arrive in Manali by morning. Transfer to hotel and freshen up. Afternoon visit Hadimba Temple, Manu Temple, Van Vihar Park, and the Tibetan Monastery. Evening stroll through Mall Road.' },
            { day: 3, title: 'Solang Valley Adventure', desc: 'Full-day excursion to Solang Valley. Enjoy snow activities — skiing, snowboarding (winter), paragliding, zorbing, and horse riding. The views of snow-capped peaks are absolutely stunning!' },
            { day: 4, title: 'Kullu Valley & Manikaran', desc: 'Day trip to Kullu Valley — try river rafting on the Beas River (seasonal). Visit the holy Manikaran Sahib Gurudwara with its natural hot springs. Evening bonfire at hotel.' },
            { day: 5, title: 'Naggar Castle & Old Manali', desc: 'Morning visit Naggar Castle and Roerich Art Gallery. Afternoon explore Old Manali — its hippie cafés, riverside walks, and local handicraft shops. Evening pack and relax.' },
            { day: 6, title: 'Return to Delhi', desc: 'After breakfast, check-out and board the return Volvo to Delhi. Arrive late evening. Tour ends with snow-filled memories!' }
        ],
        inclusions: ['Volvo Bus (Delhi-Manali-Delhi)', 'Hotel Stay', 'Daily Breakfast & Dinner', 'Local Cab for Sightseeing', 'Solang Valley Excursion'],
        exclusions: ['Lunch', 'Snow Activities & Rafting', 'Room Heater Charges', 'Personal Expenses', 'Rohtang Pass Permit'],
    },
    {
        slug: 'chennai-tour',
        name: 'Chennai Heritage',
        category: 'domestic',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 12999, originalPrice: 18000,
        description: 'Chennai, the gateway to South India, is a city where ancient Dravidian temples, colonial architecture, and modern IT hubs coexist beautifully. Walk along the longest urban beach in India — Marina Beach, marvel at the intricately carved Kapaleeshwarar Temple, explore the UNESCO World Heritage site of Mahabalipuram with its stunning shore temples and rock carvings, and savour the world\'s best filter coffee and dosas. A cultural feast for the senses!',
        images: [
            '/images/photo-1582510003544-4d00b7f74220.jpg',
            '/images/photo-1561361513-2d000a50f0dc.jpg',
            '/images/photo-1548013146-72479768bada.jpg'
        ],
        highlights: ['Marina Beach', 'Kapaleeshwarar Temple', 'Mahabalipuram Shore Temple', 'Dakshinachitra', 'Government Museum', 'San Thome Cathedral'],
        itinerary: [
            { day: 1, title: 'Arrival in Chennai', desc: 'Arrive at Chennai Airport/Station. Transfer to hotel. Evening visit Marina Beach — one of the longest urban beaches in the world. Enjoy fresh sundal and bhajji at beach stalls.' },
            { day: 2, title: 'Chennai City Tour', desc: 'Visit Kapaleeshwarar Temple (7th century Dravidian architecture), San Thome Cathedral, Government Museum, and Valluvar Kottam. Afternoon shopping at T. Nagar and Spencer Plaza.' },
            { day: 3, title: 'Mahabalipuram Day Trip', desc: 'Full-day trip to Mahabalipuram (60 km). Explore the UNESCO Shore Temple, Arjuna\'s Penance, Five Rathas, and Krishna\'s Butterball. Visit Dakshinachitra cultural village on the way back.' },
            { day: 4, title: 'Departure', desc: 'Breakfast at hotel. Visit a local silk saree showroom if interested. Transfer to airport/station for departure.' }
        ],
        inclusions: ['3-Star Hotel', 'Daily Breakfast', 'AC Cab for Sightseeing', 'Airport/Station Transfers'],
        exclusions: ['Flights/Train', 'Lunch & Dinner', 'Entry Fees', 'Personal Expenses'],
    },
    {
        slug: 'bangalore-tour',
        name: 'Garden City Bangalore',
        category: 'domestic',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 13999, originalPrice: 20000,
        description: 'Bangalore — India\'s Silicon Valley — is not just about tech companies! This vibrant city offers beautiful gardens, historic palaces, buzzing nightlife, and some of the best craft breweries in the country. Explore the majestic Bangalore Palace inspired by Windsor Castle, walk through the centuries-old Lalbagh Botanical Garden, seek blessings at the stunning ISKCON Temple, and indulge in the city\'s legendary food scene — from Vidyarthi Bhavan\'s dosas to Indiranagar\'s microbreweries.',
        images: [
            '/images/photo-1596176530529-78163a4f7af2.jpg',
            '/images/photo-1570168007204-dfb528c6958f.jpg',
            '/images/photo-1599661046289-e31897846e41.jpg'
        ],
        highlights: ['Bangalore Palace', 'Lalbagh Botanical Garden', 'Cubbon Park', 'ISKCON Temple', 'Nandi Hills Sunrise', 'Wonderla Theme Park'],
        itinerary: [
            { day: 1, title: 'Arrival in Bangalore', desc: 'Arrive at Kempegowda Airport. Transfer to hotel. Afternoon visit Lalbagh Botanical Garden (with its famous Glass House) and Cubbon Park. Evening explore the lively MG Road and Brigade Road.' },
            { day: 2, title: 'Heritage & Temples', desc: 'Morning visit Bangalore Palace (Tudor-style architecture), Tipu Sultan\'s Summer Palace, and Bull Temple. Afternoon visit the magnificent ISKCON Temple. Evening free for Indiranagar or Koramangala nightlife.' },
            { day: 3, title: 'Nandi Hills & Fun', desc: 'Early morning drive to Nandi Hills (60 km) for a breathtaking sunrise above the clouds. Return for Wonderla Amusement Park — India\'s best water and thrill rides. Evening farewell dinner.' },
            { day: 4, title: 'Departure', desc: 'Breakfast at hotel. Free time for shopping at Commercial Street. Transfer to airport/station for departure.' }
        ],
        inclusions: ['3-Star Hotel', 'Daily Breakfast', 'Sightseeing by AC Cab', 'Airport Transfers'],
        exclusions: ['Flights/Train', 'Lunch & Dinner', 'Wonderla Tickets', 'Entry Fees', 'Personal Expenses'],
    },
    {
        slug: 'tamil-nadu-tour',
        name: 'Temple Trail Tamil Nadu',
        category: 'domestic',
        duration: '6 Nights / 7 Days',
        nights: 6, days: 7,
        price: 22999, originalPrice: 32000,
        description: 'Tamil Nadu is the heartland of Dravidian temple architecture — home to some of the most magnificent and ancient temples in the world. This spiritual circuit takes you from the towering gopurams of Madurai\'s Meenakshi Temple to the sacred shores of Rameswaram, the southernmost tip of India at Kanyakumari, and the UNESCO heritage temples of Thanjavur. Every temple tells a story that spans millennia. Perfect for spiritual seekers, history lovers, and photography enthusiasts alike.',
        images: [
            '/images/photo-1582510003544-4d00b7f74220.jpg',
        ],
        highlights: ['Meenakshi Amman Temple', 'Rameswaram Temple', 'Vivekananda Rock Memorial', 'Kanyakumari Sunrise', 'Thanjavur Brihadeeswarar Temple', 'Dhanushkodi Ghost Town'],
        itinerary: [
            { day: 1, title: 'Arrival in Madurai', desc: 'Arrive at Madurai. Check-in at hotel. Evening visit the spectacular Meenakshi Amman Temple during the Aarti ceremony — the temple glows with thousands of oil lamps.' },
            { day: 2, title: 'Madurai Exploration', desc: 'Morning visit Thirumalai Nayakkar Palace, Gandhi Museum, and the local flower market. Afternoon explore Meenakshi Temple in detail — its 14 gateway towers and Hall of 1000 Pillars.' },
            { day: 3, title: 'Madurai to Rameswaram', desc: 'Drive to Rameswaram (4 hours). Cross the Pamban Bridge — India\'s first sea bridge. Visit Ramanathaswamy Temple with its magnificent corridor of 1212 pillars.' },
            { day: 4, title: 'Dhanushkodi & Rameswaram', desc: 'Early morning visit to Dhanushkodi — the ghost town at the tip of India where the Indian Ocean meets the Bay of Bengal. Visit APJ Abdul Kalam Memorial. Drive to Kanyakumari (5 hours).' },
            { day: 5, title: 'Kanyakumari', desc: 'Early sunrise at the southernmost tip of India. Boat ride to Vivekananda Rock Memorial and Thiruvalluvar Statue. Visit Kanyakumari Temple. Evening spectacular sunset over the three oceans.' },
            { day: 6, title: 'Kanyakumari to Thanjavur', desc: 'Drive to Thanjavur (6 hours). Visit the UNESCO Brihadeeswarar Temple — a 1000-year-old architectural marvel with the largest Nandi statue carved from a single rock.' },
            { day: 7, title: 'Departure via Trichy', desc: 'Visit Thanjavur Palace and Art Gallery. Drive to Trichy Airport/Station (1 hour) for departure.' }
        ],
        inclusions: ['Hotels', 'Daily Breakfast', 'AC Cab Throughout', 'Driver Allowance', 'Sightseeing as per Itinerary'],
        exclusions: ['Flights/Train', 'Lunch & Dinner', 'Entry Fees', 'Boat Tickets at Kanyakumari', 'Temple Donation'],
    },
    {
        slug: 'pondicherry-tour',
        name: 'French Colony Pondicherry',
        category: 'domestic',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 11999, originalPrice: 16000,
        description: 'Pondicherry (now Puducherry) is a charming coastal town that feels like a slice of France in India. Walk through the pastel-coloured streets of the French Quarter, relax at the peaceful Auroville, sip coffee at quaint European cafés, and watch the sunrise over the Bay of Bengal at Rock Beach. Pondy is perfect for those seeking a laid-back, Instagram-worthy holiday without the long-haul flight. It\'s romantic, peaceful, and full of character — ideal for couples and solo travellers alike.',
        images: [
            '/images/photo-1616843413587-9e3a37f7bbd8.jpg',

        ],
        highlights: ['Auroville Matrimandir', 'Rock Beach Promenade', 'French Quarter', 'Paradise Beach', 'Serenity Beach', 'Aurobindo Ashram'],
        itinerary: [
            { day: 1, title: 'Arrival in Pondicherry', desc: 'Arrive in Pondicherry. Check-in at a heritage French villa hotel. Evening stroll along Rock Beach (Promenade) — watch the sunset, visit the Gandhi Statue, and try local Pondy cuisine.' },
            { day: 2, title: 'French Quarter & Auroville', desc: 'Morning cycling tour through the French Quarter — pastel buildings, bougainvillaea-lined streets, and charming cafés. Afternoon visit Auroville and the iconic Matrimandir (golden sphere). Visit Aurobindo Ashram.' },
            { day: 3, title: 'Beaches & Exploration', desc: 'Morning visit Paradise Beach (boat ride from Chunnambar) and Serenity Beach. Afternoon visit Pondicherry Museum and the Botanical Garden. Evening shopping at busy Mission Street for handicrafts and essentials.' },
            { day: 4, title: 'Departure', desc: 'Breakfast at hotel. Free morning to revisit your favourite café or beach. Transfer to bus stand/station for departure.' }
        ],
        inclusions: ['Heritage Hotel Stay', 'Daily Breakfast', 'Scooter Rental Assistance', 'Auroville Visit'],
        exclusions: ['Transport to Pondicherry', 'Lunch & Dinner', 'Paradise Beach Boat', 'Personal Expenses'],
    },
    {
        slug: 'hyderabad-tour',
        name: 'Royal Hyderabad',
        category: 'domestic',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 13999, originalPrice: 19000,
        description: 'Hyderabad — the City of Nizams — is where 400-year-old monuments stand beside gleaming tech parks. This package takes you through the city\'s glorious past and vibrant present. Marvel at the iconic Charminar, explore the massive Golconda Fort with its acoustic wonders, get lost in the fantasy world of Ramoji Film City (the world\'s largest film studio), and most importantly — feast on the legendary Hyderabadi Biryani that the city is famous for! A perfect blend of history, food, and entertainment.',
        images: [
            '/images/photo-1588416936097-41850ab3d86d.jpg'
        ],
        highlights: ['Charminar', 'Ramoji Film City', 'Golconda Fort', 'Legendary Biryani', 'Salar Jung Museum', 'Hussain Sagar Lake'],
        itinerary: [
            { day: 1, title: 'Arrival in Hyderabad', desc: 'Arrive at Rajiv Gandhi Airport. Transfer to hotel. Afternoon visit Charminar, Laad Bazaar (bangles market), and Mecca Masjid. Evening authentic Hyderabadi Biryani dinner at Paradise or Bawarchi.' },
            { day: 2, title: 'Golconda & Museums', desc: 'Morning visit Golconda Fort — experience the famous acoustic system (clap at the entrance gate and hear it at the top!). Afternoon visit Salar Jung Museum (one of India\'s largest). Evening NTR Gardens and Hussain Sagar Lake boating.' },
            { day: 3, title: 'Ramoji Film City', desc: 'Full-day visit to Ramoji Film City — the world\'s largest integrated film studio complex. Enjoy guided tours of film sets, adventure activities, live shows, and themed gardens. It\'s a full day of entertainment!' },
            { day: 4, title: 'Departure', desc: 'Breakfast at hotel. Visit Birla Mandir (hilltop temple with city views) if time permits. Transfer to airport/station for departure.' }
        ],
        inclusions: ['3-Star Hotel', 'Daily Breakfast', 'AC Cab for Sightseeing', 'Airport Transfers', 'Ramoji Film City Ticket'],
        exclusions: ['Flights/Train', 'Lunch & Dinner', 'Golconda Light & Sound Show', 'Personal Expenses'],
    },
    {
        slug: 'arunachal-pradesh-tour',
        name: 'Mystic Arunachal',
        category: 'domestic',
        duration: '6 Nights / 7 Days',
        nights: 6, days: 7,
        price: 28999, originalPrice: 38000,
        description: 'Arunachal Pradesh is India\'s last great frontier — a land of towering monasteries perched on misty mountains, pristine alpine lakes, and winding roads through some of the most dramatic landscapes on Earth. Visit the 400-year-old Tawang Monastery (India\'s largest), cross the spine-tingling Sela Pass at 13,700 feet, gaze at the crystal-clear Madhuri Lake (made famous by the Bollywood actress), and experience the warm hospitality of the Monpa people. This is adventure tourism at its finest!',
        images: [
            '/images/photo-1504233529578-6d46baba6d34.jpg',
            '/images/photo-1626621341517-bbf3d9990a23.jpg',
            '/images/photo-1544735716-392fe2489ffa.jpg',

        ],
        highlights: ['Tawang Monastery', 'Sela Pass (13,700 ft)', 'Madhuri Lake', 'Bomdila Monastery', 'Jaswant Garh War Memorial', 'Bumla Pass (Indo-China Border)'],
        itinerary: [
            { day: 1, title: 'Arrival in Guwahati', desc: 'Arrive at Guwahati Airport. Transfer to hotel. Evening visit Kamakhya Temple (one of the most sacred Shakti Peethas). Night stay in Guwahati.' },
            { day: 2, title: 'Guwahati to Bomdila', desc: 'Early morning drive to Bomdila (9 hours through stunning mountain roads). Cross into Arunachal Pradesh (ILP check). Arrive and visit the Bomdila Monastery and local craft centre.' },
            { day: 3, title: 'Bomdila to Tawang via Sela Pass', desc: 'Drive to Tawang (6 hours) via the breathtaking Sela Pass at 13,700 feet — snow-covered in winter! Stop at Jaswant Garh War Memorial. Arrive in Tawang by evening.' },
            { day: 4, title: 'Tawang Exploration', desc: 'Visit Tawang Monastery — India\'s largest Buddhist monastery and 2nd largest in the world after Lhasa. Explore the Tawang War Memorial (honouring 1962 war heroes) and the local markets.' },
            { day: 5, title: 'Madhuri Lake & Bumla', desc: 'Day trip to the enchanting Madhuri Lake (Sangetsar Lake) — a pristine lake formed by the 1950 earthquake. Optional visit to Bumla Pass (Indo-China border, subject to Army permission).' },
            { day: 6, title: 'Tawang to Bomdila', desc: 'Return drive to Bomdila via Sela Pass (one last look at the stunning scenery). Evening relax and enjoy local Monpa cuisine.' },
            { day: 7, title: 'Bomdila to Guwahati & Departure', desc: 'Early morning drive back to Guwahati (9 hours). Transfer to airport for departure flight. Tour ends with memories of India\'s most beautiful frontier!' }
        ],
        inclusions: ['Hotels & Lodges', 'Daily Breakfast & Dinner', 'Inner Line Permit (ILP)', 'Private SUV with Driver', 'All Sightseeing'],
        exclusions: ['Flights to Guwahati', 'Lunch', 'Bumla Pass Permit', 'Personal Expenses', 'Tips'],
    },
    {
        slug: 'himachal-pradesh-tour',
        name: 'Complete Himachal',
        category: 'domestic',
        duration: '6 Nights / 7 Days',
        nights: 6, days: 7,
        price: 19999, originalPrice: 28000,
        description: 'Experience the best of Himachal Pradesh in one grand tour! This circuit covers three iconic hill stations — the colonial charm of Shimla, the adventure playground of Manali, and the spiritual tranquility of Dharamshala. Walk along the Ridge in Shimla, play in the snow at Rohtang, and visit the Dalai Lama\'s temple in McLeodganj. With pine forests, apple orchards, snow-capped peaks, and steaming chai at every turn, this is the ultimate North Indian hill station holiday.',
        images: [

            '/images/photo-1626621341517-bbf3d9990a23.jpg',
            '/images/photo-1599661046289-e31897846e41.jpg'
        ],
        highlights: ['Shimla Mall Road & Ridge', 'Rohtang Pass', 'Dalai Lama Temple (McLeodganj)', 'Solang Valley', 'Kullu Valley', 'Dharamshala Cricket Stadium'],
        itinerary: [
            { day: 1, title: 'Delhi to Shimla', desc: 'Depart from Delhi by AC Volvo (or drive). Arrive in Shimla by afternoon. Check-in at hotel. Evening walk along the famous Mall Road and The Ridge. Visit Christ Church.' },
            { day: 2, title: 'Shimla Sightseeing', desc: 'Visit Kufri (mini zoo and horse riding), Jakhu Temple (world\'s tallest Hanuman statue), and the Viceregal Lodge. Afternoon explore Shimla\'s local markets and try local Himachali food.' },
            { day: 3, title: 'Shimla to Manali', desc: 'Drive from Shimla to Manali (8 hours through stunning Kullu Valley). Stop at Pandoh Dam and Kullu Shawl factories. Arrive in Manali by evening.' },
            { day: 4, title: 'Manali Sightseeing', desc: 'Visit Hadimba Temple, Manu Temple, Vashisht Hot Springs, and the Tibetan Monastery. Afternoon free to explore Old Manali cafés and Mall Road.' },
            { day: 5, title: 'Solang Valley / Rohtang', desc: 'Full-day excursion to Solang Valley (or Rohtang Pass if open). Enjoy snow activities, paragliding, and stunning mountain views. Return for evening bonfire.' },
            { day: 6, title: 'Manali to Dharamshala', desc: 'Drive to Dharamshala (7 hours). Arrive and visit McLeodganj — Dalai Lama Temple, Bhagsu Waterfall, and Namgyal Monastery. Evening explore the Tibetan market.' },
            { day: 7, title: 'Departure', desc: 'Morning visit HPCA Cricket Stadium (with Himalayan backdrop). Drive to Gaggal Airport or Pathankot Station for departure.' }
        ],
        inclusions: ['Hotels Throughout', 'Daily Breakfast & Dinner', 'Private AC Cab', 'All Sightseeing', 'Driver Allowance'],
        exclusions: ['Flights/Train', 'Lunch', 'Snow Activities', 'Rohtang Permit', 'Personal Expenses', 'Room Heater'],
    },
    {
        slug: 'varanasi-tour',
        name: 'Spiritual Kashi',
        category: 'domestic',
        duration: '3 Nights / 4 Days',
        nights: 3, days: 4,
        price: 11999, originalPrice: 15000,
        description: 'Varanasi (Kashi) is the oldest living city in the world — a place that has been continuously inhabited for over 5,000 years. This spiritual tour takes you to the heart of Hindu pilgrimage. Witness the mesmerizing Ganga Aarti at Dashashwamedh Ghat, take a sunrise boat ride past the ancient ghats, seek blessings at the holy Kashi Vishwanath Temple, and visit the peaceful Sarnath — where Lord Buddha gave his first sermon. Varanasi is not just a city, it\'s an experience that transforms you.',
        images: [
            '/images/photo-1561361513-2d000a50f0dc.jpg',
            '/images/photo-1570168007204-dfb528c6958f.jpg',
            '/images/photo-1548013146-72479768bada.jpg'
        ],
        highlights: ['Ganga Aarti at Dashashwamedh', 'Kashi Vishwanath Temple', 'Sarnath Buddhist Site', 'Sunrise Boat Ride', 'Assi Ghat', 'Banaras Silk Sarees'],
        itinerary: [
            { day: 1, title: 'Arrival in Varanasi', desc: 'Arrive at Varanasi Airport/Station. Transfer to hotel near the ghats. Evening witness the spectacular Ganga Aarti ceremony at Dashashwamedh Ghat — a deeply moving experience of fire, chanting, and devotion.' },
            { day: 2, title: 'Sunrise Boat Ride & Temples', desc: 'Wake up before dawn for a sunrise boat ride on the Ganges — watch the city come alive from the river. Visit 84 ghats, morning rituals, and Manikarnika Ghat. Afternoon visit Kashi Vishwanath Temple and Annapurna Temple.' },
            { day: 3, title: 'Sarnath & Local Culture', desc: 'Morning visit Sarnath (10 km) — Dhamek Stupa, Ashoka Pillar, and Sarnath Museum. Afternoon explore the narrow lanes of Varanasi — visit a Banarasi silk weaving workshop, try local street food (kachori, jalebi, lassi).' },
            { day: 4, title: 'Departure', desc: 'Early morning optional visit to Assi Ghat or Tulsi Manas Temple. Breakfast at hotel. Transfer to airport/station for departure.' }
        ],
        inclusions: ['Hotel near Ghats', 'Daily Breakfast', 'Airport/Station Pickup & Drop', 'Sunrise Boat Ride', 'Sarnath Tour'],
        exclusions: ['Flights/Train', 'Lunch & Dinner', 'Temple Ritual Fees', 'Personal Expenses', 'Shopping'],
    },
    {
        slug: 'lakshadweep-tour',
        name: 'Tropical Lakshadweep',
        category: 'domestic',
        duration: '4 Nights / 5 Days',
        nights: 4, days: 5,
        price: 32999, originalPrice: 45000,
        description: 'Lakshadweep — India\'s own Maldives! This stunning archipelago of 36 islands in the Arabian Sea offers pristine white sand beaches, crystal-clear turquoise lagoons, and some of the best coral reefs in the world. Stay on Agatti or Bangaram Island, where the only sounds are waves and birdsong. Snorkel through vibrant coral gardens, kayak across sheltered lagoons, take a glass-bottom boat ride to spot exotic marine life, and sleep under a sky full of stars. Pure, untouched, tropical paradise!',
        images: [
            '/images/photo-1544551763-46a013bb70d5.jpg',
            '/images/photo-1507525428034-b723cf961d3e.jpg',
            '/images/photo-1551918120-9739cb430c6d.jpg'
        ],
        highlights: ['Coral Reef Snorkeling', 'Kayaking in Lagoons', 'Scuba Diving', 'Glass Bottom Boat Ride', 'White Sand Beaches', 'Stunning Sunsets'],
        itinerary: [
            { day: 1, title: 'Flight to Agatti Island', desc: 'Board a morning flight from Kochi to Agatti Island (1.5 hours). Arrive to turquoise waters visible from the plane itself! Boat transfer to your island resort. Afternoon relax on the pristine beach.' },
            { day: 2, title: 'Snorkeling & Lagoon Tour', desc: 'Morning guided snorkeling tour to the coral reef — spot parrotfish, clownfish, sea cucumbers, and maybe even a turtle! Afternoon glass-bottom boat ride. Evening bonfire on the beach under starlit skies.' },
            { day: 3, title: 'Kayaking & Water Sports', desc: 'Morning kayaking through the calm lagoon. Try stand-up paddle boarding and deep-sea fishing. Afternoon free to swim, sunbathe, or read a book on the hammock. Evening cultural program by locals.' },
            { day: 4, title: 'Island Hopping', desc: 'Boat trip to a nearby uninhabited island — feel like Robinson Crusoe! Explore untouched beaches, collect shells, and swim in crystal-clear waters. Return for a farewell seafood dinner.' },
            { day: 5, title: 'Departure', desc: 'Breakfast at resort. Last swim in the lagoon. Boat transfer to Agatti airstrip. Flight back to Kochi. Tour ends with tropical memories!' }
        ],
        inclusions: ['Entry Permits', 'Island Resort Stay', 'All Meals (Breakfast, Lunch, Dinner)', 'Snorkeling Equipment', 'Glass Bottom Boat', 'Kayaking'],
        exclusions: ['Flights (Kochi-Agatti-Kochi)', 'Scuba Diving', 'Deep Sea Fishing', 'Personal Expenses', 'Travel Insurance'],
    }
];

