import React, { useEffect, useState } from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { MountainLogo } from './MountainLogo';
import { propertyConfig } from '../config/propertyConfig';

export type ActivePage = 'home' | 'room' | 'enquiry';

interface HeaderProps {
  activePage: ActivePage;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateEnquiry: () => void;
  subpageRightLabel?: string;
}

const HOME_NAV_LINKS = [
  { label: 'Our Stay', sectionId: 'our-stay' },
  { label: 'Rooms', sectionId: 'rooms' },
  { label: 'Experiences', sectionId: 'experiences' },
  { label: 'Gallery', sectionId: 'gallery' },
  { label: 'Location', sectionId: 'location' },
];

export const Header: React.FC<HeaderProps> = React.memo(
  ({ activePage, onNavigateHome, onNavigateEnquiry, subpageRightLabel }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    useEffect(() => {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 60;
          setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
          ticking = false;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileDrawerOpen]);

  if (activePage !== 'home') {
    return (
      <header className="sticky top-0 z-40 bg-deep-forest-green text-warm-ivory border-b border-warm-ivory/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-2 text-warm-sand hover:text-warm-ivory transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Back to Hideaway</span>
          </a>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hidden sm:flex items-center gap-2.5 text-warm-ivory whitespace-nowrap shrink-0"
          >
            <MountainLogo width={26} height={20} />
            <span className="font-headline text-xl sm:text-2xl font-semibold tracking-tight">
              {propertyConfig.propertyName}
            </span>
          </a>

          {activePage === 'room' ? (
            <a
              href="/?view=enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigateEnquiry();
              }}
              className="px-4 sm:px-6 py-2.5 bg-warm-ivory text-deep-forest-green rounded-sm font-label text-sm font-semibold hover:bg-warm-sand transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Enquire Now
            </a>
          ) : (
            <span className="font-label text-xs font-medium uppercase tracking-widest text-warm-sand whitespace-nowrap shrink-0">
              {subpageRightLabel || 'Stay Enquiry'}
            </span>
          )}
        </div>
      </header>
    );
  }

  return (
    <>
      <header
        id="site-header"
        className={`sticky top-0 z-40 transition-colors duration-200 text-warm-ivory border-b border-warm-ivory/15 ${
          scrolled ? 'bg-deep-forest-green' : 'bg-deep-forest-green/92'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('top');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <MountainLogo width={30} height={22} />
            <span className="font-headline text-xl sm:text-2xl font-semibold leading-none tracking-tight text-warm-ivory">
              {propertyConfig.propertyName}
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {HOME_NAV_LINKS.map((link) => (
              <a
                key={link.sectionId}
                href={`#${link.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome(link.sectionId);
                }}
                className="font-label text-xs font-semibold uppercase tracking-wider text-warm-ivory/90 hover:text-antique-gold hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#enquiry-section"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('enquiry-section');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-warm-ivory text-deep-forest-green rounded-sm border border-warm-ivory hover:bg-warm-sand transition-colors duration-150 whitespace-nowrap shrink-0 font-label text-sm font-semibold"
            >
              Book Your Stay
            </a>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileDrawerOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-sm border border-warm-ivory/25 text-warm-ivory hover:bg-warm-ivory/10 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-deep-forest-green text-warm-ivory flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-warm-ivory/15">
            <div className="flex items-center gap-2">
              <MountainLogo width={26} height={20} />
              <span className="font-headline text-xl font-semibold">{propertyConfig.propertyName}</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center rounded-full border border-warm-ivory/25 text-warm-ivory hover:bg-warm-ivory/10 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-4 my-auto">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setMobileDrawerOpen(false);
                onNavigateHome('top');
              }}
              className="font-headline text-3xl font-semibold text-warm-ivory hover:text-antique-gold py-1"
            >
              Home
            </a>
            {HOME_NAV_LINKS.map((link) => (
              <a
                key={link.sectionId}
                href={`#${link.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileDrawerOpen(false);
                  onNavigateHome(link.sectionId);
                }}
                className="font-headline text-3xl font-semibold text-warm-ivory hover:text-antique-gold py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setMobileDrawerOpen(false);
                onNavigateHome('contact');
              }}
              className="font-headline text-3xl font-semibold text-warm-ivory hover:text-antique-gold py-1"
            >
              Contact
            </a>
          </nav>

          <a
            href="/?view=enquiry"
            onClick={(e) => {
              e.preventDefault();
              setMobileDrawerOpen(false);
              onNavigateEnquiry();
            }}
            className="w-full min-h-[44px] py-3.5 bg-warm-ivory text-deep-forest-green text-center rounded-sm font-label text-sm font-semibold hover:bg-warm-sand transition-colors"
          >
            Book Your Stay
          </a>
        </div>
      )}
    </>
  );
  }
);

Header.displayName = 'Header';
