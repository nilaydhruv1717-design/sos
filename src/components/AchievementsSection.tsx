import { useEffect, useRef, useState } from 'react';
import { ACHIEVEMENTS_DATA } from '../data/sosData';
import { Reveal } from './Reveal';

function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || startedRef.current) return;
          startedRef.current = true;
          observer.unobserve(el);

          if (prefersReduced) {
            setValue(target);
            return;
          }

          const start = performance.now();
          const duration = 1200;
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-display text-display-lg text-on-deep-navy tabular-nums">
      {value.toLocaleString('en-IN')}
    </div>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-section-lg bg-deep-navy text-on-deep-navy">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="max-w-2xl">
            <span className="font-label text-label-md text-gold-accent uppercase tracking-wider">
              Published Institutional Milestones
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-deep-navy mt-2">
              A Proven Legacy of Professional Admissions
            </h2>
          </div>
          <p className="font-body text-body-sm text-on-deep-navy/80 max-w-sm">
            Cumulative published admission figures recorded by The School of Science across Medical, Engineering, and
            Paramedical streams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {ACHIEVEMENTS_DATA.map((stat, idx) => (
            <Reveal
              key={stat.category}
              delayMs={idx * 70}
              className="rounded-xl bg-surface/5 border border-on-deep-navy/15 p-gutter-xl flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-gold-accent text-headline-lg" aria-hidden="true">
                  {stat.icon}
                </span>
                <span className="font-label text-label-sm text-on-deep-navy/70">{stat.category}</span>
              </div>
              <AnimatedCounter target={stat.target} />
              <p className="font-body text-body-md text-on-deep-navy/90">{stat.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
