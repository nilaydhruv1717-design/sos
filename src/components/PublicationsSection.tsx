import { useEffect, useState } from 'react';
import { PUBLICATION_SUBJECTS, PUBLICATIONS_DATA, PublicationItem } from '../data/sosData';
import { useItemsPerPage } from '../hooks/useItemsPerPage';
import { ResilientImage } from './ResilientImage';

interface PublicationsSectionProps {
  onViewBook: (book: PublicationItem) => void;
}

export function PublicationsSection({ onViewBook }: PublicationsSectionProps) {
  const [subject, setSubject] = useState('All');
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplayReset, setAutoplayReset] = useState(0);
  const perPage = useItemsPerPage();

  const filtered = subject === 'All' ? PUBLICATIONS_DATA : PUBLICATIONS_DATA.filter((p) => p.subject === subject);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = page % totalPages;
  const visible = filtered.slice(safePage * perPage, safePage * perPage + perPage);

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const timer = setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, totalPages, autoplayReset]);

  const handleSelectSubject = (subj: string) => {
    setSubject(subj);
    setPage(0);
    setAutoplayReset((n) => n + 1);
  };

  const handleGoPage = (next: number) => {
    setPage(((next % totalPages) + totalPages) % totalPages);
    setAutoplayReset((n) => n + 1);
  };

  return (
    <section id="publications" className="py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-lg">
          <div>
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              In-House Study Material
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy mt-2">
              Our Publications
            </h2>
            <p className="font-body text-body-md text-muted mt-1">
              Quality Learning Resources Designed to Build Strong Academic Foundations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous publications"
              onClick={() => handleGoPage(safePage - 1)}
              className="w-10 h-10 rounded-full border border-outline-variant bg-surface text-deep-navy hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              aria-label="Next publications"
              onClick={() => handleGoPage(safePage + 1)}
              className="w-10 h-10 rounded-full border border-outline-variant bg-surface text-deep-navy hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {/* Publication Filters */}
        <div
          className="flex flex-wrap items-center gap-2 mb-gutter-xl"
          role="tablist"
          aria-label="Filter publications by subject"
        >
          {PUBLICATION_SUBJECTS.map((subj) => (
            <button
              key={subj.key}
              type="button"
              role="tab"
              aria-selected={subject === subj.key}
              onClick={() => handleSelectSubject(subj.key)}
              className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                subject === subj.key
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-alt text-deep-navy border border-outline-variant hover:border-primary'
              }`}
            >
              {subj.label}
            </button>
          ))}
        </div>

        {/* 3D Book Carousel */}
        <div
          className="overflow-hidden py-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {visible.map((book) => (
              <article
                key={book.title}
                className="book-card bg-surface-alt rounded-xl border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="book-3d-wrap flex justify-center py-2 h-64">
                  <ResilientImage
                    src={book.img}
                    alt={book.title}
                    fallbackLabel={book.title}
                    className="book-3d h-full w-auto max-w-full object-contain rounded bg-surface"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                      {book.subject}
                    </span>
                    {book.isNew && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                        New Edition
                      </span>
                    )}
                  </div>
                  <h3 className="font-headline text-title-md text-deep-navy">{book.title}</h3>
                  <button
                    type="button"
                    onClick={() => onViewBook(book)}
                    className="mt-1 w-full py-2 rounded bg-surface border border-outline-variant text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-gutter-lg">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleGoPage(i)}
              aria-label={`Publication page ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === safePage ? 'w-6 bg-primary' : 'w-2 bg-outline'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
