import { ONLINE_EXAM_LAB_IMG } from '../data/sosData';
import { ResilientImage } from './ResilientImage';

export function AcademicsSection() {
  return (
    <section id="academics" className="py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Testing &amp; Progress Architecture
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy text-balance">
              Academics &amp; NTA-Format Exam Preparation
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              SOS bridges GSEB State Board mastery with national competitive readiness for NEET, JEE, and GUJCET
              through scientific MCQ analytics and continuous evaluation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              <div className="p-gutter-md rounded-lg bg-surface-alt border border-outline-variant">
                <h3 className="font-headline text-title-md text-deep-navy">State Board + Competitive</h3>
                <p className="font-body text-body-sm text-muted mt-1">
                  Synchronized syllabus for Std. 11 &amp; 12 Science, NEET, JEE, and GUJCET.
                </p>
              </div>
              <div className="p-gutter-md rounded-lg bg-surface-alt border border-outline-variant">
                <h3 className="font-headline text-title-md text-deep-navy">Online MCQ Practice</h3>
                <p className="font-body text-body-sm text-muted mt-1">
                  Thousands of topic-wise MCQs with step-by-step solutions accessible on campus and at home.
                </p>
              </div>
              <div className="p-gutter-md rounded-lg bg-surface-alt border border-outline-variant">
                <h3 className="font-headline text-title-md text-deep-navy">Weekly &amp; Mega Tests</h3>
                <p className="font-body text-body-sm text-muted mt-1">
                  Structured Weekly Tests plus 5-Round Mega Test series to build exam temperament.
                </p>
              </div>
              <div className="p-gutter-md rounded-lg bg-surface-alt border border-outline-variant">
                <h3 className="font-headline text-title-md text-deep-navy">Academic Progress</h3>
                <p className="font-body text-body-sm text-muted mt-1">
                  Diagnostic software pinpoints weak chapters for immediate faculty re-teaching.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-outline-variant shadow-lg bg-surface-alt">
              <ResilientImage
                src={ONLINE_EXAM_LAB_IMG}
                alt="SOS NTA-Format Online Examination Computer Lab"
                fallbackLabel="SOS NTA-Format Online Exam Lab"
                className="w-full h-80 object-cover"
              />
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
                <div>
                  <p className="font-headline text-title-md text-deep-navy">
                    4 Dedicated Online Exam Computer Labs
                  </p>
                  <p className="font-body text-body-sm text-muted">
                    Simulating National Testing Agency (NTA) interface &amp; timing
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm shrink-0 whitespace-nowrap">
                  Rounds 1–5
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
