"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Destination {
    id: string; name: string; country: string; lat: number; lng: number;
    img: string; emoji: string;
    packing: string[]; food: { name: string; type: string; rating: number }[];
    stays: { name: string; type: string; price: number }[];
    gems: string[]; shopping: string[];
}

const destinations: Destination[] = [
    {
        id: "tokyo", name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80", emoji: "🇯🇵",
        packing: ["Winter jacket", "Comfortable shoes", "Travel adapter (Type A)", "Pocket WiFi", "Power bank", "Umbrella"],
        food: [{ name: "Ain Soph Ripple", type: "Vegan", rating: 4.8 }, { name: "T's TanTan", type: "Vegan Ramen", rating: 4.7 }, { name: "Afuri", type: "Non-Veg Ramen", rating: 4.6 }],
        stays: [{ name: "Park Hyatt Tokyo", type: "Luxury", price: 450 }, { name: "Shinjuku Airbnb", type: "Airbnb", price: 80 }, { name: "Khaosan Hostel", type: "Hostel", price: 25 }],
        gems: ["Yanaka Old Town", "Shimokitazawa vintage shops", "Gotokuji Cat Temple", "Todoroki Valley"],
        shopping: ["Shibuya 109", "Harajuku Takeshita Street", "Ginza Flagship Stores", "Nakamise Market"]
    },
    {
        id: "paris", name: "Paris", country: "France", lat: 48.8566, lng: 2.3522, img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80", emoji: "🇫🇷",
        packing: ["Layers", "Walking shoes", "Adapter (Type C)", "Umbrella", "Camera", "Scarf"],
        food: [{ name: "Le Potager du Marais", type: "Vegetarian", rating: 4.5 }, { name: "Gentle Gourmet", type: "Vegan", rating: 4.7 }, { name: "Breizh Café", type: "Non-Veg", rating: 4.4 }],
        stays: [{ name: "Hôtel Plaza Athénée", type: "Luxury", price: 800 }, { name: "Marais Studio", type: "Airbnb", price: 120 }, { name: "Generator Paris", type: "Hostel", price: 30 }],
        gems: ["Rue Crémieux (colorful street)", "Promenade Plantée", "Covered passages", "Buttes-Chaumont Park"],
        shopping: ["Galeries Lafayette", "Le Marais boutiques", "Marché aux Puces", "Champs-Élysées"]
    },
    {
        id: "bali", name: "Bali", country: "Indonesia", lat: -8.3405, lng: 115.092, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", emoji: "🇮🇩",
        packing: ["Light clothes", "Sunscreen SPF50", "Mosquito repellent", "Flip flops", "Waterproof bag", "Swim wear"],
        food: [{ name: "Sage Bali", type: "Vegan", rating: 4.9 }, { name: "Locavore", type: "Non-Veg", rating: 4.8 }, { name: "The Shady Shack", type: "Vegetarian", rating: 4.6 }],
        stays: [{ name: "Four Seasons Sayan", type: "Luxury", price: 600 }, { name: "Rice Terrace Villa", type: "Airbnb", price: 55 }, { name: "Puri Garden Hostel", type: "Hostel", price: 12 }],
        gems: ["Tirta Gangga Water Palace", "Tibumana Waterfall", "Sidemen Valley", "Munduk twin lakes"],
        shopping: ["Ubud Art Market", "Seminyak boutiques", "Sukawati Market", "Kuta Beach shops"]
    },
    {
        id: "dubai", name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80", emoji: "🇦🇪",
        packing: ["Light cotton clothes", "Sunglasses", "High SPF sunscreen", "Modest clothing (for mosques)", "Water bottle", "Hat"],
        food: [{ name: "Sufra", type: "Halal", rating: 4.7 }, { name: "Il Ristorante", type: "Non-Veg", rating: 4.8 }, { name: "Wild & the Moon", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "Burj Al Arab", type: "Luxury", price: 1200 }, { name: "Marina Apt", type: "Airbnb", price: 90 }, { name: "Dubai Youth Hostel", type: "Hostel", price: 20 }],
        gems: ["Al Fahidi Historical District", "Al Qudra Lakes", "Hatta Mountain Trail", "Alserkal Avenue"],
        shopping: ["Dubai Mall", "Gold Souk", "Global Village", "Mall of the Emirates"]
    },
    {
        id: "newyork", name: "New York", country: "USA", lat: 40.7128, lng: -74.006, img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80", emoji: "🇺🇸",
        packing: ["Comfortable walking shoes", "Layers", "MetroCard money", "Power bank", "Compact umbrella", "Camera"],
        food: [{ name: "Superiority Burger", type: "Vegetarian", rating: 4.7 }, { name: "Eleven Madison Park", type: "Vegan", rating: 4.9 }, { name: "Peter Luger", type: "Non-Veg", rating: 4.6 }],
        stays: [{ name: "The Plaza", type: "Luxury", price: 700 }, { name: "Brooklyn Loft", type: "Airbnb", price: 150 }, { name: "HI NYC Hostel", type: "Hostel", price: 45 }],
        gems: ["The Cloisters", "Roosevelt Island Tram", "Green-Wood Cemetery", "DUMBO cobblestone streets"],
        shopping: ["Fifth Avenue", "SoHo boutiques", "Chelsea Market", "Brooklyn Flea"]
    },
    {
        id: "santorini", name: "Santorini", country: "Greece", lat: 36.3932, lng: 25.4615, img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80", emoji: "🇬🇷",
        packing: ["Swim wear", "Sunscreen", "Light dresses", "Comfortable sandals", "Camera", "Hat"],
        food: [{ name: "Karma Restaurant", type: "Vegetarian", rating: 4.6 }, { name: "Ambrosia", type: "Non-Veg", rating: 4.8 }, { name: "Lucky's Souvlakis", type: "Non-Veg", rating: 4.5 }],
        stays: [{ name: "Canaves Oia", type: "Luxury", price: 550 }, { name: "Cave House", type: "Airbnb", price: 120 }, { name: "Youth Hostel Oia", type: "Hostel", price: 35 }],
        gems: ["Amoudi Bay (swim to the island)", "Red Beach", "Ancient Akrotiri", "Wine tasting in Pyrgos"],
        shopping: ["Oia souvenirs", "Fira Gold Street", "Atlantis Books", "Local ceramics shops"]
    },
    {
        id: "istanbul", name: "Istanbul", country: "Turkey", lat: 41.0082, lng: 28.9784, img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&q=80", emoji: "🇹🇷",
        packing: ["Modest clothing", "Walking shoes", "Travel adapter", "Scarf", "Umbrella", "Bargaining skills"],
        food: [{ name: "Çiya Sofrası", type: "Halal", rating: 4.8 }, { name: "Karaköy Lokantası", type: "Non-Veg", rating: 4.6 }, { name: "Vegan Istanbul", type: "Vegan", rating: 4.4 }],
        stays: [{ name: "Four Seasons Sultanahmet", type: "Luxury", price: 400 }, { name: "Galata Tower Flat", type: "Airbnb", price: 65 }, { name: "Cheers Hostel", type: "Hostel", price: 15 }],
        gems: ["Balat neighborhood", "Pierre Loti tea garden", "Princes' Islands", "Chora Church mosaics"],
        shopping: ["Grand Bazaar", "Spice Bazaar", "İstinye Park", "Arasta Bazaar"]
    },
    {
        id: "london", name: "London", country: "UK", lat: 51.5074, lng: -0.1278, img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80", emoji: "🇬🇧",
        packing: ["Rain jacket", "Umbrella", "Oyster card", "Adapter (Type G)", "Layers", "Walking shoes"],
        food: [{ name: "Dishoom", type: "Indian", rating: 4.8 }, { name: "The Gate", type: "Vegetarian", rating: 4.6 }, { name: "Sketch", type: "Fine Dining", rating: 4.7 }],
        stays: [{ name: "The Savoy", type: "Luxury", price: 650 }, { name: "Shoreditch Flat", type: "Airbnb", price: 95 }, { name: "Wombat's Hostel", type: "Hostel", price: 28 }],
        gems: ["Leadenhall Market", "Little Venice canals", "Sky Garden (free entry)", "Neal's Yard"],
        shopping: ["Harrods", "Camden Market", "Portobello Road", "Oxford Street"]
    },
    {
        id: "sydney", name: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80", emoji: "🇦🇺",
        packing: ["Sunscreen SPF50", "Swim wear", "Reef-safe products", "Comfortable shoes", "Hat", "Light layers"],
        food: [{ name: "Quay", type: "Fine Dining", rating: 4.9 }, { name: "Yellow", type: "Vegetarian", rating: 4.7 }, { name: "Bourke Street Bakery", type: "Café", rating: 4.6 }],
        stays: [{ name: "Park Hyatt Sydney", type: "Luxury", price: 580 }, { name: "Bondi Beach Apt", type: "Airbnb", price: 110 }, { name: "Wake Up! Sydney", type: "Hostel", price: 22 }],
        gems: ["The Blue Mountains", "Bondi to Coogee walk", "Manly Ferry at sunset", "Barangaroo Reserve"],
        shopping: ["Queen Victoria Building", "The Rocks Market", "Paddington Markets", "Strand Arcade"]
    },
    {
        id: "bangkok", name: "Bangkok", country: "Thailand", lat: 13.7563, lng: 100.5018, img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80", emoji: "🇹🇭",
        packing: ["Light breathable clothes", "Mosquito repellent", "Sunscreen", "Modest temple wear", "Rain poncho", "Power bank"],
        food: [{ name: "Jay Fai", type: "Street Food", rating: 4.9 }, { name: "May Veggie Home", type: "Vegan", rating: 4.5 }, { name: "Gaggan Anand", type: "Fine Dining", rating: 4.8 }],
        stays: [{ name: "Mandarin Oriental", type: "Luxury", price: 350 }, { name: "Riverside Condo", type: "Airbnb", price: 40 }, { name: "NapPark Hostel", type: "Hostel", price: 10 }],
        gems: ["Talad Rot Fai night market", "Airplane Graveyard", "Artist House (Baan Silapin)", "Bang Krachao green island"],
        shopping: ["Chatuchak Weekend Market", "MBK Center", "Asiatique Night Market", "Siam Paragon"]
    },
    {
        id: "maldives", name: "Maldives", country: "Maldives", lat: 3.2028, lng: 73.2207, img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80", emoji: "🇲🇻",
        packing: ["Swim wear", "Reef-safe sunscreen", "Snorkeling gear", "Waterproof phone case", "Light cotton clothes", "Underwater camera"],
        food: [{ name: "Ithaa Undersea", type: "Fine Dining", rating: 4.9 }, { name: "Sea.Fire.Salt", type: "Seafood", rating: 4.7 }, { name: "Local Hedhikaa", type: "Street Food", rating: 4.5 }],
        stays: [{ name: "Soneva Fushi", type: "Luxury", price: 1500 }, { name: "Local island guesthouse", type: "Budget", price: 60 }, { name: "Dhigurah Beach Stay", type: "Airbnb", price: 85 }],
        gems: ["Bioluminescent beach", "Nurse shark point", "Local island hopping", "Sandbank picnic"],
        shopping: ["Malé Fish Market", "STO Trade Centre", "Chaandhanee Magu shops", "Local souvenir stalls"]
    },
    {
        id: "cancun", name: "Cancún", country: "Mexico", lat: 21.1619, lng: -86.8515, img: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=600&q=80", emoji: "🇲🇽",
        packing: ["Sunscreen SPF50", "Swim wear", "Bug spray", "Light clothes", "Snorkeling gear", "Waterproof bag"],
        food: [{ name: "Tacos Rigo", type: "Street Food", rating: 4.8 }, { name: "Puerto Madero", type: "Seafood", rating: 4.7 }, { name: "Green Verde Vegan", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "Nizuc Resort", type: "Luxury", price: 500 }, { name: "Playa Del Carmen Villa", type: "Airbnb", price: 75 }, { name: "Hostel Mundo Joven", type: "Hostel", price: 18 }],
        gems: ["Cenote Ik Kil", "Isla Mujeres", "MUSA underwater museum", "Tulum ruins at sunrise"],
        shopping: ["Mercado 28", "La Isla Shopping Village", "Coral Negro Market", "Fifth Avenue Playa"]
    },
    {
        id: "mumbai", name: "Mumbai", country: "India", lat: 19.076, lng: 72.8777, img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80", emoji: "🇮🇳",
        packing: ["Light cotton clothes", "Umbrella (monsoon)", "Comfortable sandals", "Power bank", "Reusable water bottle", "Mosquito repellent"],
        food: [{ name: "Britannia & Co.", type: "Parsi", rating: 4.8 }, { name: "Bastian", type: "Seafood", rating: 4.7 }, { name: "Yoga House", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "Taj Mahal Palace", type: "Luxury", price: 300 }, { name: "Bandra Studio", type: "Airbnb", price: 45 }, { name: "Zostel Mumbai", type: "Hostel", price: 12 }],
        gems: ["Banganga Tank", "Khotachiwadi heritage village", "Sassoon Docks art", "Elephanta Caves ferry"],
        shopping: ["Colaba Causeway", "Crawford Market", "Linking Road Bandra", "Phoenix Palladium"]
    },
    {
        id: "jaipur", name: "Jaipur", country: "India", lat: 26.9124, lng: 75.7873, img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80", emoji: "🇮🇳",
        packing: ["Sunscreen", "Comfortable walking shoes", "Light scarf (temples)", "Hat", "Water bottle", "Camera"],
        food: [{ name: "Laxmi Misthan Bhandar", type: "Vegetarian", rating: 4.7 }, { name: "Suvarna Mahal", type: "Fine Dining", rating: 4.8 }, { name: "Rawat Misthan Bhandar", type: "Sweets", rating: 4.6 }],
        stays: [{ name: "Rambagh Palace", type: "Luxury", price: 350 }, { name: "Haveli Homestay", type: "Airbnb", price: 30 }, { name: "Moustache Hostel", type: "Hostel", price: 8 }],
        gems: ["Panna Meena ka Kund stepwell", "Nahargarh Fort sunset", "Chand Baori", "Johri Bazaar gem shops"],
        shopping: ["Johari Bazaar", "Bapu Bazaar", "Tripolia Bazaar", "Anokhi (block print)"]
    },
    {
        id: "goa", name: "Goa", country: "India", lat: 15.2993, lng: 74.124, img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80", emoji: "🇮🇳",
        packing: ["Swim wear", "Sunscreen SPF50", "Flip flops", "Light beach clothes", "Mosquito repellent", "Waterproof phone pouch"],
        food: [{ name: "Gunpowder", type: "South Indian", rating: 4.7 }, { name: "Fisherman's Wharf", type: "Seafood", rating: 4.6 }, { name: "Artjuna Garden Café", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "Taj Exotica", type: "Luxury", price: 220 }, { name: "Assagao Villa", type: "Airbnb", price: 35 }, { name: "Jungle Hostel", type: "Hostel", price: 8 }],
        gems: ["Divar Island", "Abandoned Rachol Seminary", "Sweet Water Lake Arambol", "Chapora Fort sunrise"],
        shopping: ["Anjuna Flea Market", "Saturday Night Market", "Mapusa Market", "Panjim boutiques"]
    },
    {
        id: "capetown", name: "Cape Town", country: "South Africa", lat: -33.9249, lng: 18.4241, img: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80", emoji: "🇿🇦",
        packing: ["Layers (weather changes fast)", "Windbreaker", "Hiking shoes", "Sunscreen", "Camera", "Binoculars"],
        food: [{ name: "The Test Kitchen", type: "Fine Dining", rating: 4.9 }, { name: "Harbour House", type: "Seafood", rating: 4.7 }, { name: "Plant Café", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "One&Only Cape Town", type: "Luxury", price: 450 }, { name: "Bo-Kaap Cottage", type: "Airbnb", price: 65 }, { name: "Once in Cape Town", type: "Hostel", price: 15 }],
        gems: ["Bo-Kaap colorful houses", "Chapman's Peak Drive", "Kirstenbosch tree canopy walk", "Boulder's Beach penguins"],
        shopping: ["V&A Waterfront", "Greenmarket Square", "Old Biscuit Mill", "Long Street boutiques"]
    },
    {
        id: "marrakech", name: "Marrakech", country: "Morocco", lat: 31.6295, lng: -7.9811, img: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=600&q=80", emoji: "🇲🇦",
        packing: ["Modest clothing", "Comfortable walking shoes", "Scarf", "Sunscreen", "Bargaining confidence", "Small backpack"],
        food: [{ name: "Nomad", type: "Moroccan", rating: 4.7 }, { name: "Le Jardin", type: "Garden Café", rating: 4.6 }, { name: "Earth Café", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "La Mamounia", type: "Luxury", price: 400 }, { name: "Riad in Medina", type: "Airbnb", price: 50 }, { name: "Equity Point Hostel", type: "Hostel", price: 12 }],
        gems: ["Jardin Majorelle", "Secret rooftop terraces", "Bahia Palace at golden hour", "Atlas Mountain day trip"],
        shopping: ["Jemaa el-Fnaa souks", "Leather tanneries", "Ensemble Artisanal", "Spice markets"]
    },
    {
        id: "nairobi", name: "Nairobi", country: "Kenya", lat: -1.2921, lng: 36.8219, img: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=600&q=80", emoji: "🇰🇪",
        packing: ["Safari clothes (khaki/neutral)", "Binoculars", "Sunscreen", "Insect repellent", "Camera with zoom lens", "Light jacket (highland cool)"],
        food: [{ name: "Carnivore Restaurant", type: "BBQ", rating: 4.7 }, { name: "Talisman", type: "Fusion", rating: 4.8 }, { name: "About Thyme", type: "Vegetarian", rating: 4.5 }],
        stays: [{ name: "Giraffe Manor", type: "Luxury", price: 800 }, { name: "Karen Cottage", type: "Airbnb", price: 55 }, { name: "Wildebeest Eco Camp", type: "Hostel", price: 18 }],
        gems: ["David Sheldrick Elephant Orphanage", "Kazuri Beads factory", "Nairobi National Park city safari", "Karen Blixen Museum"],
        shopping: ["Maasai Market", "Kazuri Beads", "Village Market", "Kariokor Market"]
    },
    {
        id: "rome", name: "Rome", country: "Italy", lat: 41.9028, lng: 12.4964, img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80", emoji: "🇮🇹",
        packing: ["Comfortable walking shoes", "Modest clothing (churches)", "Adapter (Type C/L)", "Sunglasses", "Water bottle", "Camera"],
        food: [{ name: "Da Enzo al 29", type: "Roman", rating: 4.8 }, { name: "Roscioli", type: "Deli", rating: 4.9 }, { name: "Ops!", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "Hotel de Russie", type: "Luxury", price: 500 }, { name: "Trastevere Apartment", type: "Airbnb", price: 95 }, { name: "The Yellow Hostel", type: "Hostel", price: 25 }],
        gems: ["Aventine Keyhole (dome view)", "Trastevere back alleys", "Quartiere Coppedè", "Orange Garden sunset"],
        shopping: ["Via del Corso", "Porta Portese flea market", "Via Condotti luxury", "Campo de' Fiori"]
    },
    {
        id: "reykjavik", name: "Reykjavik", country: "Iceland", lat: 64.1466, lng: -21.9426, img: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=600&q=80", emoji: "🇮🇸",
        packing: ["Thermal layers", "Waterproof jacket", "Hiking boots", "Swim suit (hot springs)", "Camera", "Portable charger"],
        food: [{ name: "Grillið", type: "Fine Dining", rating: 4.8 }, { name: "Bæjarins Beztu", type: "Hot Dogs", rating: 4.6 }, { name: "Kaffi Vinyl", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "The Retreat at Blue Lagoon", type: "Luxury", price: 900 }, { name: "Downtown Reykjavik Flat", type: "Airbnb", price: 120 }, { name: "KEX Hostel", type: "Hostel", price: 35 }],
        gems: ["Secret Lagoon Flúðir", "Fjaðrárgljúfur canyon", "Diamond Beach at sunrise", "Northern Lights from Þingvellir"],
        shopping: ["Laugavegur street", "Kolaportið flea market", "Handknitting Association", "Reykjavik Art Museum shop"]
    },
];

/* World Map with real image background + SVG overlay */
function WorldMapSVG({ pins, onPinClick, selected }: { pins: Destination[]; onPinClick: (d: Destination) => void; selected: string | null }) {
    const toXY = (lat: number, lng: number) => {
        const x = ((lng + 180) / 360) * 900;
        const y = ((90 - lat) / 180) * 450;
        return { x, y };
    };

    return (
        <div className="relative w-full" style={{ aspectRatio: "2/1" }}>
            {/* Real world map image background */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <div className="absolute inset-0" style={{
                    backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')",
                    backgroundSize: "92% auto",
                    backgroundPosition: "center 55%",
                    backgroundRepeat: "no-repeat",
                    filter: "invert(1) brightness(0.35) sepia(1) hue-rotate(180deg) saturate(3)",
                    opacity: 0.6,
                }} />
                {/* Color overlay for consistent tinting */}
                <div className="absolute inset-0 bg-gradient-to-b from-sky-900/10 via-transparent to-cyan-900/10 mix-blend-overlay" />
            </div>

            {/* SVG overlay for pins, arcs, grid */}
            <svg viewBox="0 0 900 450" className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 0 20px rgba(56,189,248,0.1))" }}>
                <defs>
                    <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(56,189,248,0.8)" />
                        <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                    </radialGradient>
                    <radialGradient id="pinGlowActive" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                        <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                    </radialGradient>
                    <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>

                {/* Subtle grid */}
                <g stroke="rgba(56,189,248,0.03)" strokeWidth="0.5">
                    {Array.from({length: 9}, (_, i) => <line key={`h${i}`} x1="0" y1={i * 50} x2="900" y2={i * 50} />)}
                    {Array.from({length: 18}, (_, i) => <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" />)}
                </g>

                {/* Flight arcs when selected */}
                {selected && pins.map((pin) => {
                    if (pin.id === selected) return null;
                    const from = toXY(pins.find(p => p.id === selected)!.lat, pins.find(p => p.id === selected)!.lng);
                    const to = toXY(pin.lat, pin.lng);
                    const midX = (from.x + to.x) / 2;
                    const midY = Math.min(from.y, to.y) - 50;
                    return (
                        <path key={`arc-${pin.id}`} d={`M${from.x},${from.y} Q${midX},${midY} ${to.x},${to.y}`}
                            fill="none" stroke="rgba(56,189,248,0.25)" strokeWidth="1.5" strokeDasharray="6,4">
                            <animate attributeName="stroke-dashoffset" values="0;-20" dur="1.5s" repeatCount="indefinite" />
                        </path>
                    );
                })}

                {/* Pins */}
                {pins.map((pin) => {
                    const { x, y } = toXY(pin.lat, pin.lng);
                    const isSelected = selected === pin.id;
                    return (
                        <g key={pin.id} onClick={() => onPinClick(pin)} className="cursor-pointer" filter={isSelected ? "url(#glow)" : undefined}>
                            <circle cx={x} cy={y} r="22" fill={isSelected ? "url(#pinGlowActive)" : "url(#pinGlow)"} opacity={isSelected ? 0.6 : 0.3}>
                                <animate attributeName="r" values="18;26;18" dur="3s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values={isSelected ? "0.6;0.2;0.6" : "0.3;0.1;0.3"} dur="3s" repeatCount="indefinite" />
                            </circle>
                            <circle cx={x} cy={y} r={isSelected ? 6 : 4} fill={isSelected ? "#ffffff" : "#38bdf8"} stroke={isSelected ? "#38bdf8" : "rgba(255,255,255,0.6)"} strokeWidth="2">
                                <animate attributeName="r" values={isSelected ? "5;7;5" : "3.5;5;3.5"} dur="2.5s" repeatCount="indefinite" />
                            </circle>
                            <text x={x} y={y - 16} textAnchor="middle" fill={isSelected ? "#ffffff" : "rgba(255,255,255,0.8)"} fontSize="10" fontWeight="600" letterSpacing="0.5" className="pointer-events-none select-none" style={{ textShadow: "0 2px 6px rgba(0,0,0,0.9)" }}>{pin.name}</text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

export default function WorldMapPage() {
    const [selected, setSelected] = useState<Destination | null>(null);
    const [activeTab, setActiveTab] = useState("packing");

    const tabs = [
        { key: "packing", icon: "🧳", label: "Packing" },
        { key: "food", icon: "🍽️", label: "Food" },
        { key: "stays", icon: "🏨", label: "Stays" },
        { key: "gems", icon: "💎", label: "Gems" },
        { key: "shopping", icon: "🛍️", label: "Shopping" },
    ];

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Interactive Map</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Explore the <span className="gradient-text">World</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Click on any destination pin to discover packing lists, food, stays, hidden gems, and shopping.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Map */}
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
                        className="lg:col-span-3 glass-strong rounded-3xl p-4 relative overflow-hidden">
                        {/* Atmosphere glow */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-sky-500/5 rounded-full blur-[80px] pointer-events-none" />
                        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                            <div className="px-3 py-1.5 rounded-full glass text-xs text-slate-400 backdrop-blur-xl border border-white/10">
                                {selected ? `📍 ${selected.name}, ${selected.country}` : "🌍 Click a pin to explore"}
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] text-white/30 uppercase tracking-wider">{destinations.length} destinations</span>
                                <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                            </div>
                        </div>
                        <WorldMapSVG pins={destinations} onPinClick={(d) => { setSelected(d); setActiveTab("packing"); }} selected={selected?.id || null} />
                    </motion.div>

                    {/* Info panel */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            {selected ? (
                                <motion.div key={selected.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}
                                    className="glass-strong rounded-3xl overflow-hidden space-y-0">
                                    {/* Hero image */}
                                    <div className="relative h-40 overflow-hidden">
                                        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${selected.img}')` }} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-transparent" />
                                        <button onClick={() => setSelected(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all border border-white/10">&times;</button>
                                        <div className="absolute bottom-4 left-5">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-lg">{selected.emoji}</span>
                                                <h2 className="text-2xl font-display font-bold text-white">{selected.name}</h2>
                                            </div>
                                            <p className="text-white/50 text-sm">📍 {selected.country}</p>
                                        </div>
                                    </div>

                                    {/* Stats row */}
                                    <div className="grid grid-cols-3 gap-2 px-5 pt-4 pb-2">
                                        <div className="glass rounded-lg p-2 text-center">
                                            <p className="text-white font-bold text-sm">{selected.food.length}</p>
                                            <p className="text-white/40 text-[10px]">Restaurants</p>
                                        </div>
                                        <div className="glass rounded-lg p-2 text-center">
                                            <p className="text-white font-bold text-sm">{selected.stays.length}</p>
                                            <p className="text-white/40 text-[10px]">Stays</p>
                                        </div>
                                        <div className="glass rounded-lg p-2 text-center">
                                            <p className="text-white font-bold text-sm">{selected.gems.length}</p>
                                            <p className="text-white/40 text-[10px]">Hidden Gems</p>
                                        </div>
                                    </div>

                                    <div className="px-5 pb-5 space-y-4">

                                    {/* Tabs */}
                                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                                        {tabs.map((tab) => (
                                            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                                                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${activeTab === tab.key ? "bg-primary/20 text-primary border border-primary/30" : "glass text-slate-400 hover:text-white"
                                                    }`}>
                                                <span>{tab.icon}</span>{tab.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Tab content */}
                                    <AnimatePresence mode="wait">
                                        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                            className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                                            {activeTab === "packing" && selected.packing.map((item, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass text-sm text-slate-300">
                                                    <span className="text-primary">•</span>{item}
                                                </div>
                                            ))}
                                            {activeTab === "food" && selected.food.map((r, i) => (
                                                <div key={i} className="p-3 rounded-xl glass">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-white text-sm font-semibold">{r.name}</span>
                                                        <span className="text-yellow-400 text-xs">⭐ {r.rating}</span>
                                                    </div>
                                                    <span className="text-xs text-slate-500">{r.type}</span>
                                                </div>
                                            ))}
                                            {activeTab === "stays" && selected.stays.map((s, i) => (
                                                <div key={i} className="p-3 rounded-xl glass flex items-center justify-between">
                                                    <div>
                                                        <span className="text-white text-sm font-semibold">{s.name}</span>
                                                        <span className="block text-xs text-slate-500">{s.type}</span>
                                                    </div>
                                                    <span className="text-primary font-bold text-sm">${s.price}/n</span>
                                                </div>
                                            ))}
                                            {activeTab === "gems" && selected.gems.map((g, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass text-sm text-slate-300">
                                                    <span className="text-accent">💎</span>{g}
                                                </div>
                                            ))}
                                            {activeTab === "shopping" && selected.shopping.map((s, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass text-sm text-slate-300">
                                                    <span className="text-pink-400">🛍️</span>{s}
                                                </div>
                                            ))}
                                        </motion.div>
                                    </AnimatePresence>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="glass-strong rounded-3xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-6xl mb-4">🗺️</motion.div>
                                    <h3 className="text-xl font-display font-bold text-white mb-2">Select a Destination</h3>
                                    <p className="text-slate-400 text-sm">Click on any glowing pin on the map to see travel insights.</p>
                                    <div className="flex flex-wrap gap-2 justify-center mt-6">
                                        {destinations.map((d) => (
                                            <button key={d.id} onClick={() => { setSelected(d); setActiveTab("packing"); }}
                                                className="px-3 py-1.5 rounded-lg glass text-xs text-slate-400 hover:text-primary transition-all">{d.name}</button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
