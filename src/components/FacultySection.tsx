import { useState } from 'react';
import { FACULTY_DATA, FACULTY_SUBJECTS, FacultyMember } from '../data/sosData';
import { useItemsPerPage } from '../hooks/useItemsPerPage';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

interface FacultySectionProps {
  onViewProfile: (faculty: FacultyMember) => void;
}

export function FacultySection({ onViewProfile }: FacultySectionProps) {
  const [subject, setSubject] = useState('All');
  const [page, setPage] = useState(0);
  const perPage = useItemsPerPage();

  const filtered = subject === 'All' ? FACULTY_DATA : FACULTY_DATA.filter((f) => f.subject === subject);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = page % totalPages;
  const visible = filtered.slice(safePage * perPage, safePage * perPage + perPage);

  const handleSelectSubject = (subj: string) => {
    setSubject(subj);
    setPage(0);
  };

  return (
    <section id="faculty" className="py-section-lg bg-surface-alt">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-lg">
          <div>
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Academic Leadership</span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy mt-2">
              Our Experienced Team
            </h2>
            <p className="font-body text-body-md text-muted mt-1">
              Meet the Dedicated Educators Behind Our Academic Excellence.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous faculty"
              onClick={() => setPage((safePage - 1 + totalPages) % totalPages)}
              className="w-10 h-10 rounded-full border border-outline-variant bg-surface text-deep-navy hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              aria-label="Next faculty"
              onClick={() => setPage((safePage + 1) % totalPages)}
              className="w-10 h-10 rounded-full border border-outline-variant bg-surface text-deep-navy hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {/* Subject Filters */}
        <div
          className="flex flex-wrap items-center gap-2 mb-gutter-xl"
          role="tablist"
          aria-label="Filter faculty by subject"
        >
          {FACULTY_SUBJECTS.map((subj) => (
            <button
              key={subj}
              type="button"
              role="tab"
              aria-selected={subject === subj}
              onClick={() => handleSelectSubject(subj)}
              className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                subject === subj
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface text-deep-navy border border-outline-variant hover:border-primary'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>

        {/* Carousel Track */}
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg transition-transform duration-surface-enter">
            {visible.map((faculty) => (
              <TiltCard
                key={faculty.name}
                className="group bg-surface rounded-xl border border-outline-variant shadow-sm hover:shadow-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-64 overflow-hidden bg-surface-container">
                    <ResilientImage
                      src={faculty.img}
                      alt={faculty.name}
                      fallbackLabel={faculty.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-1">
                    <span className="self-start px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      {faculty.subject}
                    </span>
                    <h3 className="font-headline text-headline-sm text-deep-navy mt-1">{faculty.name}</h3>
                    <p className="font-body text-body-sm text-muted">{faculty.qual}</p>
                  </div>
                </div>
                <div className="px-gutter-lg pb-gutter-lg">
                  <button
                    type="button"
                    onClick={() => onViewProfile(faculty)}
                    className="w-full py-2 rounded border border-outline-variant text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    View Profile
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-gutter-lg">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i)}
              aria-label={`Faculty page ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === safePage ? 'w-6 bg-primary' : 'w-2 bg-outline'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
