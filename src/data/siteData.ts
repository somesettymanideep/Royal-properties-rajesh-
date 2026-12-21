export type PageRoute = 'home' | 'about' | 'properties' | 'contact';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineStart: string;
  headlineAccent: string;
  headlineEnd: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: 'customers' | 'properties' | 'years' | 'markets';
}

export interface StrengthItem {
  title: string;
  description: string;
  icon: 'quality' | 'transparency' | 'customer' | 'value';
}

export interface PropertyCategory {
  id: 'Residential' | 'Commercial' | 'Open Plots';
  title: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface MarketItem {
  id: string;
  code: string;
  name: string;
  locationValue: 'Vijayawada–Guntur' | 'Hyderabad';
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  market: string;
  rating: number;
  quote: string;
  image: string;
}

export const BRAND = {
  name: 'Royal Properties',
  tagline: 'Building a better tomorrow with premium real estate solutions.',
  phone: '+91 98765 43210',
  hours: 'Mon – Sat: 9 AM – 7 PM',
  email: 'info@realestate.com',
  emailNote: 'We reply within 24 hrs',
  addressLine1: '123 Business Street,',
  addressLine2: 'Vijayawada – 520001',
  fullAddress: '123 Business Street, Vijayawada – 520001',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=MG+Road+Vijayawada+Andhra+Pradesh+520001',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Vijayawada%2C%20Andhra%20Pradesh%20520001&t=&z=13&ie=UTF8&iwloc=&output=embed',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'BUILDING A BETTER TOMORROW',
    headlineStart: 'Discover Spaces.',
    headlineAccent: 'Experience Exceptional',
    headlineEnd: 'Living.',
    description:
      'Explore premium residential and commercial properties in the most promising locations. We help you find the right property with confidence, transparency, and trust.',
    image: '/images/hero-villa-1.jpg',
    imageAlt: 'Modern luxury villa illuminated in warm gold at twilight beside a calm reflecting pool',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact Us',
  },
  {
    id: 'slide-2',
    eyebrow: 'TIMELESS ARCHITECTURE',
    headlineStart: 'Premium Properties for a',
    headlineAccent: 'Brighter',
    headlineEnd: 'Future.',
    description:
      'Curated luxury villas, Grade-A commercial spaces, and strategically located open plots crafted for discerning families and long-term investors.',
    image: '/images/contact-building.jpg',
    imageAlt: 'Contemporary waterfront luxury villa terrace overlooking glowing evening reflections',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact Us',
  },
  {
    id: 'slide-3',
    eyebrow: 'STRATEGIC INVESTMENTS',
    headlineStart: 'Trusted Real Estate Across',
    headlineAccent: 'Key Growth',
    headlineEnd: 'Markets.',
    description:
      'From the emerging corridor of Vijayawada–Guntur to the thriving skyline of Hyderabad, every recommendation is backed by clear documentation and market insight.',
    image: '/images/market-vijayawada.jpg',
    imageAlt: 'Prestigious modern gated luxury enclave glowing warmly at dusk',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact Us',
  },
];

export const STATS: StatItem[] = [
  { value: 2500, suffix: '+', label: 'Happy Customers', icon: 'customers' },
  { value: 120, suffix: '+', label: 'Properties Delivered', icon: 'properties' },
  { value: 15, suffix: '+', label: 'Years of Excellence', icon: 'years' },
  { value: 3, suffix: '', label: 'Key Markets', icon: 'markets' },
];

export const STRENGTHS: StrengthItem[] = [
  {
    title: 'Premium Quality',
    description: 'Handpicked architectural developments built to enduring standards.',
    icon: 'quality',
  },
  {
    title: 'Transparent Dealings',
    description: 'Clear titles, honest advisory, and complete regulatory diligence.',
    icon: 'transparency',
  },
  {
    title: 'Customer-First Approach',
    description: 'Tailored guidance from initial discovery through seamless handover.',
    icon: 'customer',
  },
  {
    title: 'Long-Term Value',
    description: 'Prime locations positioned for sustained appreciation and lifestyle comfort.',
    icon: 'value',
  },
];

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  {
    id: 'Residential',
    title: 'Residential Properties',
    subtitle: 'Luxury villas, apartments, and independent houses designed for refined living.',
    ctaLabel: 'Explore Residential',
    image: '/images/hero-villa-1.jpg',
    imageAlt: 'Luxury modern residential villa illuminated at dusk',
    highlights: ['Gated Villas', 'Sky Apartments', 'Independent Homes'],
  },
  {
    id: 'Commercial',
    title: 'Commercial Properties',
    subtitle: 'Office spaces, commercial buildings, and high-visibility retail properties.',
    ctaLabel: 'Explore Commercial',
    image: '/images/about-architecture.jpg',
    imageAlt: 'Contemporary glass commercial office tower at golden hour',
    highlights: ['Grade-A Offices', 'Retail Plazas', 'Business Suites'],
  },
  {
    id: 'Open Plots',
    title: 'Open Plots',
    subtitle: 'Residential plots, investment land, and premium master-planned layouts.',
    ctaLabel: 'Explore Plots',
    image: '/images/market-vijayawada.jpg',
    imageAlt: 'Aerial view of a landscaped master-planned residential open plot layout',
    highlights: ['CRDA & HMDA Layouts', 'Corner Plots', 'Investment Land'],
  },
];

export const MARKETS: MarketItem[] = [
  {
    id: 'vijayawada-guntur',
    code: 'MARKET 01',
    name: 'Vijayawada – Guntur',
    locationValue: 'Vijayawada–Guntur',
    description:
      'High-potential residential and commercial property opportunities across Andhra Pradesh’s rapidly growing capital region.',
    highlights: ['Riverside & Highway Corridors', 'Villa Enclaves & Layouts'],
    image: '/images/market-vijayawada.jpg',
    imageAlt: 'Aerial twilight photograph of Vijayawada bridge illuminated over the Krishna River',
  },
  {
    id: 'hyderabad',
    code: 'MARKET 02',
    name: 'Hyderabad',
    locationValue: 'Hyderabad',
    description:
      'Modern residential communities and premier commercial developments in one of India’s most dynamic real estate destinations.',
    highlights: ['High-Growth Urban Corridors', 'Commercial & Luxury Living'],
    image: '/images/contact-building.jpg',
    imageAlt: 'Iconic golden hour photograph of Hyderabad Charminar and skyline',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ramesh',
    name: 'Ramesh Kumar',
    role: 'Home Buyer',
    market: 'Vijayawada',
    rating: 5,
    quote:
      'A truly professional team. They helped us find our dream home with complete ease, honest advice, and crystal-clear documentation from day one.',
    image: '/images/client-ramesh.jpg',
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    role: 'Property Investor',
    market: 'Hyderabad',
    rating: 5,
    quote:
      'Excellent service and a completely transparent process. Their market insights in Hyderabad helped me make a confident long-term investment. Highly recommend!',
    image: '/images/client-priya.jpg',
  },
  {
    id: 'suresh',
    name: 'Suresh Babu',
    role: 'Business Owner',
    market: 'Vijayawada – Guntur',
    rating: 5,
    quote:
      'Great experience! Best real estate partner in Vijayawada. They understood our commercial requirements immediately and delivered an ideal location.',
    image: '/images/client-suresh.jpg',
  },
  {
    id: 'ananya',
    name: 'Ananya Reddy',
    role: 'Villa Owner',
    market: 'Hyderabad',
    rating: 5,
    quote:
      'From our very first consultation to handover, every detail felt thoughtful and trustworthy. The team made purchasing our family villa effortless.',
    image: '/images/client-priya.jpg',
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  '₹1 Crore – ₹2.5 Crore',
  '₹2.5 Crore – ₹5 Crore',
  '₹5 Crore+',
];

export interface AchievementItem {
  text: string;
}

export interface AwardItem {
  title: string;
  year: string;
  icon: 'trophy' | 'gem' | 'handshake' | 'award';
}

export interface PropertyListing {
  id: string;
  category: 'Residential' | 'Commercial' | 'Open Plots';
  categoryLabel: 'Residential Properties' | 'Commercial Properties' | 'Open Plots';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  location: 'Vijayawada–Guntur' | 'Hyderabad';
  highlights: string[];
  overview: string;
}

export const FOUNDER_ACHIEVEMENTS: AchievementItem[] = [
  { text: '20+ Years of Real Estate Experience' },
  { text: '2,500+ Happy Customers' },
  { text: '120+ Properties Delivered' },
  { text: '3 Key Markets Covered' },
  { text: 'Recognized for Excellence in Real Estate Services' },
];

export const AWARDS: AwardItem[] = [
  { title: 'Real Estate Excellence Award', year: '2020', icon: 'trophy' },
  { title: 'Trusted Brand of the Year', year: '2021', icon: 'gem' },
  { title: 'Customer Choice Award', year: '2022', icon: 'handshake' },
  { title: 'Industry Leadership Award', year: '2024', icon: 'award' },
];

export const PROPERTY_LISTINGS: PropertyListing[] = [
  {
    id: 'luxury-villas-apartments',
    category: 'Residential',
    categoryLabel: 'Residential Properties',
    title: 'Luxury Villas & Apartments',
    description: 'Modern homes in prime locations with world-class amenities.',
    image: '/images/hero-villa-1.jpg',
    imageAlt: 'Luxury modern villa illuminated warmly at twilight',
    location: 'Vijayawada–Guntur',
    highlights: ['Gated Communities', 'Clubhouse & Pool', '24/7 Security', 'Vastu Compliant'],
    overview:
      'Architecturally refined villas and high-rise apartments combining serene living spaces, premium finishes, and effortless connectivity to top schools and business hubs.',
  },
  {
    id: 'premium-commercial-spaces',
    category: 'Commercial',
    categoryLabel: 'Commercial Properties',
    title: 'Premium Commercial Spaces',
    description: 'Ideal spaces for your business growth and success.',
    image: '/images/about-architecture.jpg',
    imageAlt: 'Sleek glass commercial office towers rising at dusk',
    location: 'Hyderabad',
    highlights: ['Grade-A Facades', 'High-Speed Elevators', 'Ample Parking', 'Prime Corridors'],
    overview:
      'Contemporary office complexes and business towers designed for forward-thinking enterprises seeking visibility, scalability, and strong rental yield.',
  },
  {
    id: 'premium-open-plots',
    category: 'Open Plots',
    categoryLabel: 'Open Plots',
    title: 'Premium Open Plots',
    description: 'Invest in prime land for a better tomorrow.',
    image: '/images/market-vijayawada.jpg',
    imageAlt: 'Scenic riverfront growth corridor in Vijayawada at twilight',
    location: 'Vijayawada–Guntur',
    highlights: ['Clear Title Deeds', 'Wide Avenue Roads', 'Landscaped Parks', 'Ready Registration'],
    overview:
      'Master-planned open residential layouts situated in rapidly appreciating growth corridors with complete infrastructure and verified documentation.',
  },
  {
    id: 'independent-houses',
    category: 'Residential',
    categoryLabel: 'Residential Properties',
    title: 'Independent Houses',
    description: 'Spacious and elegant homes for a comfortable living.',
    image: '/images/contact-building.jpg',
    imageAlt: 'Warmly lit modern bronze and glass residence at evening',
    location: 'Hyderabad',
    highlights: ['Private Terraces', 'Custom Interiors', 'Covered Parking', 'Peaceful Enclaves'],
    overview:
      'Thoughtfully crafted independent residences offering privacy, generous floor plans, and timeless architectural charm for growing families.',
  },
  {
    id: 'retail-spaces',
    category: 'Commercial',
    categoryLabel: 'Commercial Properties',
    title: 'Retail Spaces',
    description: 'Grow your business in high-visibility locations.',
    image: '/images/about-architecture.jpg',
    imageAlt: 'Modern commercial retail complex illuminated in warm gold light',
    location: 'Vijayawada–Guntur',
    highlights: ['Main-Road Frontage', 'High Footfall Zones', 'Flexible Floor Plates', 'Modern Utilities'],
    overview:
      'Strategic retail showrooms and commercial storefronts positioned along bustling avenues to maximize brand presence and customer engagement.',
  },
  {
    id: 'investment-lands',
    category: 'Open Plots',
    categoryLabel: 'Open Plots',
    title: 'Investment Lands',
    description: 'Secure your investment with prime plots.',
    image: '/images/market-vijayawada.jpg',
    imageAlt: 'Illuminated urban expansion corridor overlooking the river',
    location: 'Hyderabad',
    highlights: ['High Appreciation Zones', 'Highway Connectivity', 'Gated Perimeters', 'Flexible Sizes'],
    overview:
      'Curated land parcels selected through rigorous market analysis, offering long-term capital growth across Andhra Pradesh and Telangana.',
  },
];

export const KEY_ADVANTAGES = [
  { title: 'Prime Locations', icon: 'trophy' as const },
  { title: 'Trusted & Transparent', icon: 'shield' as const },
  { title: 'High Appreciation', icon: 'trending' as const },
  { title: 'Dedicated Support', icon: 'handshake' as const },
];
