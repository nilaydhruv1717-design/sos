import React, { useEffect, useRef, useState } from 'react';
import { TOUR_LOCATIONS } from '../data/sosData';
import { ResilientImage } from './ResilientImage';

export function CampusTourSection() {
  const [tourIdx, setTourIdx] = useState(0);
  const [scale, setScale] = useState(1.05);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<string>('');
  const [imgOpacity, setImgOpacity] = useState(1);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const loc = TOUR_LOCATIONS[tourIdx];

  useEffect(() => {
    TOUR_LOCATIONS.forEach((location) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = location.img;
    });
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      setRotY((prev) => Math.max(-14, Math.min(14, prev + dx * 0.08)));
      setRotX((prev) => Math.max(-10, Math.min(10, prev - dy * 0.08)));
      setPanX((prev) => Math.max(-45, Math.min(45, prev + dx * 0.25)));
      setPanY((prev) => Math.max(-30, Math.min(30, prev + dy * 0.25)));
    };
    const handleMouseUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const resetCamera = () => {
    setScale(1.05);
    setRotX(0);
    setRotY(0);
    setPanX(0);
    setPanY(0);
  };

  const selectLocation = (idx: number) => {
    const nextIdx = ((idx % TOUR_LOCATIONS.length) + TOUR_LOCATIONS.length) % TOUR_LOCATIONS.length;
    setImgOpacity(0.4);
    setSelectedHotspot('');
    setTimeout(() => {
      setTourIdx(nextIdx);
      setImgOpacity(1);
    }, 140);
    resetCamera();
  };

  const handleStageMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleStageTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = true;
    lastPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleStageTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.touches[0].clientX - lastPosRef.current.x;
    const dy = e.touches[0].clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    setRotY((prev) => Math.max(-14, Math.min(14, prev + dx * 0.08)));
    setRotX((prev) => Math.max(-10, Math.min(10, prev - dy * 0.08)));
    setPanX((prev) => Math.max(-45, Math.min(45, prev + dx * 0.25)));
    setPanY((prev) => Math.max(-30, Math.min(30, prev + dy * 0.25)));
  };

  const handleStageTouchEnd = () => {
    draggingRef.current = false;
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      wrapperRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleStartTour = () => {
    selectLocation(0);
    wrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="campus-tour" className="py-section-lg bg-deep-navy text-on-deep-navy">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-gold-accent uppercase tracking-wider">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                360
              </span>
              <span>Interactive Campus Gallery &amp; 3D Perspective</span>
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-deep-navy mt-2">
              Explore Our Campus in 3D
            </h2>
            <p className="font-body text-body-md text-on-deep-navy/80 mt-1 max-w-2xl">
              Take a closer look at the learning environment and facilities at The School of Science.
            </p>
          </div>
          <button
            type="button"
            onClick={handleStartTour}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 rounded bg-gold-accent text-on-gold-accent font-label text-label-lg hover:bg-secondary-container transition-colors whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              explore
            </span>
            <span>Start Virtual Tour</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Location Selector Panel */}
          <div className="lg:col-span-4 bg-surface/5 border border-on-deep-navy/15 rounded-xl p-gutter-md flex flex-col gap-2">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-on-deep-navy/15">
              <span className="font-label text-label-md text-gold-accent">Campus Locations</span>
              <span className="font-label text-label-sm text-on-deep-navy/70 tabular-nums">
                {tourIdx + 1} / {TOUR_LOCATIONS.length}
              </span>
            </div>
            <div className="flex flex-col gap-1.5" role="tablist" aria-label="Campus Tour Locations">
              {TOUR_LOCATIONS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === tourIdx}
                  onClick={() => selectLocation(i)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                    i === tourIdx
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-deep-navy/85 hover:bg-surface/10'
                  }`}
                >
                  <span className="font-label text-label-md">{item.title}</span>
                  <span className="font-label text-label-sm opacity-80 shrink-0">{item.badge}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive 3D Viewport */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <div
              ref={wrapperRef}
              onMouseDown={handleStageMouseDown}
              onTouchStart={handleStageTouchStart}
              onTouchMove={handleStageTouchMove}
              onTouchEnd={handleStageTouchEnd}
              className="relative rounded-xl overflow-hidden border border-on-deep-navy/20 bg-deep-navy shadow-2xl h-[380px] sm:h-[440px] select-none cursor-grab active:cursor-grabbing"
              style={{ perspective: '1100px' }}
            >
              <div
                className="w-full h-full relative transition-transform duration-200 ease-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `translate3d(${panX}px, ${panY}px, 0px) scale(${scale}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                }}
              >
                <ResilientImage
                  src={loc.img}
                  alt={loc.title}
                  fallbackLabel={loc.title}
                  className="w-full h-full object-cover pointer-events-none select-none transition-opacity duration-300"
                  style={{ opacity: imgOpacity }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-transparent to-deep-navy/30 pointer-events-none" />

                {/* Interactive Hotspots */}
                <div className="absolute inset-0 z-10">
                  {loc.hotspots.map((hs) => (
                    <button
                      key={hs.label}
                      type="button"
                      onClick={() => setSelectedHotspot(`• ${hs.label}: ${hs.detail}`)}
                      style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold-accent text-on-gold-accent font-label text-label-sm shadow-lg hover:scale-105 transition-transform whitespace-nowrap"
                    >
                      <span className="w-2 h-2 rounded-full bg-deep-navy animate-pulse" />
                      <span>{hs.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Top Viewport Controls */}
              <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <span className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-navy/80 border border-on-deep-navy/25 text-on-deep-navy font-label text-label-sm">
                  <span className="material-symbols-outlined text-body-sm text-gold-accent" aria-hidden="true">
                    drag_pan
                  </span>
                  <span>Drag to tilt &amp; pan • Click markers</span>
                </span>
                <div className="pointer-events-auto flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setScale((s) => Math.min(1.6, +(s + 0.12).toFixed(2)))}
                    className="w-9 h-9 rounded-lg bg-deep-navy/85 border border-on-deep-navy/25 text-on-deep-navy hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      zoom_in
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setScale((s) => Math.max(1.0, +(s - 0.12).toFixed(2)))}
                    className="w-9 h-9 rounded-lg bg-deep-navy/85 border border-on-deep-navy/25 text-on-deep-navy hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      zoom_out
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Reset camera position"
                    onClick={resetCamera}
                    className="w-9 h-9 rounded-lg bg-deep-navy/85 border border-on-deep-navy/25 text-on-deep-navy hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      center_focus_strong
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Toggle fullscreen view"
                    onClick={handleFullscreen}
                    className="w-9 h-9 rounded-lg bg-deep-navy/85 border border-on-deep-navy/25 text-on-deep-navy hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      fullscreen
                    </span>
                  </button>
                </div>
              </div>

              {/* Location Info Overlay Panel */}
              <div className="absolute bottom-3 left-3 right-3 z-20 bg-deep-navy/90 border border-on-deep-navy/20 rounded-lg p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-gold-accent text-on-gold-accent font-label text-label-sm">
                      {loc.badge}
                    </span>
                    {selectedHotspot && (
                      <span className="font-label text-label-sm text-on-deep-navy/80">{selectedHotspot}</span>
                    )}
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-deep-navy mt-1">{loc.title}</h3>
                  <p className="font-body text-body-sm text-on-deep-navy/80 mt-0.5">{loc.desc}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous campus location"
                    onClick={() => selectLocation(tourIdx - 1)}
                    className="px-3 py-2 rounded border border-on-deep-navy/25 text-on-deep-navy hover:bg-primary font-label text-label-sm transition-colors whitespace-nowrap"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    aria-label="Next campus location"
                    onClick={() => selectLocation(tourIdx + 1)}
                    className="px-3 py-2 rounded bg-primary text-on-primary hover:bg-gold-accent hover:text-on-gold-accent font-label text-label-sm transition-colors whitespace-nowrap"
                  >
                    Next Stop
                  </button>
                </div>
              </div>
            </div>
            <p className="font-body text-body-sm text-on-deep-navy/70">
              Authentic SOS campus photography with interactive 3D perspective, zoom, and facility hotspots.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
