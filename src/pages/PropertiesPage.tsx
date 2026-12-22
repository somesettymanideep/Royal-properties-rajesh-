import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Handshake,
  Home,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Trophy,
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
  onViewProperty: (propertyId: string) => void;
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
  onViewProperty,
  initialFilter = 'All',
}: PropertiesPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>(initialFilter);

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
            src="./images/contact-banner-image.webp"
            alt="Luxury modern villa glowing in warm gold at twilight"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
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

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg">
              Discover premium residential, commercial and open plot options in the best locations.
            </p>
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
          {filteredProperties.length > 0 ? (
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
                          onClick={() => onViewProperty(property.id)}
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
          ) : (
            <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-gold/25 bg-ivory-card px-8 py-12 text-center shadow-card">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                Coming Soon
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/75">
                New {activeFilter.toLowerCase()} listings are being curated. Contact our team for upcoming opportunities.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form')}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy shadow-gold transition-colors hover:bg-gold-light"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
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
    </div>
  );
}
