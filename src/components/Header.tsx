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
    setMarketsOpen(false);
    onNavigate(page, sectionId);
  };

  const navIsSolid = scrolled || mobileOpen;
  const isHome = currentPage === 'home';

  const headerBgClass = isHome
    ? `bg-white border-b border-gold/25 ${navIsSolid ? 'shadow-card py-2.5' : 'py-3'}`
    : navIsSolid
    ? 'bg-[#00234B] shadow-luxury border-b border-gold/25 py-2.5'
    : 'bg-transparent py-4';

  const linkClass = (active: boolean) =>
    isHome
      ? active
        ? 'text-[#C5984E]'
        : 'text-navy hover:text-[#C5984E]'
      : active
      ? 'text-gold-soft'
      : 'text-ivory hover:text-gold-soft';

  const activeLineClass = isHome ? 'bg-[#C5984E]' : 'bg-gold-soft';
  const dropdownPanelClass = isHome
    ? 'rounded-xl border border-gold/30 bg-white p-2 shadow-luxury'
    : 'rounded-xl border border-gold/30 bg-[#00234B] p-2 shadow-luxury';
  const dropdownItemClass = isHome
    ? 'flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-navy hover:bg-gold/15 hover:text-[#C5984E] transition-colors'
    : 'flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-ivory/90 hover:bg-gold/15 hover:text-gold-soft transition-colors';
  const mobileDrawerClass = isHome
    ? 'border-t border-gold/25 bg-white px-5 pb-6 pt-4 lg:hidden'
    : 'border-t border-gold/25 bg-[#00234B] px-5 pb-6 pt-4 lg:hidden';
  const mobileItemClass = (active: boolean) =>
    isHome
      ? active
        ? 'bg-gold/15 text-[#C5984E]'
        : 'text-navy hover:bg-gold/10'
      : active
      ? 'bg-gold/15 text-gold-soft'
      : 'text-ivory hover:bg-ivory/10';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBgClass}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'hero')}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
          aria-label="Go to Royal Properties Home"
        >
          <Logo
            variant={isHome ? 'default' : 'white'}
            className="h-14 sm:h-16 transition-transform duration-300 group-hover:scale-105"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'hero')}
            className={`relative text-sm font-semibold tracking-wide transition-colors ${linkClass(
              currentPage === 'home'
            )}`}
          >
            Home
            {currentPage === 'home' && (
              <span className={`absolute -bottom-1.5 left-0 right-0 h-0.5 ${activeLineClass}`} />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className={`relative text-sm font-semibold tracking-wide transition-colors ${linkClass(
              currentPage === 'about'
            )}`}
          >
            About Us
            {currentPage === 'about' && (
              <span className={`absolute -bottom-1.5 left-0 right-0 h-0.5 ${activeLineClass}`} />
            )}
          </button>

          {/* Our Properties Link */}
          <button
            type="button"
            onClick={() => onSelectPropertyFilter('All')}
            className={`relative text-sm font-semibold tracking-wide transition-colors ${linkClass(
              currentPage === 'properties'
            )}`}
          >
            Our Properties
            {currentPage === 'properties' && (
              <span className={`absolute -bottom-1.5 left-0 right-0 h-0.5 ${activeLineClass}`} />
            )}
          </button>

          {/* Our Markets Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMarketsOpen(true)}
            onMouseLeave={() => setMarketsOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'markets')}
              className={`inline-flex items-center gap-1 text-sm font-semibold tracking-wide transition-colors py-1 ${linkClass(
                false
              )}`}
            >
              Our Markets
              <ChevronDown
                className={`h-3.5 w-3.5 ${
                  isHome ? 'text-[#C5984E]' : 'text-gold-soft'
                } transition-transform duration-200 ${marketsOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {marketsOpen && (
              <div className="absolute left-0 top-full pt-2 w-56">
                <div className={dropdownPanelClass}>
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
                      className={dropdownItemClass}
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
            onClick={() => handleLinkClick('contact')}
            className={`relative text-sm font-semibold tracking-wide transition-colors ${linkClass(
              currentPage === 'contact'
            )}`}
          >
            Contact
            {currentPage === 'contact' && (
              <span className={`absolute -bottom-1.5 left-0 right-0 h-0.5 ${activeLineClass}`} />
            )}
          </button>
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'contact-form')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C5984E] px-5 py-2.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/40 lg:hidden hover:bg-gold/15 transition-colors ${
              isHome ? 'text-navy' : 'text-ivory'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className={mobileDrawerClass}>
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'hero')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${mobileItemClass(
                currentPage === 'home'
              )}`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${mobileItemClass(
                currentPage === 'about'
              )}`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSelectPropertyFilter('All');
              }}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${mobileItemClass(
                currentPage === 'properties'
              )}`}
            >
              Our Properties
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'markets')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${mobileItemClass(
                false
              )}`}
            >
              Our Markets
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${mobileItemClass(
                currentPage === 'contact'
              )}`}
            >
              Contact
            </button>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleLinkClick('contact', 'contact-form')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5984E] px-5 py-3 text-sm font-semibold text-navy shadow-gold transition-colors hover:bg-gold-light"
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
