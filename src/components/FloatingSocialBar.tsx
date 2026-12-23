import { useEffect, useState, type ReactNode } from 'react';
import type { PageRoute } from '../data/siteData';

interface SocialItem {
  name: string;
  href: string;
  bgClass: string;
  icon: ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/Royal-Properties-Rajesh/61596865166584/',
    bgClass: 'bg-[#1877F2]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    bgClass: 'bg-[#000000]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/royal_properties_rajesh/',
    bgClass:
      'bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    bgClass: 'bg-[#0A66C2]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@Royalpropertiesrajesh/shorts',
    bgClass: 'bg-[#FF0000]',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41a2.51 2.51 0 0 0-1.77 1.78A26.18 26.18 0 0 0 2 12a26.18 26.18 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.18 26.18 0 0 0 22 12a26.18 26.18 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
];

interface FloatingSocialBarProps {
  currentPage: PageRoute;
}

export function FloatingSocialBar({ currentPage }: FloatingSocialBarProps) {
  const [visible, setVisible] = useState(currentPage !== 'home');

  useEffect(() => {
    if (currentPage !== 'home') {
      setVisible(true);
      return;
    }

    const updateVisibility = () => {
      const hero = document.getElementById('hero');
      const threshold = hero ? Math.max(hero.offsetHeight - 140, 220) : 350;
      setVisible(window.scrollY > threshold);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [currentPage]);

  return (
    <aside
      aria-label="Social Media Links"
      className={`fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-1.5 transition-all duration-300 ease-out sm:flex ${
        visible
          ? 'translate-x-0 opacity-100 pointer-events-auto'
          : '-translate-x-full opacity-0 pointer-events-none'
      }`}
    >
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          className={`group flex h-11 w-fit items-center overflow-hidden rounded-r-xl ${item.bgClass} text-white shadow-md transition-all duration-300 ease-out hover:pr-4 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center">
            {item.icon}
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 ease-out group-hover:max-w-[110px] group-hover:opacity-100">
            {item.name}
          </span>
        </a>
      ))}
    </aside>
  );
}
