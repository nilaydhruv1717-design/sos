import { INFRA_CATEGORIES, INFRA_DATA, InfraItem } from '../data/sosData';
import { ResilientImage } from './ResilientImage';

interface InfrastructureSectionProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenLightbox: (list: InfraItem[], index: number) => void;
}

export function InfrastructureSection({
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
}: InfrastructureSectionProps) {
  const filtered = activeCategory === 'All' ? INFRA_DATA : INFRA_DATA.filter((item) => item.cat === activeCategory);

  return (
    <section id="infrastructure" className="py-section-lg bg-surface-alt">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Campus Facilities</span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy mt-2">
              Infrastructure &amp; Learning Spaces
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <p className="font-body text-body-sm text-muted max-w-md">
              Click any photograph to open the full-screen campus gallery lightbox.
            </p>
            <a
              href="#campus-tour"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors shrink-0 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                view_in_ar
              </span>
              <span>Explore Campus in 3D</span>
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-gutter-xl">
          {INFRA_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === cat.key
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface text-deep-navy border border-outline-variant hover:border-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {filtered.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onOpenLightbox(filtered, idx)}
              className={`group relative rounded-xl overflow-hidden border border-outline-variant bg-surface shadow-sm hover:shadow-xl transition-shadow ${
                activeCategory === 'All' ? item.span : ''
              } min-h-[220px] text-left`}
            >
              <ResilientImage
                src={item.img}
                alt={item.title}
                fallbackLabel={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/95 via-deep-navy/60 to-transparent flex flex-col justify-end p-gutter-md gap-1">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-gold-accent text-on-gold-accent font-label text-label-sm">
                  {item.cat}
                </span>
                <h3 className="font-headline text-title-md text-on-deep-navy text-balance">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
