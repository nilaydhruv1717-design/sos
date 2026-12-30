import { WHY_CAMPUS_IMG, WHY_SOS_DATA } from '../data/sosData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function WhySosSection() {
  return (
    <section id="why-sos" className="py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">The SOS Advantage</span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy text-balance">
              Why Parents &amp; Students Trust SOS
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              From fire-safe 500 sq. ft. sunlit classrooms and 7,000-book competitive libraries to NTA-format online
              exam labs, every facility is engineered for calm, focused student growth.
            </p>
            <Reveal variant="scale" className="rounded-xl overflow-hidden border border-outline-variant shadow-md mt-2">
              <ResilientImage
                src={WHY_CAMPUS_IMG}
                alt="SOS 6-Acre Modern Campus"
                fallbackLabel="SOS 6-Acre Modern Campus"
                className="w-full h-56 object-cover"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {WHY_SOS_DATA.map((item) =>
              item.highlight ? (
                <div
                  key={item.title}
                  className="sm:col-span-2 p-gutter-lg rounded-lg bg-primary-container/50 border border-primary/20 flex items-start gap-gutter-md"
                >
                  <span
                    className={`material-symbols-outlined ${item.iconColorClass} text-headline-md shrink-0`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-headline text-headline-sm text-deep-navy">{item.title}</h3>
                    <p className="font-body text-body-sm text-on-surface">{item.desc}</p>
                  </div>
                </div>
              ) : (
                <div
                  key={item.title}
                  className="p-gutter-lg rounded-lg bg-surface-alt border border-outline-variant flex flex-col gap-2"
                >
                  <span
                    className={`material-symbols-outlined ${item.iconColorClass} text-headline-md`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <h3 className="font-headline text-headline-sm text-deep-navy">{item.title}</h3>
                  <p className="font-body text-body-sm text-muted">{item.desc}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
