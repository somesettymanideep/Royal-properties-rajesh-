import { useState } from 'react';
import {
  Armchair,
  ArrowLeft,
  ArrowRight,
  Baby,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  CircleDot,
  Compass,
  DoorOpen,
  Dumbbell,
  Flower2,
  Footprints,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  Home,
  Hospital,
  Landmark,
  Laptop,
  LayoutGrid,
  MapPin,
  Maximize2,
  Scissors,
  ShoppingBag,
  ShoppingCart,
  Smile,
  Sofa,
  Sparkles,
  Sprout,
  Theater,
  TrainFront,
  Trees,
  Trophy,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import type { PropertyConfiguration, PropertyListing } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

interface PropertyDetailPageProps {
  property: PropertyListing;
  onBack: () => void;
  onSelectEnquiry: (interest?: string, location?: string) => void;
}

type ConfigFilter = 'All' | '240' | '204' | '164-171' | 'Villaments';

function getConfigGroup(config: PropertyConfiguration): Exclude<ConfigFilter, 'All'> {
  if (config.plotSize.includes('240')) return '240';
  if (config.plotSize.includes('204')) return '204';
  if (config.plotSize.includes('164') || config.plotSize.includes('171')) return '164-171';
  return 'Villaments';
}

export function PropertyDetailPage({
  property,
  onBack,
  onSelectEnquiry,
}: PropertyDetailPageProps) {
  const gallery =
    property.gallery && property.gallery.length > 0
      ? property.gallery
      : [{ src: property.image, caption: property.title }];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [configFilter, setConfigFilter] = useState<ConfigFilter>('All');

  const activeImage = gallery[activeImageIdx] ?? gallery[0];

  const filteredConfigs =
    property.configurations?.filter(
      (cfg) => configFilter === 'All' || getConfigGroup(cfg) === configFilter
    ) ?? [];

  const renderCategoryIcon = () => {
    switch (property.category) {
      case 'Residential':
        return <Home className="h-3.5 w-3.5" />;
      case 'Commercial':
        return <Building2 className="h-3.5 w-3.5" />;
      case 'Open Plots':
        return <MapPin className="h-3.5 w-3.5" />;
    }
  };

  const renderProximityIcon = (category: string) => {
    const key = category.toLowerCase();
    if (key.includes('shopping')) return <ShoppingBag className="h-5 w-5 text-gold" />;
    if (key.includes('education')) return <GraduationCap className="h-5 w-5 text-gold" />;
    if (key.includes('hospital')) return <Hospital className="h-5 w-5 text-gold" />;
    return <TrainFront className="h-5 w-5 text-gold" />;
  };

  const renderMasterPlanIcon = (item: string) => {
    const key = item.toLowerCase();
    if (key.includes('entrance')) return <DoorOpen className="h-4 w-4 text-ivory" />;
    if (key.includes('avenue') || key.includes('plantation')) return <Trees className="h-4 w-4 text-ivory" />;
    if (key.includes('multiple sitting')) return <Armchair className="h-4 w-4 text-ivory" />;
    if (key.includes('gym')) return <Dumbbell className="h-4 w-4 text-ivory" />;
    if (key.includes('lawn')) return <Sprout className="h-4 w-4 text-ivory" />;
    if (key.includes('pool') || key.includes('swimming')) return <Waves className="h-4 w-4 text-ivory" />;
    if (key.includes('club')) return <Building2 className="h-4 w-4 text-ivory" />;
    if (key.includes('amphitheater')) return <Theater className="h-4 w-4 text-ivory" />;
    if (key.includes('cricket')) return <Trophy className="h-4 w-4 text-ivory" />;
    if (key.includes('villament')) return <Home className="h-4 w-4 text-ivory" />;
    if (key.includes('children') || key.includes('play')) return <Baby className="h-4 w-4 text-ivory" />;
    if (key.includes('walking')) return <Footprints className="h-4 w-4 text-ivory" />;
    if (key.includes('basket')) return <CircleDot className="h-4 w-4 text-ivory" />;
    return <CheckCircle2 className="h-4 w-4 text-ivory" />;
  };

  const renderAmenityIcon = (item: string) => {
    const key = item.toLowerCase();
    if (key.includes('multi purpose hall')) return <Landmark className="h-4 w-4 text-gold" />;
    if (key.includes('reception') || key.includes('guest lounge')) return <Sofa className="h-4 w-4 text-gold" />;
    if (key.includes('maintenance') || key.includes('office')) return <Briefcase className="h-4 w-4 text-gold" />;
    if (key.includes('gym')) return <Dumbbell className="h-4 w-4 text-gold" />;
    if (key.includes('yoga') || key.includes('aerobics')) return <HeartPulse className="h-4 w-4 text-gold" />;
    if (key.includes('supermarket')) return <ShoppingCart className="h-4 w-4 text-gold" />;
    if (key.includes('saloon') || key.includes('salon')) return <Scissors className="h-4 w-4 text-gold" />;
    if (key.includes('spa') || key.includes('wellness')) return <Sparkles className="h-4 w-4 text-gold" />;
    if (key.includes('basket')) return <CircleDot className="h-4 w-4 text-gold" />;
    if (key.includes('multi purpose room')) return <LayoutGrid className="h-4 w-4 text-gold" />;
    if (key.includes('business lounge')) return <Laptop className="h-4 w-4 text-gold" />;
    if (key.includes('amphitheater')) return <Theater className="h-4 w-4 text-gold" />;
    if (key.includes('pool') || key.includes('swimming')) return <Waves className="h-4 w-4 text-gold" />;
    if (key.includes('indoor games')) return <Gamepad2 className="h-4 w-4 text-gold" />;
    if (key.includes('library')) return <BookOpen className="h-4 w-4 text-gold" />;
    if (key.includes('kids') || key.includes('toddler')) return <Baby className="h-4 w-4 text-gold" />;
    if (key.includes('dg') || key.includes('back-up')) return <Zap className="h-4 w-4 text-gold" />;
    if (key.includes('cricket')) return <Trophy className="h-4 w-4 text-gold" />;
    if (key.includes('swing')) return <Smile className="h-4 w-4 text-gold" />;
    if (key.includes('landscape') || key.includes('avenue') || key.includes('plantation')) return <Trees className="h-4 w-4 text-gold" />;
    if (key.includes('meditation') || key.includes('healing')) return <Flower2 className="h-4 w-4 text-gold" />;
    if (key.includes('jogging') || key.includes('walking')) return <Footprints className="h-4 w-4 text-gold" />;
    return <CheckCircle2 className="h-4 w-4 text-gold" />;
  };

  return (
    <div className="bg-ivory">
      {/* HERO BANNER */}
      <section className="relative flex min-h-[460px] items-end overflow-hidden bg-navy pt-28 pb-14 sm:min-h-[540px] sm:pb-16">
        <div className="absolute inset-0">
          <img
            src={activeImage.src}
            alt={property.imageAlt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/45 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-soft/50 bg-navy/60 px-4 py-2 text-xs font-semibold tracking-wide text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold-soft"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Properties</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-navy">
              {renderCategoryIcon()}
              <span>{property.categoryLabel}</span>
            </span>
            {property.developer && (
              <span className="rounded-full border border-gold/45 bg-navy/65 px-3.5 py-1 text-xs font-medium text-gold-soft backdrop-blur-sm">
                By {property.developer}
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-[3.75rem]">
            {property.title}
          </h1>

          {property.tagline && (
            <p className="mt-2 font-serif text-xl italic text-gold-soft sm:text-2xl">
              {property.tagline}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-ivory/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-soft" />
              <span>{property.fullAddress ?? property.location}</span>
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectEnquiry(property.category, property.location)}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5"
            >
              <span>Schedule a Site Visit</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* QUICK PROJECT STATS */}
      {property.projectStats && property.projectStats.length > 0 && (
        <section className="relative z-20 mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/30 bg-ivory-card shadow-card sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {property.projectStats.map((stat) => (
              <div key={stat.label} className="px-6 py-6 text-center">
                <div className="font-serif text-2xl font-bold text-navy sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium tracking-wider text-navy/70 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GALLERY + OVERVIEW */}
      <section className="ivory-editorial-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Gallery Column */}
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-gold/30 bg-navy shadow-luxury">
                <div className="group relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeImage.src}
                    alt={activeImage.caption}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen image"
                    className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy/75 text-ivory backdrop-blur-sm transition-colors hover:bg-gold hover:text-navy"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent px-5 pb-4 pt-10">
                    <p className="text-sm font-medium text-ivory">{activeImage.caption}</p>
                  </div>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {gallery.map((item, idx) => {
                    const isSelected = idx === activeImageIdx;
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`group overflow-hidden rounded-xl border-2 transition-all ${
                          isSelected
                            ? 'border-gold shadow-gold'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </Reveal>

            {/* Overview Column */}
            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="gold-eyebrow-rule" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                  Project Overview
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
                Designed Around Nature &amp; Modern Luxury
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-navy/80 sm:text-base">
                {property.overview}
              </p>

              {/* Highlights */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {property.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-center gap-2.5 rounded-xl border border-gold/25 bg-ivory-card px-3.5 py-2.5 text-sm font-medium text-navy"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              {/* Site & Corporate Contact Card */}
              {(property.fullAddress || property.corporateOffice || property.consultant) && (
                <div className="mt-7 rounded-2xl border border-gold/30 bg-ivory-card p-5 shadow-card">
                  {property.fullAddress && (
                    <div className="pb-3.5 border-b border-gold/20">
                      <div className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                        Site Address
                      </div>
                      <p className="mt-1 text-sm text-navy">{property.fullAddress}</p>
                    </div>
                  )}
                  {property.corporateOffice && (
                    <div className={`py-3.5 ${property.consultant ? 'border-b border-gold/20' : ''}`}>
                      <div className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                        Corporate Office
                      </div>
                      <p className="mt-1 text-sm text-navy">{property.corporateOffice}</p>
                    </div>
                  )}
                  {property.consultant && (
                    <div className="pt-3.5">
                      <div className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                        Architectural &amp; Structural Consultant
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-navy/80">
                        {property.consultant}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONFIGURATIONS / FLOOR PLAN BREAKDOWNS */}
      {property.configurations && property.configurations.length > 0 && (
        <section className="bg-navy py-16 text-ivory sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="text-center">
              <div className="mb-3 flex items-center justify-center gap-3">
                <span className="gold-eyebrow-rule-left" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase">
                  Floor Plans &amp; Areas
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Villa &amp; Villament Configurations
              </h2>
            </Reveal>

            {/* Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {(
                [
                  { label: 'All Units', value: 'All' },
                  { label: '240 Sq. yds.', value: '240' },
                  { label: '204 Sq. yds.', value: '204' },
                  { label: '164 & 171 Sq. yds.', value: '164-171' },
                  { label: '3 BHK Villaments', value: 'Villaments' },
                ] as { label: string; value: ConfigFilter }[]
              ).map((tab) => {
                const active = configFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setConfigFilter(tab.value)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                      active
                        ? 'bg-gold text-navy shadow-gold'
                        : 'border border-gold/40 bg-transparent text-ivory/85 hover:border-gold hover:text-gold-soft'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredConfigs.map((cfg) => (
                <div
                  key={`${cfg.name}-${cfg.plotSize}`}
                  className="flex flex-col rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-gold/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-soft">
                        <Compass className="h-3.5 w-3.5" />
                        <span>{cfg.facing} Facing</span>
                      </span>
                      <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">
                        {cfg.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-ivory/65 uppercase">
                        {cfg.plotSize}
                      </div>
                      <div className="font-serif text-2xl font-bold text-gold-soft">
                        {cfg.builtUpArea}
                      </div>
                    </div>
                  </div>

                  {cfg.breakdown && cfg.breakdown.length > 0 && (
                    <div className="mt-5 overflow-hidden rounded-xl border border-gold/20">
                      {cfg.breakdown.map((row, idx) => (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                            idx === cfg.breakdown!.length - 1
                              ? 'bg-gold/15 font-semibold text-gold-soft'
                              : idx % 2 === 0
                              ? 'bg-white/[0.03] text-ivory/85'
                              : 'bg-transparent text-ivory/85'
                          }`}
                        >
                          <span>{row.label}</span>
                          <span className="tabular-nums">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {cfg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ivory/80 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MASTER PLAN LEGEND + AMENITIES */}
      {((property.masterPlanLegend && property.masterPlanLegend.length > 0) ||
        (property.amenities && property.amenities.length > 0)) && (
        <section className="border-t border-gold/15 bg-[#00234B] py-16 text-ivory sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            {property.masterPlanLegend && property.masterPlanLegend.length > 0 && (
              <Reveal>
                <div className="rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="gold-eyebrow-rule" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase">
                      Master Plan Highlights
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-ivory">
                    13-Point Community Layout
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {property.masterPlanLegend.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-gold/20 bg-white/[0.03] px-4 py-3 transition-colors hover:border-gold/50"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold">
                          {renderMasterPlanIcon(item)}
                        </span>
                        <span className="text-sm font-medium text-ivory/90">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {property.amenities && property.amenities.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
                {property.amenities.map((group, idx) => (
                  <Reveal
                    key={group.title}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delayMs={idx * 100}
                  >
                    <div className="h-full rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
                      <h3 className="font-serif text-2xl font-semibold text-ivory sm:text-3xl">
                        {group.title}
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {group.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 rounded-xl border border-gold/20 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-ivory/90 transition-colors hover:border-gold/50"
                          >
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/20">
                              {renderAmenityIcon(item)}
                            </span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TECHNICAL SPECIFICATIONS */}
      {property.specifications && property.specifications.length > 0 && (
        <section className="border-t border-gold/15 bg-[#00234B] py-16 text-ivory sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="text-center">
              <div className="mb-3 flex items-center justify-center gap-3">
                <span className="gold-eyebrow-rule-left" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase">
                  Build Quality
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Technical Specifications
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {property.specifications.map((spec, idx) => (
                <Reveal
                  key={spec.label}
                  variant={idx % 2 === 0 ? 'left' : 'right'}
                  delayMs={(idx % 2) * 100}
                >
                  <div className="h-full rounded-2xl border border-gold/30 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-gold/60">
                    <h3 className="text-xs font-bold tracking-[0.18em] text-gold-soft uppercase">
                      {spec.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/85">{spec.value}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROXIMITY & CONNECTIVITY */}
      {property.proximity && property.proximity.length > 0 && (
        <section className="border-t border-gold/15 bg-[#00234B] py-16 text-ivory sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="text-center">
              <div className="mb-3 flex items-center justify-center gap-3">
                <span className="gold-eyebrow-rule-left" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase">
                  Location Advantage
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Proximity &amp; Connectivity
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {property.proximity.map((group, idx) => (
                <Reveal
                  key={group.category}
                  variant={idx % 2 === 0 ? 'left' : 'right'}
                  delayMs={(idx % 2) * 110}
                >
                  <div className="h-full rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-gold/60">
                    <div className="flex items-center gap-3 border-b border-gold/20 pb-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20">
                        {renderProximityIcon(group.category)}
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-ivory">
                        {group.category}
                      </h3>
                    </div>
                    <ul className="mt-4 divide-y divide-gold/15">
                      {group.items.map((item) => (
                        <li
                          key={`${group.category}-${item.place}`}
                          className="flex items-center justify-between gap-4 py-2.5 text-sm"
                        >
                          <span className="text-ivory/85">{item.place}</span>
                          <span className="shrink-0 rounded-full bg-gold/20 px-3 py-0.5 text-xs font-semibold text-gold-soft tabular-nums">
                            {item.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      <CtaBanner
        eyebrow="BOOK A PRIVATE TOUR"
        headline={`Interested in ${property.title}?`}
        description="Connect with our team for availability, floor plans, pricing, and a guided site visit."
        buttonLabel="Enquire Now"
        onAction={() => onSelectEnquiry(property.category, property.location)}
      />

      {/* LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen image"
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy transition-colors hover:bg-gold-light"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeImage.src}
              alt={activeImage.caption}
              className="max-h-[82vh] w-auto rounded-2xl border border-gold/40 object-contain shadow-luxury"
            />
            <p className="mt-3 text-center text-sm text-ivory/85">{activeImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
