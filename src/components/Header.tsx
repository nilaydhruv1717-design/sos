import { useEffect, useState } from 'react';
import { BranchKey, SOS_LOGO_URL } from '../data/sosData';

interface HeaderProps {
  activeNav: string;
  onSelectNav: (nav: string) => void;
  onSelectBranch: (branch: BranchKey) => void;
  onFilterInfra: (cat: string) => void;
  onOpenMobileDrawer: () => void;
}

export function Header({
  activeNav,
  onSelectNav,
  onSelectBranch,
  onFilterInfra,
  onOpenMobileDrawer,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = (hash: string) =>
    `nav-item px-3 py-2 rounded font-label text-label-lg text-deep-navy hover:text-primary hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 ${
      activeNav === hash ? 'is-active-nav' : ''
    }`;

  return (
    <>
      {/* TOP DEMO NOTICE */}
      <div
        id="demo-notice-bar"
        role="region"
        aria-label="Website Preview Notice"
        className="bg-secondary-container text-on-secondary-container border-b border-gold-accent/40"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl py-1.5 flex items-center justify-center gap-2 text-center">
          <span className="material-symbols-outlined text-body-md text-on-secondary-container shrink-0" aria-hidden="true">
            info
          </span>
          <p className="font-label text-label-sm sm:text-label-md">
            Sample made by Nilay Dhruv. Not the official website.
          </p>
        </div>
      </div>

      {/* TOP INSTITUTIONAL UTILITY BAR */}
      <div className="bg-deep-navy text-on-deep-navy border-b border-primary/30">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl py-2 flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm">
          <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-gold-accent">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                verified
              </span>
              <span>Established 2006</span>
            </span>
            <a
              href="tel:02812588300"
              className="inline-flex items-center gap-1.5 text-on-deep-navy hover:text-gold-accent transition-colors duration-state-change tabular-nums"
            >
              <span className="material-symbols-outlined text-body-md text-gold-accent" aria-hidden="true">
                call
              </span>
              <span>Rajkot: (0281) 2588300</span>
            </a>
            <a
              href="tel:+919687664164"
              className="inline-flex items-center gap-1.5 text-on-deep-navy hover:text-gold-accent transition-colors duration-state-change tabular-nums"
            >
              <span className="material-symbols-outlined text-body-md text-gold-accent" aria-hidden="true">
                call
              </span>
              <span>Khambhala: +91 96876 64164</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-1">
            <span className="hidden md:inline-flex items-center gap-1.5 text-on-deep-navy/90">
              <span className="material-symbols-outlined text-body-md text-gold-accent" aria-hidden="true">
                location_on
              </span>
              <span>Rajkot City &amp; Khambhala Campuses</span>
            </span>
            <a
              href="mailto:sosrajkot@gmail.com"
              className="inline-flex items-center gap-1.5 text-on-deep-navy hover:text-gold-accent transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md text-gold-accent" aria-hidden="true">
                mail
              </span>
              <span>sosrajkot@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN STICKY NAVIGATION HEADER */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 bg-surface border-b border-outline-variant transition-shadow duration-state-change ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          {/* Original SOS Logo Only */}
          <a
            href="#home"
            onClick={() => onSelectNav('#home')}
            className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            aria-label="The School of Science, Rajkot Home"
          >
            <img
              src={SOS_LOGO_URL}
              alt="The School of Science (SOS) Official Logo"
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
            <a href="#home" onClick={() => onSelectNav('#home')} className={navClass('#home')}>
              <span>Home</span>
            </a>

            {/* Our Course Dropdown */}
            <div className="relative group">
              <a
                href="#courses"
                onClick={() => onSelectNav('#courses')}
                className={`${navClass('#courses')} inline-flex items-center gap-1`}
              >
                <span>Our Course</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </a>
              <div className="absolute left-0 top-full pt-2 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-state-change z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-xl p-2 flex flex-col gap-1">
                  <a
                    href="#courses"
                    onClick={() => {
                      onSelectBranch('rajkot');
                      onSelectNav('#courses');
                    }}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    Rajkot City Branch
                  </a>
                  <a
                    href="#courses"
                    onClick={() => {
                      onSelectBranch('khambhala');
                      onSelectNav('#courses');
                    }}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    Khambhala Branch
                  </a>
                </div>
              </div>
            </div>

            {/* Admission Dropdown */}
            <div className="relative group">
              <a
                href="#admission"
                onClick={() => onSelectNav('#admission')}
                className={`${navClass('#admission')} inline-flex items-center gap-1`}
              >
                <span>Admission</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </a>
              <div className="absolute left-0 top-full pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-state-change z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-xl p-2 flex flex-col gap-1">
                  <a
                    href="#admission"
                    onClick={() => onSelectNav('#admission')}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    Admission Enquiry Form
                  </a>
                  <a
                    href="#contact"
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    Branch Visit &amp; Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Academics Dropdown */}
            <div className="relative group">
              <a
                href="#academics"
                onClick={() => onSelectNav('#academics')}
                className={`${navClass('#academics')} inline-flex items-center gap-1`}
              >
                <span>Academics</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </a>
              <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-state-change z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-xl p-2 flex flex-col gap-1">
                  <a
                    href="#faculty"
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    Our Experienced Team
                  </a>
                  <a
                    href="#academics"
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    Online Exam &amp; Mega Tests
                  </a>
                  <a
                    href="#publications"
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    SOS Publications
                  </a>
                </div>
              </div>
            </div>

            {/* Infrastructure Dropdown */}
            <div className="relative group">
              <a
                href="#infrastructure"
                onClick={() => onSelectNav('#infrastructure')}
                className={`${navClass('#infrastructure')} inline-flex items-center gap-1`}
              >
                <span>Infrastructure</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </a>
              <div className="absolute left-0 top-full pt-2 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-state-change z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-xl p-2 flex flex-col gap-1">
                  <a
                    href="#infrastructure"
                    onClick={() => onFilterInfra('Smart Classrooms')}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary"
                  >
                    Smart Classrooms
                  </a>
                  <a
                    href="#infrastructure"
                    onClick={() => onFilterInfra('Science Laboratories')}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary"
                  >
                    Science Laboratories
                  </a>
                  <a
                    href="#infrastructure"
                    onClick={() => onFilterInfra('Computer Laboratories')}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary"
                  >
                    Computer Laboratories
                  </a>
                  <a
                    href="#infrastructure"
                    onClick={() => onFilterInfra('Library')}
                    className="px-3 py-2 rounded text-body-sm text-deep-navy hover:bg-surface-container hover:text-primary"
                  >
                    Library &amp; Hostel
                  </a>
                  <a
                    href="#campus-tour"
                    className="px-3 py-2 rounded text-body-sm font-medium text-primary hover:bg-surface-container"
                  >
                    Explore Campus in 3D
                  </a>
                </div>
              </div>
            </div>

            <a href="#affiliation" onClick={() => onSelectNav('#affiliation')} className={navClass('#affiliation')}>
              <span>Affiliation</span>
            </a>
            <a href="#video-download" onClick={() => onSelectNav('#video-download')} className={navClass('#video-download')}>
              <span>Video</span>
            </a>
            <a href="#video-download" onClick={() => onSelectNav('#video-download')} className={navClass('#download')}>
              <span>Download</span>
            </a>
          </nav>

          {/* Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#admission"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg shadow-sm hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>Admission Enquiry</span>
            </a>

            <button
              type="button"
              onClick={onOpenMobileDrawer}
              aria-label="Open navigation menu"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface text-deep-navy hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
