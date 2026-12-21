import { useCallback, useEffect, useState } from 'react';
import type { PageRoute } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PropertiesPage, type FilterCategory } from './pages/PropertiesPage';
import { ContactPage } from './pages/ContactPage';

function getPageFromHash(): PageRoute {
  const hash = window.location.hash;
  if (hash === '#contact') return 'contact';
  if (hash === '#about-page') return 'about';
  if (hash === '#properties-page') return 'properties';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);
  const [enquiryInterest, setEnquiryInterest] = useState('');
  const [enquiryLocation, setEnquiryLocation] = useState('');
  const [propertyFilter, setPropertyFilter] = useState<FilterCategory>('All');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'contact') {
      window.history.replaceState(null, '', '#contact');
    } else if (page === 'about') {
      window.history.replaceState(null, '', '#about-page');
    } else if (page === 'properties') {
      window.history.replaceState(null, '', '#properties-page');
    } else {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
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
      handleNavigate('properties');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-ivory text-navy flex flex-col">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onSelectEnquiry={handleSelectEnquiry}
        onSelectPropertyFilter={handleSelectPropertyFilter}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectEnquiry={handleSelectEnquiry}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'properties' && (
          <PropertiesPage
            key={propertyFilter}
            onNavigate={handleNavigate}
            onSelectEnquiry={handleSelectEnquiry}
            initialFilter={propertyFilter}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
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
    </div>
  );
}
