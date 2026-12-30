import { BRANCH_CONTACTS } from '../data/sosData';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  onOpenWhatsAppDemo: () => void;
}

export function ContactSection({ onOpenWhatsAppDemo }: ContactSectionProps) {
  return (
    <section id="contact" className="py-section-lg bg-surface-alt border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">Visit Our Campuses</span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy mt-2">
            Contact &amp; Branch Locations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {BRANCH_CONTACTS.map((branch) => (
            <article
              key={branch.name}
              className="bg-surface rounded-xl border border-outline-variant shadow-md overflow-hidden flex flex-col"
            >
              <ResilientImage
                src={branch.img}
                alt={branch.alt}
                fallbackLabel={branch.name}
                className="w-full h-52 object-cover"
              />
              <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-headline-sm text-deep-navy">{branch.name}</h3>
                  <p className="font-body text-body-md text-muted flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary shrink-0 mt-0.5" aria-hidden="true">
                      location_on
                    </span>
                    <span>{branch.address}</span>
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-body-sm font-medium text-deep-navy tabular-nums">
                    {branch.phones.map((phone, i) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="hover:text-primary inline-flex items-center gap-1"
                      >
                        {i === 0 && (
                          <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                            call
                          </span>
                        )}
                        {phone.label}
                      </a>
                    ))}
                  </div>
                  <a
                    href={`mailto:${branch.email}`}
                    className="inline-flex items-center gap-2 text-body-sm text-primary hover:underline"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      mail
                    </span>
                    <span>{branch.email}</span>
                  </a>
                </div>

                <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap gap-2">
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      directions
                    </span>
                    <span>Get Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={onOpenWhatsAppDemo}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline bg-surface text-deep-navy font-label text-label-md hover:border-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md text-success" aria-hidden="true">
                      chat
                    </span>
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
