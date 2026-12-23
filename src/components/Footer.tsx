import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, type PageRoute } from '../data/siteData';
import type { FilterCategory } from '../pages/PropertiesPage';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectEnquiry: (interest?: string, location?: string) => void;
  onSelectPropertyFilter: (filter: FilterCategory) => void;
}

export function Footer({ onNavigate, onSelectPropertyFilter }: FooterProps) {
  return (
    <footer className="bg-[#00234B] text-ivory border-t-2 border-solid border-[#C5984E]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 lg:pr-8">
            <Logo className="h-20" variant="white" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/75">
              {BRAND.tagline} Trusted residential, commercial, and open plot advisory across Andhra
              Pradesh &amp; Telangana.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  name: 'Facebook',
                  href: 'https://www.facebook.com/people/Royal-Properties-Rajesh/61596865166584/',
                  svg: (
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  ),
                },
                {
                  name: 'LinkedIn',
                  href: 'https://linkedin.com',
                  svg: (
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  ),
                },
                {
                  name: 'YouTube',
                  href: 'https://www.youtube.com/@Royalpropertiesrajesh/shorts',
                  svg: (
                    <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41a2.51 2.51 0 0 0-1.77 1.78A26.18 26.18 0 0 0 2 12a26.18 26.18 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.18 26.18 0 0 0 22 12a26.18 26.18 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z" />
                  ),
                },
                {
                  name: 'Instagram',
                  href: 'https://www.instagram.com/royal_properties_rajesh/',
                  svg: (
                    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-.326-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm7.85-10.41a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z" />
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy transition-all duration-200 hover:bg-gold-soft hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    {social.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold tracking-wider text-gold-soft uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'hero')}
                  className="hover:text-gold-soft transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-gold-soft transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPropertyFilter('All')}
                  className="hover:text-gold-soft transition-colors"
                >
                  Our Properties
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'markets')}
                  className="hover:text-gold-soft transition-colors"
                >
                  Our Markets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'testimonials')}
                  className="hover:text-gold-soft transition-colors"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-gold-soft transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Our Properties */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-sm font-semibold tracking-wider text-gold-soft uppercase">
              Our Properties
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {(['Residential', 'Commercial', 'Open Plots'] as const).map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onSelectPropertyFilter(item)}
                    className="hover:text-gold-soft transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold tracking-wider text-gold-soft uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="hover:text-gold-soft">
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-gold-soft break-all">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                <span>
                  {BRAND.addressLine1}
                  <br />
                  {BRAND.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-gold/25 bg-[#00234B]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-ivory/65 md:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.</p>
          <p className="text-center">
            Designed and Developed by{' '}
            <a
              href="http://ayrondigitalsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-soft transition-colors hover:underline"
            >
              Ayrondigitalsolutions
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="hover:text-gold-soft transition-colors"
            >
              Privacy Policy
            </a>
            <span className="h-3 w-px bg-gold/40" aria-hidden="true" />
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="hover:text-gold-soft transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
