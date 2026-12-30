import { BRANCH_META, BranchKey, COURSES_DATA } from '../data/sosData';
import { TiltCard } from './TiltCard';

interface CoursesSectionProps {
  selectedBranch: BranchKey;
  onSelectBranch: (branch: BranchKey) => void;
  onEnquireCourse: (courseTitle: string, branchFormValue: string) => void;
}

export function CoursesSection({ selectedBranch, onSelectBranch, onEnquireCourse }: CoursesSectionProps) {
  const filteredCourses = COURSES_DATA.filter((course) => course.branches.includes(selectedBranch));
  const meta = BRANCH_META[selectedBranch];

  return (
    <section id="courses" className="py-section-lg bg-surface-alt">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="max-w-2xl">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Academic Programs</span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy mt-2">
              Our Courses by Campus Branch
            </h2>
            <p className="font-body text-body-md text-muted mt-2">
              Select a campus below to view the exact programs, standards, and mediums offered at that branch.
            </p>
          </div>

          {/* Branch Switcher */}
          <div
            className="inline-flex p-1.5 rounded-lg bg-surface border border-outline-variant shadow-sm self-start"
            role="tablist"
            aria-label="Select SOS Branch"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBranch === 'khambhala'}
              onClick={() => onSelectBranch('khambhala')}
              className={`px-5 py-2.5 rounded font-label text-label-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedBranch === 'khambhala'
                  ? 'bg-primary text-on-primary'
                  : 'text-deep-navy hover:bg-surface-container'
              }`}
            >
              Khambhala Branch
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedBranch === 'rajkot'}
              onClick={() => onSelectBranch('rajkot')}
              className={`px-5 py-2.5 rounded font-label text-label-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedBranch === 'rajkot'
                  ? 'bg-primary text-on-primary'
                  : 'text-deep-navy hover:bg-surface-container'
              }`}
            >
              Rajkot City Branch
            </button>
          </div>
        </div>

        {/* Branch Info Strip */}
        <div className="mb-gutter-lg rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-headline-sm shrink-0" aria-hidden="true">
              apartment
            </span>
            <div>
              <p className="font-headline text-title-md text-deep-navy">{meta.title}</p>
              <p className="font-body text-body-sm text-muted">{meta.desc}</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums whitespace-nowrap shrink-0">
            {filteredCourses.length} Programs Available
          </span>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg perspective-scene">
          {filteredCourses.map((course) => (
            <TiltCard
              key={course.title}
              className="bg-surface rounded-xl border border-outline-variant p-gutter-lg shadow-sm hover:shadow-xl hover:border-primary flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-11 h-11 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      {course.icon}
                    </span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm whitespace-nowrap shrink-0">
                    {course.standards}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-deep-navy mt-1">{course.title}</h3>
                <p className="font-body text-body-sm text-muted">{course.desc}</p>
              </div>
              <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-3">
                <div className="flex items-center justify-between text-label-sm font-label text-deep-navy">
                  <span>Medium: {course.mediums}</span>
                  <span className="text-primary">{meta.label}</span>
                </div>
                <a
                  href="#admission"
                  onClick={() => onEnquireCourse(course.title, meta.formValue)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors"
                >
                  <span>Enquire for {course.title}</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
