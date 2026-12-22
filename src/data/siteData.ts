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
    image: './images/slide-one-banner.webp',
    imageAlt: 'Royal Properties hero banner one',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact Us',
  },
  {
    id: 'slide-2',
    eyebrow: 'BUILDING A BETTER TOMORROW',
    headlineStart: 'Discover Spaces.',
    headlineAccent: 'Experience Exceptional',
    headlineEnd: 'Living.',
    description:
      'Explore premium residential and commercial properties in the most promising locations. We help you find the right property with confidence, transparency, and trust.',
    image: './images/slide-two-image.webp',
    imageAlt: 'Royal Properties hero banner two',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact Us',
  },
  {
    id: 'slide-3',
    eyebrow: 'BUILDING A BETTER TOMORROW',
    headlineStart: 'Discover Spaces.',
    headlineAccent: 'Experience Exceptional',
    headlineEnd: 'Living.',
    description:
      'Explore premium residential and commercial properties in the most promising locations. We help you find the right property with confidence, transparency, and trust.',
    image: './images/slide-three.webp',
    imageAlt: 'Royal Properties hero banner three',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact Us',
  },
];

export const STATS: StatItem[] = [
  { value: 2500, suffix: '+', label: 'Happy Customers', icon: 'customers' },
  { value: 120, suffix: '+', label: 'Properties Delivered', icon: 'properties' },
  { value: 22, suffix: '+', label: 'Years of Excellence', icon: 'years' },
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
    image: './images/resendital-properties.webp',
    imageAlt: 'Luxury modern residential villa illuminated at dusk',
    highlights: ['Gated Villas', 'Sky Apartments', 'Independent Homes'],
  },
  {
    id: 'Commercial',
    title: 'Commercial Properties',
    subtitle: 'Office spaces, commercial buildings, and high-visibility retail properties.',
    ctaLabel: 'Explore Commercial',
    image: './images/commerical-properties.webp',
    imageAlt: 'Contemporary glass commercial office tower at golden hour',
    highlights: ['Grade-A Offices', 'Retail Plazas', 'Business Suites'],
  },
  {
    id: 'Open Plots',
    title: 'Open Plots',
    subtitle: 'Residential plots, investment land, and premium master-planned layouts.',
    ctaLabel: 'Explore Plots',
    image: './images/open-plots.webp',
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
    image: './images/vijayawada-prakasam-barrage.webp',
    imageAlt: 'Scenic view of Prakasam Barrage in Vijayawada over the Krishna River',
  },
  {
    id: 'hyderabad',
    code: 'MARKET 02',
    name: 'Hyderabad',
    locationValue: 'Hyderabad',
    description:
      'Modern residential communities and premier commercial developments in one of India’s most dynamic real estate destinations.',
    highlights: ['High-Growth Urban Corridors', 'Commercial & Luxury Living'],
    image: './images/hyderabad.webp',
    imageAlt: 'Iconic photograph of Hyderabad city skyline and landmarks',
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
    image: './images/client-ramesh.webp',
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    role: 'Property Investor',
    market: 'Hyderabad',
    rating: 5,
    quote:
      'Excellent service and a completely transparent process. Their market insights in Hyderabad helped me make a confident long-term investment. Highly recommend!',
    image: './images/client-priya.webp',
  },
  {
    id: 'suresh',
    name: 'Suresh Babu',
    role: 'Business Owner',
    market: 'Vijayawada – Guntur',
    rating: 5,
    quote:
      'Great experience! Best real estate partner in Vijayawada. They understood our commercial requirements immediately and delivered an ideal location.',
    image: './images/client-suresh.webp',
  },
  {
    id: 'ananya',
    name: 'Ananya Reddy',
    role: 'Villa Owner',
    market: 'Hyderabad',
    rating: 5,
    quote:
      'From our very first consultation to handover, every detail felt thoughtful and trustworthy. The team made purchasing our family villa effortless.',
    image: './images/client-priya.webp',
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

export interface PropertyConfiguration {
  name: string;
  facing: string;
  plotSize: string;
  builtUpArea: string;
  breakdown?: { label: string; value: string }[];
  features: string[];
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
  developer?: string;
  tagline?: string;
  fullAddress?: string;
  corporateOffice?: string;
  phones?: string[];
  consultant?: string;
  projectStats?: { label: string; value: string }[];
  gallery?: { src: string; caption: string }[];
  configurations?: PropertyConfiguration[];
  masterPlanLegend?: string[];
  amenities?: { title: string; items: string[] }[];
  specifications?: { label: string; value: string }[];
  proximity?: { category: string; items: { time: string; place: string }[] }[];
  previousProjects?: string[];
}

export const FOUNDER_ACHIEVEMENTS: AchievementItem[] = [
  { text: '22+ Years of Real Estate Experience' },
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
    id: 'sree-fortune-green-fields',
    category: 'Residential',
    categoryLabel: 'Residential Properties',
    title: 'Sree Fortune Green Fields',
    tagline: 'A Breath of Luxury, A Touch of Green',
    developer: 'Sree Fortune Infra and Developers',
    description:
      'Ultra luxury triplex villas & villaments in a 4.5-acre gated community at KLU Road, Tadepalli, Guntur.',
    image: './images/main-image.webp',
    imageAlt: 'Sree Fortune Green Fields main project view',
    location: 'Vijayawada–Guntur',
    fullAddress: 'KLU Road, Tadepalli, Guntur – 522 501',
    corporateOffice:
      '6th Floor, Hotel Sree Fortune Grand, Prathuru Road, Tadepalli, Guntur – 522 501',
    phones: ['+91 7407 07 7979', '+91 8096 71 8888'],
    consultant:
      'SRK Consultancy — Plot No. 56, KP Nagar, Benz Circle, Vijayawada (B. Raja Sekhar Reddy)',
    highlights: [
      '4.5 Acres Gated Community',
      '45 Luxury Triplex Villas',
      '12 Exclusive Villaments',
      'Clubhouse & Rooftop Pool',
    ],
    overview:
      'Set across a beautifully planned 4.5-acre green enclave on KLU Road, Tadepalli, Sree Fortune Green Fields is a serene boutique community blending contemporary architecture with lush avenue plantations. With only 45 triplex villas (East & West facing) and 12 expansive 3 BHK villaments, every home guarantees privacy, natural light, wide 40\' & 30\' internal roads, a grand clubhouse with rooftop infinity swimming pool, and effortless connectivity to NH-16, KL University, Vijayawada, and Amaravati.',
    projectStats: [
      { label: 'Gated Community', value: '4.5 Acres' },
      { label: 'Triplex Villas', value: '45 Units' },
      { label: 'Luxury Villaments', value: '12 Units' },
      { label: 'Main / Internal Roads', value: "40' / 30' Wide" },
    ],
    gallery: [
      {
        src: './images/main-image.webp',
        caption: 'Sree Fortune Green Fields — Main View',
      },
      {
        src: './images/Masterplan.webp',
        caption: 'Sree Fortune Green Fields — Master Plan',
      },
      {
        src: './images/east-facing-villa.webp',
        caption: 'East Facing Triplex Villa',
      },
      {
        src: './images/west-facing-villa.webp',
        caption: 'West Facing Triplex Villa',
      },
    ],
    configurations: [
      {
        name: 'East Facing Triplex Villa',
        facing: 'East',
        plotSize: '240 Sq. yds.',
        builtUpArea: '4,115 sft.',
        breakdown: [
          { label: 'Ground Floor Area', value: '1,514 sft.' },
          { label: 'First Floor Area', value: '1,201 sft.' },
          { label: 'Second Floor Area', value: '1,400 sft.' },
          { label: 'Total Built-up Area', value: '4,115 sft.' },
        ],
        features: [
          "30' Wide Road Frontage",
          '2-Car Covered Parking',
          'Lift Provision',
          'Home Theater & Bar Lounge',
          'Dry & Wet Kitchens, Store & Utility',
          'Deck Area, Puja, Study & Open Terrace',
        ],
      },
      {
        name: 'West Facing Triplex Villa',
        facing: 'West',
        plotSize: '240 Sq. yds.',
        builtUpArea: '4,115 sft.',
        breakdown: [
          { label: 'Ground Floor Area', value: '1,514 sft.' },
          { label: 'First Floor Area', value: '1,201 sft.' },
          { label: 'Second Floor Area', value: '1,400 sft.' },
          { label: 'Total Built-up Area', value: '4,115 sft.' },
        ],
        features: [
          "30' Wide Road Frontage",
          '2-Car Covered Parking',
          'Lift Provision',
          'Home Theater & Bar Lounge',
          'Master Bedrooms with Walk-in Wardrobes',
          'Covered Sit-Out & Open Terrace',
        ],
      },
      {
        name: 'East Facing Triplex Villa',
        facing: 'East',
        plotSize: '204 Sq. yds.',
        builtUpArea: '3,411 sft.',
        breakdown: [
          { label: 'Ground Floor Area', value: '1,264 sft.' },
          { label: 'First Floor Area', value: '1,160 sft.' },
          { label: 'Second Floor Area', value: '987 sft.' },
          { label: 'Total Built-up Area', value: '3,411 sft.' },
        ],
        features: [
          'Private Lift Provision',
          'Home Theater & Family Living / Gym',
          'Walk-in Wardrobes & Wide Balconies',
          'Puja Room & Open Terrace',
        ],
      },
      {
        name: 'West Facing Triplex Villa',
        facing: 'West',
        plotSize: '204 Sq. yds.',
        builtUpArea: '3,411 sft.',
        breakdown: [
          { label: 'Ground Floor Area', value: '1,264 sft.' },
          { label: 'First Floor Area', value: '1,160 sft.' },
          { label: 'Second Floor Area', value: '987 sft.' },
          { label: 'Total Built-up Area', value: '3,411 sft.' },
        ],
        features: [
          'Private Lift Provision',
          'Home Theater & Family Living / Gym',
          'Deck Area & Wide Balconies',
          'Puja Room & Open Terrace',
        ],
      },
      {
        name: 'East Facing Triplex Villa',
        facing: 'East',
        plotSize: '164 Sq. yds.',
        builtUpArea: '2,513 sft.',
        breakdown: [
          { label: 'Ground Floor Area', value: '961 sft.' },
          { label: 'First Floor Area', value: '869 sft.' },
          { label: 'Second Floor Area', value: '683 sft.' },
          { label: 'Total Built-up Area', value: '2,513 sft.' },
        ],
        features: [
          'Smart Triplex Layout',
          'Home Theater & Family Living',
          "4' Wide Balcony & Open Terrace",
          'Puja Room & Covered Parking',
        ],
      },
      {
        name: 'West Facing Triplex Villa',
        facing: 'West',
        plotSize: '171 Sq. yds.',
        builtUpArea: '2,700 sft.',
        breakdown: [
          { label: 'Ground Floor Area', value: '1,009 sft.' },
          { label: 'First Floor Area', value: '908 sft.' },
          { label: 'Second Floor Area', value: '783 sft.' },
          { label: 'Total Built-up Area', value: '2,700 sft.' },
        ],
        features: [
          'Smart Triplex Layout',
          'Home Theater & Family Living / Gym',
          'Sit-Out, Puja & Open Terrace',
          'Covered Parking & Walk-in Dressing',
        ],
      },
      {
        name: 'Luxury 3 BHK Villament — Flat 01 & 02',
        facing: 'East',
        plotSize: 'Typical Floor Plan',
        builtUpArea: '4,270.017 sft.',
        breakdown: [
          { label: 'Flat No. 01 (East · 3 BHK)', value: '4,270.017 sft.' },
          { label: 'Flat No. 02 (East · 3 BHK)', value: '4,270.017 sft.' },
        ],
        features: [
          '12 Exclusive Boutique Units',
          'Private Home Theater & Grand Living Room',
          'Walk-in Wardrobes in Bedrooms',
          "6' to 7' Wide Balconies & Private Lawn / Sit-Out",
          'Puja Room, Store & Utility Wash',
        ],
      },
    ],
    masterPlanLegend: [
      'Entrance / Exit',
      'Avenue Plantation',
      'Multiple Sitting Area',
      'Open Gym',
      'Lawn',
      'Rooftop Swimming Pool',
      'Club House',
      'Amphitheater',
      'Box Cricket',
      'Villaments',
      "Children's Play Area",
      'Walking / Sitting Area',
      'Basketball Court',
    ],
    amenities: [
      {
        title: 'Clubhouse Amenities',
        items: [
          'Multi Purpose Hall',
          'Reception & Guest Lounge',
          'Maintenance Office',
          'Fully-Equipped Gym',
          'Yoga / Aerobics Desk',
          'Supermarket (Provision)',
          'Spa (Provision)',
          'Saloon (Provision)',
          'Basketball Court',
          'Multi Purpose Room',
          'Business Lounge',
          'Amphitheater',
          'Terrace Swimming Pool',
          'Indoor Games',
          'Library',
          'Kids Zone',
          '100% DG Back-up',
        ],
      },
      {
        title: 'Outdoor & Wellness',
        items: [
          'Cricket Net / Box Cricket',
          'Basketball Hoop',
          'Toddlers Play Area',
          'Swings for Kids',
          'Designer Landscape & Avenue Plantation',
          'Meditation / Healing Gardens',
          'Wellness Centre with Spa, Steam & Sauna',
          'Tree-lined Jogging & Walking Track',
          'Rooftop Infinity Swimming Pool',
        ],
      },
    ],
    specifications: [
      { label: 'Structure', value: 'RCC-framed structure.' },
      {
        label: 'Walls',
        value: 'Red Brick masonry for peripheral and internal walls.',
      },
      {
        label: 'Plastering & Painting',
        value:
          'Internal walls with smooth plaster finish and emulsion paint. External walls with water-proof plaster and exterior grade emulsion paint.',
      },
      {
        label: 'Doors',
        value:
          'Main Door: Veneer finish with solid wood frame and designer flush door shutter / Veneer doors.',
      },
      {
        label: 'Flooring',
        value:
          'Vitrified tiles for foyer, living, dining and granite for staircase. Vitrified tiles / flamed granite for kitchen and utility area. Wooden laminate or vitrified tiles for all bedrooms and family room. Anti-skid ceramic tiles for balcony and toilets.',
      },
      { label: 'Kitchen', value: 'Water point & power provisions.' },
      {
        label: 'Windows',
        value: 'Three-track UPVC shutters with clear glass.',
      },
      {
        label: 'Bathroom',
        value:
          'Ceramic glazed tiles dado up to 8 feet height. White EWC and washbasin with granite. CP fittings and accessories.',
      },
      {
        label: 'Plumbing',
        value:
          'Premium quality CP fittings. Premium quality PVC drainage & storm water pipes.',
      },
      {
        label: 'Electrical',
        value:
          'Concealed wiring with PVC insulated copper wires and modular switches. Power outlets and light points up to 8 KW for all villas. Backup power up to 8 KW to all villas and common services. TV and telephone points in living, family and all bedrooms. ELCB and individual meters for all villas. Provision for AC in all rooms.',
      },
      {
        label: 'Lifts',
        value:
          'Provision for lift for added convenience. Customer needs to fix the lift as per their requirement / brand priority.',
      },
      { label: 'Back-up', value: '100% DG Back-up.' },
    ],
    proximity: [
      {
        category: 'Connectivity',
        items: [
          { time: '02 min', place: 'NH 16 Chennai–Kolkata Highway' },
          { time: '07 min', place: 'Central Bus Stand' },
          { time: '10 min', place: 'Vijayawada Railway Station' },
          { time: '10 min', place: 'Mangalagiri IT Park' },
          { time: '20 min', place: 'High Court' },
          { time: '20 min', place: 'Amaravathi' },
          { time: '20 min', place: 'Assembly & Secretariat' },
          { time: '25 min', place: 'Airport' },
          { time: '25 min', place: 'HOD & Commissionerate Offices' },
        ],
      },
      {
        category: 'Shopping & Entertainment',
        items: [
          { time: '02 min', place: 'D-Mart' },
          { time: '02 min', place: 'Ratnadeep Super Market' },
          { time: '03 min', place: 'Ushodaya Super Market' },
          { time: '08 min', place: 'Besant Road' },
          { time: '08 min', place: 'PVP Mall & Cinepolis' },
          { time: '10 min', place: 'Trendset Mall & Capital Cinemas' },
          { time: '10 min', place: 'LEPL Inox Cinemas' },
        ],
      },
      {
        category: 'Quality Education',
        items: [
          { time: '02 min', place: 'KL University' },
          { time: '02 min', place: 'Aravinda School' },
          { time: '05 min', place: 'AIMEE International School' },
          { time: '05 min', place: 'Geethanjali School' },
          { time: '10 min', place: 'NRI Medical College' },
          { time: '15 min', place: 'Nagarjuna University' },
          { time: '20 min', place: 'SRM & VIT Universities' },
        ],
      },
      {
        category: 'Multi-Speciality Hospitals',
        items: [
          { time: '02 min', place: 'Manipal Hospital' },
          { time: '06 min', place: 'AIIMS Hospital' },
          { time: '10 min', place: 'NRI Hospital' },
        ],
      },
    ],
    previousProjects: [
      'Sree Fortune Grand',
      'Sree Fortune Homes',
      'Sree Srinivasa Conventions',
      'PR Heights',
      'Sunny Medows',
      'Sree Fortune Heights',
      'Sree Fortune Smart Homes',
    ],
  },
];

export const KEY_ADVANTAGES = [
  { title: 'Prime Locations', icon: 'trophy' as const },
  { title: 'Trusted & Transparent', icon: 'shield' as const },
  { title: 'High Appreciation', icon: 'trending' as const },
  { title: 'Dedicated Support', icon: 'handshake' as const },
];
