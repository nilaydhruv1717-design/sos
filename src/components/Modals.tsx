import { useEffect } from 'react';
import { FacultyMember, InfraItem, PublicationItem, VideoItem } from '../data/sosData';
import { ResilientImage } from './ResilientImage';

export type DetailModalContent =
  | { type: 'faculty'; data: FacultyMember }
  | { type: 'book'; data: PublicationItem }
  | { type: 'video'; data: VideoItem }
  | null;

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-navy/60 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-drawer-in h-full w-80 max-w-full bg-surface text-on-surface shadow-2xl flex flex-col overflow-y-auto">
        <header className="flex items-center justify-between p-gutter-lg border-b border-outline-variant">
          <h2 id="mobile-drawer-title" className="font-headline text-headline-sm text-deep-navy">
            Navigation
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-muted hover:bg-surface-container hover:text-deep-navy"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>
        <nav className="p-gutter-lg flex flex-col gap-1">
          <a href="#home" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Home
          </a>
          <a href="#courses" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Our Course
          </a>
          <a href="#admission" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Admission
          </a>
          <a href="#academics" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Academics
          </a>
          <a href="#faculty" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Our Experienced Team
          </a>
          <a href="#publications" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Our Publications
          </a>
          <a href="#infrastructure" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Infrastructure
          </a>
          <a href="#campus-tour" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-primary hover:bg-surface-container">
            Explore Campus in 3D
          </a>
          <a href="#video-download" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Video &amp; Download
          </a>
          <a href="#contact" onClick={onClose} className="px-3 py-2.5 rounded font-label text-label-lg text-deep-navy hover:bg-surface-container">
            Contact Us
          </a>
          <a
            href="#admission"
            onClick={onClose}
            className="mt-4 text-center px-4 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-deep-navy transition-colors"
          >
            Admission Enquiry
          </a>
        </nav>
      </div>
    </div>
  );
}

interface DetailModalProps {
  content: DetailModalContent;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!content) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [content, onClose]);

  if (!content) return null;

  let title = '';
  let subtitle = '';

  if (content.type === 'faculty') {
    title = content.data.name;
    subtitle = `${content.data.subject} • ${content.data.qual}`;
  } else if (content.type === 'book') {
    title = content.data.title;
    subtitle = `SOS Official Publication • ${content.data.subject} • ${content.data.volume}`;
  } else if (content.type === 'video') {
    title = content.data.title;
    subtitle = 'The School of Science (SOS) Media Showcase';
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-navy/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in rounded-xl bg-surface text-on-surface border border-outline-variant shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline-variant">
          <div>
            <h2 id="detail-modal-title" className="font-headline text-headline-sm text-deep-navy">
              {title}
            </h2>
            <p className="font-body text-body-sm text-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-muted hover:bg-surface-container hover:text-deep-navy shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg">
          {content.type === 'faculty' && (
            <div className="flex flex-col sm:flex-row gap-gutter-lg items-start">
              <div className="w-36 h-44 rounded-lg border border-outline-variant bg-surface-alt overflow-hidden shrink-0">
                <ResilientImage
                  src={content.data.img}
                  alt={content.data.name}
                  fallbackLabel={content.data.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                    {content.data.subject}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    {content.data.qual}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface">{content.data.bio}</p>
                <p className="font-label text-label-sm text-primary">The School of Science (SOS), Rajkot</p>
              </div>
            </div>
          )}

          {content.type === 'book' && (
            <div className="flex flex-col sm:flex-row gap-gutter-lg items-center sm:items-start">
              <div className="w-44 h-60 rounded-lg border border-outline-variant bg-surface-alt p-2 flex items-center justify-center shrink-0 shadow-md">
                <ResilientImage
                  src={content.data.img}
                  alt={content.data.title}
                  fallbackLabel={content.data.title}
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    {content.data.subject}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-deep-navy font-label text-label-sm">
                    {content.data.volume}
                  </span>
                  {content.data.isNew && (
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      New Edition
                    </span>
                  )}
                </div>
                <p className="font-body text-body-md text-on-surface">{content.data.desc}</p>
                <p className="font-body text-body-sm text-muted">
                  Prepared exclusively by The School of Science faculty for enrolled State Board, NEET, JEE, and GUJCET
                  students.
                </p>
                <a
                  href="https://www.sosrajkot.com/Website/publication"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-1.5 text-primary font-label text-label-md hover:underline pt-1"
                >
                  <span>View on Official Portal</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
          )}

          {content.type === 'video' && (
            <div className="flex flex-col gap-gutter-md">
              <div className="h-64 rounded-lg overflow-hidden border border-outline-variant">
                <ResilientImage
                  src={content.data.poster}
                  alt={content.data.title}
                  fallbackLabel={content.data.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-body text-body-md text-on-surface">{content.data.desc}</p>
              <a
                href="https://www.sosrajkot.com/Website/video"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-label text-label-md hover:underline"
              >
                <span>Open Official SOS Video Gallery</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          )}
        </div>

        <footer className="p-gutter-lg pt-gutter-md border-t border-outline-variant flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-outline text-deep-navy font-label text-label-lg hover:bg-surface-alt"
          >
            Close
          </button>
          <a
            href="#admission"
            onClick={onClose}
            className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-deep-navy"
          >
            Admission Enquiry
          </a>
        </footer>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  items: InfraItem[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({ items, index, onClose, onChangeIndex }: LightboxModalProps) {
  useEffect(() => {
    if (index === null || items.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onClose, onChangeIndex]);

  if (index === null || !items[index]) return null;
  const item = items[index];

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-navy/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Infrastructure Image Lightbox"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in rounded-xl bg-deep-navy text-on-deep-navy border border-on-deep-navy/20 shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-gutter-md border-b border-on-deep-navy/15">
          <div>
            <p className="font-label text-label-sm text-gold-accent uppercase">{item.cat}</p>
            <h3 className="font-headline text-title-md text-on-deep-navy">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="w-9 h-9 rounded-full bg-on-deep-navy/10 hover:bg-on-deep-navy/20 flex items-center justify-center"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="relative bg-deep-navy flex items-center justify-center p-4 min-h-[300px]">
          <ResilientImage
            src={item.img}
            alt={item.title}
            fallbackLabel={item.title}
            className="max-h-[68vh] w-auto max-w-full object-contain rounded"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-navy/80 border border-on-deep-navy/30 text-on-deep-navy hover:bg-primary flex items-center justify-center"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => onChangeIndex((index + 1) % items.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-navy/80 border border-on-deep-navy/30 text-on-deep-navy hover:bg-primary flex items-center justify-center"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface WhatsAppDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function WhatsAppDemoModal({ open, onClose }: WhatsAppDemoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-navy/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-demo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in rounded-xl bg-surface text-on-surface border border-outline-variant shadow-2xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                chat
              </span>
            </span>
            <div>
              <h2 id="whatsapp-demo-title" className="font-headline text-headline-sm text-deep-navy">
                WhatsApp Preview Notice
              </h2>
              <p className="font-label text-label-sm text-muted">Demo Mode</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-muted hover:bg-surface-container hover:text-deep-navy"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <p className="font-body text-body-md text-on-surface bg-surface-alt border border-outline-variant rounded-lg p-gutter-md">
          WhatsApp functionality will be activated after the website is officially purchased.
        </p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-deep-navy transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
