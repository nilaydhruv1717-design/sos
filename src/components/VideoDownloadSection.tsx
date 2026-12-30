import { DOWNLOAD_ITEMS, VIDEO_ITEMS, VideoItem } from '../data/sosData';
import { ResilientImage } from './ResilientImage';

interface VideoDownloadSectionProps {
  onOpenVideo: (video: VideoItem) => void;
}

export function VideoDownloadSection({ onOpenVideo }: VideoDownloadSectionProps) {
  return (
    <section id="video-download" className="py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Video Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div>
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Campus Media</span>
            <h2 className="font-headline text-headline-lg text-deep-navy mt-1">Campus Videos &amp; Glimpses</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {VIDEO_ITEMS.map((video) => (
              <button
                key={video.title}
                type="button"
                onClick={() => onOpenVideo(video)}
                className="group text-left rounded-lg overflow-hidden border border-outline-variant bg-surface-alt hover:border-primary transition-colors"
              >
                <div className="relative h-44 overflow-hidden">
                  <ResilientImage
                    src={video.poster}
                    alt={video.alt}
                    fallbackLabel={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <div className="absolute inset-0 bg-deep-navy/40 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-gold-accent text-on-gold-accent flex items-center justify-center shadow-lg">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        play_arrow
                      </span>
                    </span>
                  </div>
                </div>
                <div className="p-gutter-md">
                  <h3 className="font-headline text-title-md text-deep-navy">{video.title}</h3>
                  <p className="font-body text-body-sm text-muted mt-0.5">{video.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Official Downloads & Affiliation */}
        <div id="affiliation" className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div>
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Official Resources</span>
            <h2 className="font-headline text-headline-lg text-deep-navy mt-1">Brochures &amp; Downloads</h2>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {DOWNLOAD_ITEMS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-gutter-md rounded-lg border border-outline-variant bg-surface-alt hover:border-primary flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`material-symbols-outlined ${item.iconColorClass} text-headline-sm shrink-0`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <p className="font-headline text-title-md text-deep-navy">{item.title}</p>
                    <p className="font-body text-body-sm text-muted">{item.subtitle}</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
                  download
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
