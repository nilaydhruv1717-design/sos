import { ABOUT_IMAGES } from '../data/sosData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <>
      <section id="about" className="py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Editorial Collage */}
            <Reveal variant="left" className="lg:col-span-6 grid grid-cols-12 gap-gutter-md">
              <div className="col-span-12 rounded-xl overflow-hidden shadow-lg border border-outline-variant group">
                <ResilientImage
                  src={ABOUT_IMAGES.main}
                  alt="The School of Science Campus Building"
                  className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-6 rounded-lg overflow-hidden shadow-md border border-outline-variant group">
                <ResilientImage
                  src={ABOUT_IMAGES.left}
                  alt="SOS Academic Guidance and Classroom"
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-6 rounded-lg overflow-hidden shadow-md border border-outline-variant group">
                <ResilientImage
                  src={ABOUT_IMAGES.right}
                  alt="SOS Science Practical Learning"
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </Reveal>

            {/* Right Editorial Narrative */}
            <Reveal variant="right" className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-10 bg-gold-accent" />
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  About The Institution • Est. 2006
                </span>
              </div>

              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy text-balance">
                One of Gujarat’s Premier Science Institutions, Led by Educators.
              </h2>

              <p className="font-body text-body-lg text-on-surface text-pretty">
                In 2006, highly experienced and qualified subject-expert teachers came together under the umbrella of{' '}
                <strong>The School of Science (SOS)</strong> with a unified mission: achieving landmark results in State
                Board, NEET, JEE, and GUJCET examinations.
              </p>

              <p className="font-body text-body-md text-muted text-pretty">
                Because SOS is founded and managed directly by senior teachers, every student receives personal academic
                attention from the day of admission through their final board and national competitive examinations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-headline-sm shrink-0" aria-hidden="true">
                    psychology
                  </span>
                  <div>
                    <h3 className="font-headline text-title-md text-deep-navy">Academic Philosophy</h3>
                    <p className="font-body text-body-sm text-muted">
                      Concept clarity first, reinforced by structured weekly testing and individual mentoring.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-gold-accent text-headline-sm shrink-0"
                    aria-hidden="true"
                  >
                    menu_book
                  </span>
                  <div>
                    <h3 className="font-headline text-title-md text-deep-navy">Dedicated Science Focus</h3>
                    <p className="font-body text-body-sm text-muted">
                      30+ M.Sc., B.Ed., M.Phil., and Ph.D. educators guiding every academic milestone.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Architectural Section Divider */}
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="h-px bg-gradient-to-r from-transparent via-outline to-transparent" />
      </div>
    </>
  );
}
