import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/sosData';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

const HERO_INTERVAL = 4500;

export function HeroSlider() {
  const [currentHero, setCurrentHero] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [progressActive, setProgressActive] = useState(false);
  const touchStartX = useRef(0);
  const parallaxRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback((index: number) => {
    setCurrentHero(((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  }, []);

  useEffect(() => {
    // Preload all hero slide images once for smooth crossfades
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = slide.src;
    });
  }, []);

  useEffect(() => {
    if (paused) {
      setProgressActive(false);
      return;
    }

    setProgressActive(false);
    const rafId = requestAnimationFrame(() => {
      setProgressActive(true);
    });

    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % HERO_SLIDES.length);
      setProgressKey((k) => k + 1);
    }, HERO_INTERVAL);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(timer);
    };
  }, [paused, progressKey]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentHero - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(currentHero + 1);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!parallaxRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    parallaxRef.current.style.transform = `translate3d(${(x * -10).toFixed(1)}px, ${(y * -8).toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    setPaused(false);
    if (parallaxRef.current) {
      parallaxRef.current.style.transform = '';
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const diff = e.changedTouches[0].screenX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      goToSlide(diff < 0 ? currentHero + 1 : currentHero - 1);
    }
  };

  return (
    <section id="home" className="relative bg-deep-navy text-on-deep-navy overflow-hidden">
      <div
        id="hero-slider"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="SOS Campus Showcase"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative min-h-[640px] lg:min-h-[710px] flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent"
      >
        {/* Slides Track */}
        <div className="absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.alt}
              className={`hero-slide absolute inset-0 ${idx === currentHero ? 'is-active' : ''}`}
              aria-hidden={idx !== currentHero}
            >
              <ResilientImage
                src={slide.src}
                alt={slide.alt}
                fallbackLabel={slide.fallbackLabel}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Readable Asymmetric Overlay Scrim */}
        <div className="absolute inset-0 bg-deep-navy/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-deep-navy/95 lg:via-deep-navy/80 lg:to-deep-navy/30 pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-page-margin lg:px-gutter-xl py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end pb-20 lg:pb-section-lg">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <span
              role="status"
              className="hero-stagger hero-stagger-1 self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-accent text-on-gold-accent font-label text-label-sm shadow-sm"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                school
              </span>
              <span>Est. 2006 • Where Teachers Are the Owners</span>
            </span>

            <h1 className="hero-stagger hero-stagger-2 font-display text-display-lg-mobile lg:text-display-lg text-on-deep-navy text-balance">
              Building Bright Futures Through Quality Education.
            </h1>

            <p className="hero-stagger hero-stagger-3 font-body text-body-lg text-on-deep-navy/90 max-w-2xl text-pretty">
              Empowering students with academic excellence, personal attention and dedicated guidance for a successful
              future in State Board, NEET, JEE and GUJCET.
            </p>

            <div className="hero-stagger hero-stagger-4 flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-secondary text-on-secondary font-label text-label-lg shadow-md hover:bg-secondary-container hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Explore Our Courses</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#admission"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-on-deep-navy/40 bg-deep-navy/60 text-on-deep-navy font-label text-label-lg hover:bg-primary hover:border-primary hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap shrink-0"
              >
                <span>Admission Enquiry</span>
              </a>
            </div>
          </div>

          {/* Pathway Info Cards (Subtle 3D Parallax) */}
          <div
            ref={parallaxRef}
            className="hero-stagger hero-stagger-5 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md transition-transform duration-200 ease-out"
          >
            <TiltCard className="bg-surface/95 text-on-surface rounded-lg p-gutter-lg border border-outline-variant shadow-xl flex items-start gap-gutter-md">
              <div className="w-11 h-11 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  workspace_premium
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-md text-deep-navy">IIT / NIT / MBBS Pathways</h2>
                <p className="font-body text-body-sm text-muted">
                  Structured mentorship for IIT, IIIT, NIT, DA-IICT, PDPU, DDIT, BVM &amp; premier MBBS colleges.
                </p>
              </div>
            </TiltCard>

            <TiltCard className="bg-surface/95 text-on-surface rounded-lg p-gutter-lg border border-outline-variant shadow-xl flex items-start gap-gutter-md">
              <div className="w-11 h-11 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  computer
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-md text-deep-navy text-balance">
                  NTA-Format Online Exam Labs
                </h2>
                <p className="font-body text-body-sm text-muted">
                  4 dedicated computer labs simulating National Testing Agency interfaces with topic-wise MCQ analytics.
                </p>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Hero Slider Controls */}
        <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.fallbackLabel}
                type="button"
                role="tab"
                aria-selected={idx === currentHero}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all hover:bg-surface ${
                  idx === currentHero ? 'w-8 bg-gold-accent' : 'w-2.5 bg-surface/50'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-deep-navy/80 border border-surface/30 font-label text-label-sm text-on-deep-navy tabular-nums mr-1">
              {currentHero + 1} / {HERO_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => goToSlide(currentHero - 1)}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full bg-deep-navy/70 border border-surface/30 text-on-deep-navy hover:bg-primary flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={() => goToSlide(currentHero + 1)}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full bg-deep-navy/70 border border-surface/30 text-on-deep-navy hover:bg-primary flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {/* Active Slide Progress Indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-on-deep-navy/15 z-20 pointer-events-none">
          <div
            key={progressKey}
            className="h-full bg-gold-accent"
            style={{
              width: progressActive ? '100%' : '0%',
              transition: progressActive ? `width ${HERO_INTERVAL}ms linear` : 'none',
            }}
          />
        </div>
      </div>
    </section>
  );
}
