import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { PROPERTY_LISTINGS, type PageRoute } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingSocialBar } from './components/FloatingSocialBar';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PropertiesPage, type FilterCategory } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { ContactPage } from './pages/ContactPage';

function getPageFromHash(): PageRoute {
  const hash = window.location.hash;
  if (hash === '#contact') return 'contact';
  if (hash === '#about-page') return 'about';
  if (hash === '#properties-page' || hash.startsWith('#property/')) return 'properties';
  return 'home';
}

function getPropertyIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#property/')) {
    return hash.slice('#property/'.length) || null;
  }
  return null;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(
    getPropertyIdFromHash
  );
  const [enquiryInterest, setEnquiryInterest] = useState('');
  const [enquiryLocation, setEnquiryLocation] = useState('');
  const [propertyFilter, setPropertyFilter] = useState<FilterCategory>('All');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize buttery-smooth inertial scrolling via Lenis across the entire site
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let frameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      setSelectedPropertyId(getPropertyIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    setSelectedPropertyId(null);
    if (page === 'contact') {
      window.history.replaceState(null, '', '#contact');
    } else if (page === 'about') {
      window.history.replaceState(null, '', '#about-page');
    } else if (page === 'properties') {
      window.history.replaceState(null, '', '#properties-page');
    } else {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    }

    const lenis = lenisRef.current;

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -72, duration: 1.05 });
          } else {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectEnquiry = useCallback(
    (interest?: string, location?: string) => {
      if (interest) setEnquiryInterest(interest);
      if (location) setEnquiryLocation(location);
      handleNavigate('contact', 'contact-form');
    },
    [handleNavigate]
  );

  const handleSelectPropertyFilter = useCallback(
    (filter: FilterCategory) => {
      setPropertyFilter(filter);
      setSelectedPropertyId(null);
      handleNavigate('properties');
    },
    [handleNavigate]
  );

  const handleViewProperty = useCallback((propertyId: string) => {
    setCurrentPage('properties');
    setSelectedPropertyId(propertyId);
    window.history.replaceState(null, '', `#property/${propertyId}`);
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const activeProperty = selectedPropertyId
    ? PROPERTY_LISTINGS.find((p) => p.id === selectedPropertyId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-ivory text-navy flex flex-col">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onSelectEnquiry={handleSelectEnquiry}
        onSelectPropertyFilter={handleSelectPropertyFilter}
      />

      <main
        key={`${currentPage}-${propertyFilter}-${selectedPropertyId ?? 'list'}`}
        className="flex-1 page-transition"
      >
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectEnquiry={handleSelectEnquiry}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'properties' &&
          (activeProperty ? (
            <PropertyDetailPage
              property={activeProperty}
              onBack={() => handleNavigate('properties')}
              onSelectEnquiry={handleSelectEnquiry}
            />
          ) : (
            <PropertiesPage
              key={propertyFilter}
              onNavigate={handleNavigate}
              onSelectEnquiry={handleSelectEnquiry}
              onViewProperty={handleViewProperty}
              initialFilter={propertyFilter}
            />
          ))}
        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onViewProperty={handleViewProperty}
            defaultInterest={enquiryInterest}
            defaultLocation={enquiryLocation}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectEnquiry={handleSelectEnquiry}
        onSelectPropertyFilter={handleSelectPropertyFilter}
      />

      <FloatingSocialBar currentPage={currentPage} />
      <FloatingActions />
    </div>
  );
}
