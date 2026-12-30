import { SOS_LOGO_URL } from '../data/sosData';

export function Footer() {
  return (
    <footer className="bg-deep-navy text-on-deep-navy pt-section-sm pb-24">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-on-deep-navy/15">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-surface inline-flex p-2 rounded self-start">
              <img
                src={SOS_LOGO_URL}
                alt="The School of Science (SOS) Logo"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="font-body text-body-sm text-on-deep-navy/80 max-w-md">
              We provide quality education through highly qualified subject-expert teachers with personal attention to
              every student since 2006.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <h3 className="font-headline text-title-md text-gold-accent mb-1">Quick Links</h3>
            <a href="#home" className="text-body-sm text-on-deep-navy/80 hover:text-gold-accent">
              Home
            </a>
            <a href="#courses" className="text-body-sm text-on-deep-navy/80 hover:text-gold-accent">
              Our Course
            </a>
            <a href="#faculty" className="text-body-sm text-on-deep-navy/80 hover:text-gold-accent">
              Our Experienced Team
            </a>
            <a href="#publications" className="text-body-sm text-on-deep-navy/80 hover:text-gold-accent">
              Our Publications
            </a>
            <a href="#admission" className="text-body-sm text-on-deep-navy/80 hover:text-gold-accent">
              Admission Enquiry
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="font-headline text-title-md text-gold-accent mb-1">Campuses</h3>
            <p className="text-body-sm text-on-deep-navy/80">
              Rajkot City: Behind K.K.V. Hall, Kalawad Road, Rajkot – 360005
            </p>
            <p className="text-body-sm text-on-deep-navy/80">
              Khambhala: Jamnagar Road, Near Nyara Village, Khambhala
            </p>
            <p className="text-body-sm text-on-deep-navy/80 tabular-nums">Email: sosrajkot@gmail.com</p>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-wrap items-center justify-between gap-4 text-body-sm text-on-deep-navy/70">
          <p>© 2026 The School of Science (SOS), Rajkot. All Rights Reserved.</p>
          <p>Redesign Proposal • State Board • NEET • JEE • GUJCET</p>
        </div>
      </div>
    </footer>
  );
}
