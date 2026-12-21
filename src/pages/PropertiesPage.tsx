import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Home,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import {
  KEY_ADVANTAGES,
  PROPERTY_LISTINGS,
  type PageRoute,
  type PropertyListing,
} from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

interface PropertiesPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectEnquiry: (interest?: string, location?: string) => void;
  initialFilter?: FilterCategory;
}

export type FilterCategory = 'All' | 'Residential' | 'Commercial' | 'Open Plots';

const FILTER_TABS: { label: string; value: FilterCategory }[] = [
  { label: 'All Properties', value: 'All' },
  { label: 'Residential', value: 'Residential' },
  { label: 'Commercial', value: 'Commercial' },
  { label: 'Open Plots', value: 'Open Plots' },
];

export function PropertiesPage({
  onNavigate,
  onSelectEnquiry,
  initialFilter = 'All',
}: PropertiesPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>(initialFilter);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);

  const filteredProperties =
    activeFilter === 'All'
      ? PROPERTY_LISTINGS
      : PROPERTY_LISTINGS.filter((item) => item.category === activeFilter);

  const renderBadgeIcon = (category: PropertyListing['category']) => {
    switch (category) {
      case 'Residential':
        return <Home className="h-3.5 w-3.5" />;
      case 'Commercial':
        return <Building2 className="h-3.5 w-3.5" />;
      case 'Open Plots':
        return <MapPin className="h-3.5 w-3.5" />;
    }
  };

  const renderAdvantageIcon = (icon: (typeof KEY_ADVANTAGES)[number]['icon']) => {
    switch (icon) {
      case 'trophy':
        return <Trophy className="h-8 w-8 text-gold-soft" strokeWidth={1.65} />;
      case 'shield':
        return <ShieldCheck className="h-8 w-8 text-gold-soft" strokeWidth={1.65} />;
      case 'trending':
        return <TrendingUp className="h-8 w-8 text-gold-soft" strokeWidth={1.65} />;
      case 'handshake':
        return <Handshake className="h-8 w-8 text-gold-soft" strokeWidth={1.65} />;
    }
  };

  return (
    <div className="bg-ivory">
      {/* HERO BANNER */}
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-navy pt-28 pb-16 sm:min-h-[520px]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-villa-1.jpg"
            alt="Luxury modern villa glowing in warm gold at twilight"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/86 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase">
                OUR PROPERTIES
              </span>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[4rem]">
              Explore Properties
              <br />
              That Match <span className="italic font-medium text-gold-soft">Your Vision</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/82 sm:text-lg">
              Discover premium residential, commercial and open plot options in the best locations.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  document.getElementById('property-catalog')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ivory shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                <span>Browse All Properties</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER TABS & PROPERTY CATALOG */}
      <section id="property-catalog" className="ivory-editorial-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Filter Bar */}
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px flex-1 max-w-[140px] bg-gold/40 sm:block" aria-hidden="true" />
            <div
              role="tablist"
              aria-label="Filter properties by category"
              className="flex flex-wrap items-center justify-center gap-2.5"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.value)}
                    className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-navy text-ivory shadow-card'
                        : 'border border-gold/30 bg-ivory-card text-navy hover:border-gold hover:text-gold'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <span className="hidden h-px flex-1 max-w-[140px] bg-gold/40 sm:block" aria-hidden="true" />
          </div>

          {/* 3-Column Property Grid */}
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property, idx) => (
              <Reveal key={property.id} delayMs={idx * 65}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-ivory-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-luxury">
                  {/* Image with overlapping category pill */}
                  <div className="relative">
                    <div className="h-56 overflow-hidden">
                      <img
                        src={property.image}
                        alt={property.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold-soft px-4 py-1.5 text-xs font-semibold text-navy shadow-sm">
                        {renderBadgeIcon(property.category)}
                        <span>{property.categoryLabel}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-8">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-navy">
                        {property.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-navy/75">
                        {property.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-gold/15 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedProperty(property)}
                        className="group/link inline-flex items-center gap-2 border-b border-gold pb-0.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
                      >
                        <span>Explore Details</span>
                        <ArrowRight className="h-4 w-4 text-gold transition-transform duration-200 group-hover/link:translate-x-1" />
                      </button>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-navy/60">
                        <MapPin className="h-3.5 w-3.5 text-gold" />
                        <span>{property.location}</span>
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR KEY ADVANTAGES (Dark Navy Strip) */}
      <section className="bg-navy py-14 text-ivory sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-16 sm:w-32 bg-gradient-to-l from-gold/80 to-transparent" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-semibold text-ivory sm:text-3xl">
                Our Key Advantages
              </h2>
              <span className="h-px w-16 sm:w-32 bg-gradient-to-r from-gold/80 to-transparent" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 divide-y divide-gold/25 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-gold/40">
            {KEY_ADVANTAGES.map((adv, idx) => (
              <Reveal key={adv.title} delayMs={idx * 70}>
                <div className="flex flex-col items-center justify-center gap-3 px-4 py-6 text-center">
                  {renderAdvantageIcon(adv.icon)}
                  <span className="text-sm font-medium tracking-wide text-ivory/90 sm:text-base">
                    {adv.title}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaBanner
        headline="Ready to Find Your Perfect Property?"
        description="Get in touch with our team for personalized assistance."
        buttonLabel="Contact Us"
        onAction={() => onNavigate('contact', 'contact-form')}
      />

      {/* Property Details Modal */}
      {selectedProperty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
          onClick={() => setSelectedProperty(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold/40 bg-ivory shadow-luxury"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProperty(null)}
              aria-label="Close property details"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/85 text-ivory transition-colors hover:bg-gold"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-56 sm:h-64">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-navy">
                  {renderBadgeIcon(selectedProperty.category)}
                  <span>{selectedProperty.categoryLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-navy/75 px-3 py-1 text-xs font-medium text-ivory">
                  <MapPin className="h-3 w-3 text-gold-soft" />
                  <span>{selectedProperty.location}</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="property-modal-title"
                className="font-serif text-3xl font-semibold text-navy"
              >
                {selectedProperty.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/80 sm:text-base">
                {selectedProperty.overview}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedProperty.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-center gap-2.5 rounded-xl border border-gold/25 bg-ivory-card px-3.5 py-2.5 text-sm font-medium text-navy"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedProperty.category;
                    const loc = selectedProperty.location;
                    setSelectedProperty(null);
                    onSelectEnquiry(cat, loc);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ivory shadow-gold transition-colors hover:bg-gold-light"
                >
                  <span>Enquire About This Property</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProperty(null)}
                  className="rounded-full border border-navy/25 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
