import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { LuxuryWebGLCanvas } from './LuxuryWebGLCanvas';

interface CtaBannerProps {
  eyebrow?: string;
  headline: string;
  description: string;
  buttonLabel: string;
  onAction: () => void;
  image?: string;
  imageClassName?: string;
}

export function CtaBanner({
  eyebrow,
  headline,
  description,
  buttonLabel,
  onAction,
  image = './images/cta-banner.webp',
  imageClassName = 'h-full w-full object-cover object-center',
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy">
      {/* Background image (no overlay) */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt="Luxury city skyline illuminated at twilight"
          loading="lazy"
          decoding="async"
          className={imageClassName}
        />
      </div>

      {/* Subtle Three.js / WebGL architectural ambient layer */}
      <LuxuryWebGLCanvas density="banner" className="z-[1]" />

      {/* Decorative bottom-left gold corner line */}
      <div
        className="pointer-events-none absolute bottom-8 left-8 hidden h-20 w-20 border-b border-l border-gold/30 lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal variant="left" className="max-w-2xl">
          {eyebrow && (
            <div className="mb-4 flex items-center gap-3">
              <span className="gold-eyebrow-rule" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase">
                {eyebrow}
              </span>
            </div>
          )}
          <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
            {headline}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80">
            {description}
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onAction}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
