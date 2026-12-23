import {
  Award,
  CheckCircle2,
  Eye,
  Gem,
  Handshake,
  Target,
  Trophy,
} from 'lucide-react';
import { AWARDS, FOUNDER_ACHIEVEMENTS, type PageRoute } from '../data/siteData';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const FOUNDER_SHORTS = [
  { id: 'xAc2T4v4SiU', title: 'Royal Properties Reel 1' },
  { id: 'D0Y2ImoYQTU', title: 'Royal Properties Reel 2' },
  { id: 'iQVlV1AUEv0', title: 'Royal Properties Reel 3' },
];

function LaurelIcon({ icon }: { icon: (typeof AWARDS)[number]['icon'] }) {
  const CenterIcon = () => {
    switch (icon) {
      case 'trophy':
        return <Trophy className="h-8 w-8 text-gold" strokeWidth={1.65} />;
      case 'gem':
        return <Gem className="h-8 w-8 text-gold" strokeWidth={1.65} />;
      case 'handshake':
        return <Handshake className="h-8 w-8 text-gold" strokeWidth={1.65} />;
      case 'award':
        return <Award className="h-8 w-8 text-gold" strokeWidth={1.65} />;
    }
  };

  return (
    <div className="relative mx-auto flex h-24 w-28 items-center justify-center">
      {/* Subtle decorative gold laurel wreath SVG */}
      <svg
        viewBox="0 0 120 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full text-gold/80"
        aria-hidden="true"
      >
        {/* Left branch */}
        <path
          d="M44 76C26 68 18 50 22 30C24 20 29 14 35 10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {[
          'M23 58C15 55 13 48 16 44C21 47 24 52 23 58Z',
          'M21 44C13 39 13 31 17 28C22 33 23 39 21 44Z',
          'M24 30C18 24 20 17 25 15C28 21 28 26 24 30Z',
          'M30 68C25 72 19 71 17 66C23 64 28 64 30 68Z',
          'M29 53C28 46 31 41 35 41C35 47 33 52 29 53Z',
          'M29 38C30 31 33 27 37 28C36 33 33 37 29 38Z',
        ].map((d, i) => (
          <path key={`l-${i}`} d={d} fill="currentColor" opacity="0.82" />
        ))}
        {/* Right branch */}
        <path
          d="M76 76C94 68 102 50 98 30C96 20 91 14 85 10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {[
          'M97 58C105 55 107 48 104 44C99 47 96 52 97 58Z',
          'M99 44C107 39 107 31 103 28C98 33 97 39 99 44Z',
          'M96 30C102 24 100 17 95 15C92 21 92 26 96 30Z',
          'M90 68C95 72 101 71 103 66C97 64 92 64 90 68Z',
          'M91 53C92 46 89 41 85 41C85 47 87 52 91 53Z',
          'M91 38C90 31 87 27 83 28C84 33 87 37 91 38Z',
        ].map((d, i) => (
          <path key={`r-${i}`} d={d} fill="currentColor" opacity="0.82" />
        ))}
      </svg>
      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
        <CenterIcon />
      </div>
    </div>
  );
}

export function AboutPage({ onNavigate }: AboutPageProps) {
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
                ABOUT US
              </span>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[4rem]">
              Building Dreams
              <br />
              with <span className="italic font-medium text-gold-soft">Trust &amp; Excellence</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg">
              We are committed to delivering premium real estate solutions with integrity,
              transparency and a customer-first approach.
            </p>
          </div>
        </div>
      </section>

      {/* FOUNDER & ACHIEVEMENTS */}
      <section className="ivory-editorial-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left: Founder Portrait with Gold Offset Frame */}
            <Reveal variant="left" className="flex items-center justify-center lg:col-span-4">
              <div className="relative w-full max-w-sm">
                <div
                  className="pointer-events-none absolute -inset-2 rounded-2xl border border-gold/55 -rotate-1"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-2xl border-b-2 border-l-2 border-gold"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-2xl bg-navy shadow-luxury">
                  <img
                    src="./images/profile-image.webp"
                    alt="Rajesh Kumar — Founder & Visionary of Royal Properties"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </div>
            </Reveal>

            {/* Middle: Founder Bio */}
            <Reveal variant="up" delayMs={100} className="flex flex-col justify-center lg:col-span-4 lg:px-2">
              <div className="mb-2 flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                  Founder &amp; Visionary
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>

              <h2 className="font-serif text-4xl font-semibold text-navy sm:text-[2.6rem]">
                Rajesh Kumar
              </h2>
              <p className="mt-1 text-base font-medium text-navy/85">
                A Passionate Real Estate Professional
              </p>

              <p className="mt-5 text-sm leading-relaxed text-navy/75 sm:text-[0.95rem]">
                With over 22 years of experience in real estate, Rajesh Kumar has been a driving
                force in creating value through property investments. His deep market knowledge,
                commitment to quality, and customer-centric approach have earned the trust of
                thousands of clients across the region.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-navy/75 sm:text-[0.95rem]">
                Under his leadership, our company continues to grow, innovate, and set new
                benchmarks in the real estate industry.
              </p>

              <div className="mt-6">
                <span className="font-signature text-4xl text-gold select-none">Rajesh Kumar</span>
                <div className="mt-1 h-px w-44 bg-gradient-to-r from-gold/70 to-transparent" />
              </div>
            </Reveal>

            {/* Right: Achievements Card */}
            <Reveal variant="right" delayMs={180} className="lg:col-span-4">
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-ivory-deep/65 p-7 shadow-card sm:p-8">
                <div className="flex items-center gap-3 border-b border-gold/30 pb-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <Trophy className="h-6 w-6" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-navy">Achievements</h3>
                </div>

                <ul className="relative z-10 mt-6 space-y-4">
                  {FOUNDER_ACHIEVEMENTS.map((item) => (
                    <li key={item.text} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 fill-gold text-ivory" />
                      <span className="text-sm font-medium leading-snug text-navy/85">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Subtle decorative gold skyline silhouette */}
                <svg
                  viewBox="0 0 320 90"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-gold/15"
                  aria-hidden="true"
                >
                  <path
                    d="M0 90V58H24V40H42V62H56V26H78V90H94V44H116V18H136V90H150V36H172V54H188V12H214V90H230V48H256V30H278V60H296V42H320V90H0Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </Reveal>
          </div>

          {/* FEATURED REELS / YOUTUBE SHORTS */}
          <Reveal delayMs={100} className="mt-16">
            <div className="mb-8 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="gold-eyebrow-rule-left" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                  Our Journey
                </span>
                <span className="gold-eyebrow-rule" aria-hidden="true" />
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
                The Story Behind Royal Properties Rajesh
              </h2>
            </div>

            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
              {FOUNDER_SHORTS.map((short, idx) => (
                <Reveal
                  key={short.id}
                  variant={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                  delayMs={idx * 110}
                >
                  <div className="overflow-hidden rounded-2xl border border-gold/35 bg-navy shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-luxury">
                    <div className="aspect-[9/16] w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${short.id}?rel=0&modestbranding=1`}
                        title={short.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* OUR VISION & OUR MISSION */}
          <Reveal delayMs={100} className="mt-14">
            <div className="grid grid-cols-1 divide-y divide-gold/35 overflow-hidden rounded-2xl border border-gold/30 bg-navy text-ivory shadow-luxury md:grid-cols-2 md:divide-x md:divide-y-0">
              {/* Our Vision */}
              <div className="flex items-start gap-5 p-8 sm:p-10">
                <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-soft">
                  <Eye className="h-8 w-8" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-ivory">Our Vision</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/80 sm:text-[0.95rem]">
                    To be a leading real estate partner, known for innovation, trust and creating
                    long-term value for our clients and communities.
                  </p>
                </div>
              </div>

              {/* Our Mission */}
              <div className="flex items-start gap-5 p-8 sm:p-10">
                <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-soft">
                  <Target className="h-8 w-8" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-ivory">Our Mission</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/80 sm:text-[0.95rem]">
                    To deliver premium properties, provide transparent dealings, and ensure
                    customer satisfaction through professional service and ethical practices.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR AWARDS */}
      <section className="border-t border-gold/20 bg-ivory-deep/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="gold-eyebrow-rule-left" aria-hidden="true" />
              <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem]">
                Our Awards
              </h2>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>
            <p className="mt-2 text-sm text-navy/75 sm:text-base">
              A Journey of Trust, Recognized with Prestigious Awards
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((award, idx) => (
              <Reveal key={award.title} delayMs={idx * 80}>
                <div className="group flex h-full flex-col items-center justify-between rounded-2xl border border-gold/25 bg-ivory-card px-6 py-8 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60">
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <LaurelIcon icon={award.icon} />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-sans text-base font-semibold leading-snug text-navy">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-gold">({award.year})</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaBanner
        headline="Let's Build a Better Tomorrow Together"
        description="Partner with us for your next real estate investment."
        buttonLabel="Contact Us"
        onAction={() => onNavigate('contact', 'contact-form')}
      />
    </div>
  );
}
