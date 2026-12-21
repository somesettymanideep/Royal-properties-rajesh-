import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/siteData';
import type { FilterCategory } from '../pages/PropertiesPage';
import { Logo } from './Logo';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectEnquiry: (interest?: string, location?: string) => void;
  onSelectPropertyFilter: (filter: FilterCategory) => void;
}

export function Header({
  currentPage,
  onNavigate,
  onSelectEnquiry,
  onSelectPropertyFilter,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const [marketsOpen, setMarketsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    setPropertiesOpen(false);
    setMarketsOpen(false);
    onNavigate(page, sectionId);
  };

  const navIsSolid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        navIsSolid
          ? 'bg-navy/95 shadow-luxury backdrop-blur-md border-b border-gold/25 py-3'
          : 'bg-gradient-to-b from-navy/85 via-navy/45 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'hero')}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
          aria-label="Go to Royal Properties Home"
        >
          <Logo className="h-11 sm:h-12 transition-transform duration-300 group-hover:scale-105" />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'hero')}
            className={`relative text-sm font-medium tracking-wide transition-colors ${
              currentPage === 'home' ? 'text-ivory' : 'text-ivory/80 hover:text-ivory'
            }`}
          >
            Home
            {currentPage === 'home' && (
              <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold-soft" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className={`relative text-sm font-medium tracking-wide transition-colors ${
              currentPage === 'about' ? 'text-gold-soft' : 'text-ivory/80 hover:text-ivory'
            }`}
          >
            About Us
            {currentPage === 'about' && (
              <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold-soft" />
            )}
          </button>

          {/* Our Properties Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setPropertiesOpen(true)}
            onMouseLeave={() => setPropertiesOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setPropertiesOpen(false);
                onSelectPropertyFilter('All');
              }}
              className={`relative inline-flex items-center gap-1 text-sm font-medium tracking-wide transition-colors py-1 ${
                currentPage === 'properties' ? 'text-gold-soft' : 'text-ivory/80 hover:text-ivory'
              }`}
            >
              Our Properties
              <ChevronDown
                className={`h-3.5 w-3.5 text-gold-soft transition-transform duration-200 ${
                  propertiesOpen ? 'rotate-180' : ''
                }`}
              />
              {currentPage === 'properties' && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-gold-soft" />
              )}
            </button>
            {propertiesOpen && (
              <div className="absolute left-0 top-full pt-2 w-56">
                <div className="rounded-xl border border-gold/30 bg-navy p-2 shadow-luxury backdrop-blur-md">
                  {(['Residential', 'Commercial', 'Open Plots'] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setPropertiesOpen(false);
                        onSelectPropertyFilter(item);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm text-ivory/85 hover:bg-gold/15 hover:text-gold-soft transition-colors"
                    >
                      <span>{item === 'Open Plots' ? item : `${item} Properties`}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Our Markets Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMarketsOpen(true)}
            onMouseLeave={() => setMarketsOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'markets')}
              className="inline-flex items-center gap-1 text-sm font-medium tracking-wide text-ivory/80 hover:text-ivory transition-colors py-1"
            >
              Our Markets
              <ChevronDown
                className={`h-3.5 w-3.5 text-gold-soft transition-transform duration-200 ${
                  marketsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {marketsOpen && (
              <div className="absolute left-0 top-full pt-2 w-56">
                <div className="rounded-xl border border-gold/30 bg-navy p-2 shadow-luxury backdrop-blur-md">
                  {(
                    [
                      { label: 'Vijayawada – Guntur', value: 'Vijayawada–Guntur' },
                      { label: 'Hyderabad', value: 'Hyderabad' },
                    ] as const
                  ).map((market) => (
                    <button
                      key={market.value}
                      type="button"
                      onClick={() => {
                        setMarketsOpen(false);
                        onSelectEnquiry(undefined, market.value);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm text-ivory/85 hover:bg-gold/15 hover:text-gold-soft transition-colors"
                    >
                      <span>{market.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'testimonials')}
            className="text-sm font-medium tracking-wide text-ivory/80 hover:text-ivory transition-colors"
          >
            Testimonials
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`relative text-sm font-medium tracking-wide transition-colors ${
              currentPage === 'contact' ? 'text-gold-soft' : 'text-ivory/80 hover:text-ivory'
            }`}
          >
            Contact
            {currentPage === 'contact' && (
              <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold-soft" />
            )}
          </button>
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'contact-form')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ivory shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/40 text-ivory lg:hidden hover:bg-gold/15 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold/25 bg-navy/98 px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'hero')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                currentPage === 'home' ? 'bg-gold/15 text-gold-soft' : 'text-ivory/90 hover:bg-ivory/5'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                currentPage === 'about'
                  ? 'bg-gold/15 text-gold-soft'
                  : 'text-ivory/90 hover:bg-ivory/5'
              }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSelectPropertyFilter('All');
              }}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                currentPage === 'properties'
                  ? 'bg-gold/15 text-gold-soft'
                  : 'text-ivory/90 hover:bg-ivory/5'
              }`}
            >
              Our Properties
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'markets')}
              className="rounded-lg px-4 py-3 text-left text-base font-medium text-ivory/90 hover:bg-ivory/5 transition-colors"
            >
              Our Markets
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'testimonials')}
              className="rounded-lg px-4 py-3 text-left text-base font-medium text-ivory/90 hover:bg-ivory/5 transition-colors"
            >
              Testimonials
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${
                currentPage === 'contact'
                  ? 'bg-gold/15 text-gold-soft'
                  : 'text-ivory/90 hover:bg-ivory/5'
              }`}
            >
              Contact
            </button>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleLinkClick('contact', 'contact-form')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ivory shadow-gold transition-colors hover:bg-gold-light"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
