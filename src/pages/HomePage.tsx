import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Crown,
  Gem,
  Handshake,
  Home,
  MapPin,
  Quote,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  HERO_SLIDES,
  MARKETS,
  PROPERTY_CATEGORIES,
  STATS,
  STRENGTHS,
  TESTIMONIALS,
  type PageRoute,
} from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectEnquiry: (interest?: string, location?: string) => void;
}

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function HomePage({ onNavigate, onSelectEnquiry }: HomePageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Auto-advance hero slider
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];

  const handleNextSlide = () => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const handlePrevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Show 3 testimonials at a time, rotating cleanly through available reviews
  const visibleTestimonials = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(testimonialIndex + offset) % TESTIMONIALS.length]
  );

  const renderStatIcon = (icon: (typeof STATS)[number]['icon']) => {
    switch (icon) {
      case 'customers':
        return <Home className="h-7 w-7 text-gold" strokeWidth={1.65} />;
      case 'properties':
        return <Building2 className="h-7 w-7 text-gold" strokeWidth={1.65} />;
      case 'years':
        return <Handshake className="h-7 w-7 text-gold" strokeWidth={1.65} />;
      case 'markets':
        return <MapPin className="h-7 w-7 text-gold" strokeWidth={1.65} />;
    }
  };

  const renderStrengthIcon = (icon: (typeof STRENGTHS)[number]['icon']) => {
    switch (icon) {
      case 'quality':
        return <Crown className="h-5 w-5 text-gold" strokeWidth={1.7} />;
      case 'transparency':
        return <ShieldCheck className="h-5 w-5 text-gold" strokeWidth={1.7} />;
      case 'customer':
        return <Users className="h-5 w-5 text-gold" strokeWidth={1.7} />;
      case 'value':
        return <Gem className="h-5 w-5 text-gold" strokeWidth={1.7} />;
    }
  };

  return (
    <div className="bg-ivory">
      {/* SECTION 2: HERO BANNER */}
      <section
        id="hero"
        className="relative flex min-h-[90vh] w-full items-center overflow-hidden bg-navy pt-24 pb-20 sm:min-h-[92vh]"
      >
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className={`h-full w-full object-cover object-center ${
                  isActive ? 'animate-hero-zoom' : ''
                }`}
              />
              {/* Dark Navy Editorial Overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/82 to-navy/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/45" />
            </div>
          );
        })}

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="gold-eyebrow-rule" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase">
                {currentSlide.eyebrow}
              </span>
            </div>

            <h1
              key={currentSlide.id}
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-[4.25rem]"
            >
              {currentSlide.headlineStart}{' '}
              <span className="text-gold-soft italic font-medium">
                {currentSlide.headlineAccent}
              </span>{' '}
              {currentSlide.headlineEnd}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/82 sm:text-lg">
              {currentSlide.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('properties')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ivory shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                <span>{currentSlide.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form')}
                className="inline-flex items-center gap-2.5 rounded-full border border-gold-soft/70 bg-navy/40 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-all duration-300 hover:border-ivory hover:bg-ivory/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-soft"
              >
                <span>{currentSlide.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? 'w-9 bg-gold-soft'
                  : 'w-2.5 bg-ivory/40 hover:bg-ivory/75'
              }`}
            />
          ))}
        </div>

        {/* Side Prev/Next Arrows (Desktop) */}
        <div className="absolute bottom-7 right-8 z-10 hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous hero slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/50 bg-navy/55 text-ivory backdrop-blur-sm transition-all hover:border-gold hover:bg-gold"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next hero slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/50 bg-navy/55 text-ivory backdrop-blur-sm transition-all hover:border-gold hover:bg-gold"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SECTION 3: STATISTICS */}
      <section aria-label="Company Statistics" className="relative z-20 -mt-8 mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-2 divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/25 bg-ivory-card shadow-card sm:divide-y-0 lg:grid-cols-4">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center gap-3 px-5 py-7 text-center sm:flex-row sm:text-left sm:py-8 ${
                  idx > 0 ? 'lg:border-l lg:border-gold/30' : ''
                } ${idx === 1 ? 'sm:border-l sm:border-gold/30 lg:border-l' : ''} ${
                  idx === 3 ? 'sm:border-l sm:border-gold/30' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-gold/25 lg:border-t-0' : ''}`}
              >
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-ivory-deep/80 p-3">
                  {renderStatIcon(stat.icon)}
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold leading-none text-navy sm:text-[2.1rem]">
                    <CountUpNumber target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1.5 text-xs font-medium tracking-wide text-navy/75 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SECTION 4: ABOUT US */}
      <section id="about" className="ivory-editorial-bg py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Image with Gold Frame & Floating Experience Badge */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative Gold Offset Frame */}
                <div
                  className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-gold/55"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-tl-2xl border-l-2 border-t-2 border-gold"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-2xl shadow-luxury">
                  <img
                    src="/images/about-architecture.jpg"
                    alt="Modern glass skyscrapers reflecting warm golden dusk light"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105 lg:aspect-[5/4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-6 left-5 rounded-xl border border-gold/50 bg-navy px-5 py-3.5 text-ivory shadow-luxury sm:left-7">
                  <div className="flex items-center gap-3">
                    <Award className="h-6 w-6 text-gold-soft" strokeWidth={1.65} />
                    <div>
                      <div className="font-serif text-2xl font-semibold leading-none text-gold-soft">
                        15+ Years
                      </div>
                      <div className="mt-1 text-[11px] font-medium tracking-wider text-ivory/80 uppercase">
                        Of Excellence
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Editorial Story */}
            <Reveal delayMs={120} className="lg:col-span-7 pt-4 lg:pt-0 lg:pl-4">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.26em] text-gold uppercase">
                  ABOUT US
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>

              <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.9rem]">
                Your Trusted Partner in Real Estate
              </h2>

              <p className="mt-5 text-base leading-relaxed text-navy/80">
                Founded with a vision to elevate property advisory, Royal Properties connects
                families, entrepreneurs, and investors with thoughtfully selected residential,
                commercial, and land opportunities.
              </p>

              <p className="mt-4 text-base leading-relaxed text-navy/75">
                Every engagement is grounded in uncompromising quality, transparent documentation,
                and unwavering commitment to customer satisfaction—ensuring you invest with clarity
                and lasting confidence.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ivory shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Four Company Strengths */}
          <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 80}>
                <div className="group h-full rounded-2xl border border-gold/25 bg-ivory-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ivory transition-colors duration-300 group-hover:bg-navy">
                    <span className="transition-colors duration-300 group-hover:[&_svg]:text-gold-soft">
                      {renderStrengthIcon(item.icon)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR PROPERTIES */}
      <section id="properties" className="py-20 sm:py-24 bg-ivory-deep/45 border-t border-gold/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="gold-eyebrow-rule-left" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.26em] text-gold uppercase">
                OUR PROPERTIES
              </span>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem]">
              Explore Properties That Match Your Vision
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy/75 sm:text-base">
              Curated categories tailored for refined family living, growing enterprises, and
              high-potential land investments.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {PROPERTY_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} delayMs={idx * 90}>
                <button
                  type="button"
                  onClick={() => onSelectEnquiry(category.id)}
                  className="group relative flex h-[390px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-gold/25 bg-navy text-left shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-luxury focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10 transition-opacity duration-500 group-hover:from-navy group-hover:via-navy/65" />

                  <div className="relative z-10 p-6 sm:p-7">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {category.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-gold-soft/45 bg-navy/65 px-2.5 py-0.5 text-[11px] font-medium text-ivory/90 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-ivory sm:text-[1.7rem]">
                          {category.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ivory/80">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gold/35 pt-4">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold-soft">
                        <MapPin className="h-4 w-4 text-gold-soft" />
                        <span>{category.ctaLabel}</span>
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-navy transition-all duration-300 group-hover:bg-gold group-hover:text-ivory">
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR MARKETS */}
      <section id="markets" className="relative overflow-hidden bg-navy py-20 sm:py-24 text-ivory">
        {/* Subtle Gold Radial Depth */}
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="gold-eyebrow-rule-left" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase">
                OUR MARKETS
              </span>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl lg:text-[2.75rem]">
              Present Across Promising Real Estate Markets
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Two Market Cards */}
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:col-span-9">
              {MARKETS.map((market, idx) => (
                <Reveal key={market.id} delayMs={idx * 100} className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-navy-soft/60 transition-all duration-300 hover:border-gold">
                    <div className="relative h-60 overflow-hidden">
                      <img
                        src={market.image}
                        alt={market.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                      <div className="absolute left-5 top-4 rounded-full border border-gold-soft/50 bg-navy/75 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-gold-soft backdrop-blur-sm">
                        {market.code}
                      </div>
                      <div className="absolute bottom-4 left-5 flex items-center gap-2 text-ivory">
                        <MapPin className="h-5 w-5 text-gold-soft" />
                        <h3 className="font-serif text-2xl font-semibold">{market.name}</h3>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-sm leading-relaxed text-ivory/80">
                          {market.description}
                        </p>
                        <ul className="mt-4 space-y-1.5">
                          {market.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-center gap-2 text-xs font-medium text-gold-soft"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-gold-soft" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => onSelectEnquiry(undefined, market.locationValue)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-gold-soft hover:text-ivory transition-colors"
                        >
                          <span>Explore Market</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Side Editorial Summary Panel */}
            <Reveal
              delayMs={200}
              className="flex flex-col justify-center rounded-2xl border border-gold/25 bg-navy-deep/70 p-7 lg:col-span-3 lg:border-l-2 lg:border-l-gold"
            >
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-soft uppercase">
                Regional Footprint
              </p>
              <p className="mt-4 font-serif text-2xl leading-snug text-ivory">
                Connecting buyers to high-growth urban corridors.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                Expanding our footprint to bring the finest residential, commercial, and land
                opportunities across Andhra Pradesh and Telangana.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'contact-form')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ivory shadow-gold transition-all hover:bg-gold-light"
                >
                  <span>Explore Markets</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS */}
      <section id="testimonials" className="ivory-editorial-bg py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
            <div className="text-center md:text-left">
              <div className="mb-3 flex items-center justify-center gap-3 md:justify-start">
                <span className="text-xs font-semibold tracking-[0.26em] text-gold uppercase">
                  TESTIMONIALS
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem]">
                What Our Clients Say
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIndex(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonials"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ivory-card text-navy transition-all hover:bg-gold hover:text-ivory"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonials"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ivory-card text-navy transition-all hover:bg-gold hover:text-ivory"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleTestimonials.map((item, idx) => (
              <Reveal key={`${item.id}-${testimonialIndex}`} delayMs={idx * 80} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-gold/25 bg-ivory-card p-7 shadow-card transition-all duration-300 hover:border-gold/60">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-8 w-8 text-gold/75" strokeWidth={1.5} />
                      <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-navy/80 sm:text-[0.95rem]">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-3.5 border-t border-gold/20 pt-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-full border-2 border-gold/45 object-cover"
                    />
                    <div>
                      <div className="font-serif text-lg font-semibold leading-tight text-navy">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-gold">
                        {item.role} · {item.market}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CALL TO ACTION */}
      <CtaBanner
        eyebrow="LET'S GROW TOGETHER"
        headline="Find Your Perfect Property Today"
        description="Your next property investment starts with the right decision. Connect with our team and discover opportunities that match your vision."
        buttonLabel="Contact Our Team"
        onAction={() => onNavigate('contact', 'contact-form')}
      />
    </div>
  );
}
