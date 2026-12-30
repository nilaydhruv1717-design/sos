import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicsSection } from './components/AcademicsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AdmissionSection } from './components/AdmissionSection';
import { CampusTourSection } from './components/CampusTourSection';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { FacultySection } from './components/FacultySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { InfrastructureSection } from './components/InfrastructureSection';
import {
  DetailModal,
  DetailModalContent,
  LightboxModal,
  MobileDrawer,
  WhatsAppDemoModal,
} from './components/Modals';
import { PublicationsSection } from './components/PublicationsSection';
import { VideoDownloadSection } from './components/VideoDownloadSection';
import { WhySosSection } from './components/WhySosSection';
import { BranchKey, InfraItem } from './data/sosData';

const SPY_SECTION_IDS = ['home', 'courses', 'admission', 'academics', 'infrastructure', 'affiliation', 'video-download'];

export default function App() {
  const [activeNav, setActiveNav] = useState('#home');
  const [selectedBranch, setSelectedBranch] = useState<BranchKey>('khambhala');
  const [infraCategory, setInfraCategory] = useState('All');
  const [admissionBranch, setAdmissionBranch] = useState('');
  const [admissionCourse, setAdmissionCourse] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [detailModal, setDetailModal] = useState<DetailModalContent>(null);
  const [lightboxState, setLightboxState] = useState<{ items: InfraItem[]; index: number | null }>({
    items: [],
    index: null,
  });
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    SPY_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleEnquireCourse = (courseTitle: string, branchFormValue: string) => {
    setAdmissionBranch(branchFormValue);
    if (courseTitle.includes('NEET')) setAdmissionCourse('NEET Preparation');
    else if (courseTitle.includes('JEE')) setAdmissionCourse('JEE Preparation');
    else if (courseTitle.includes('GUJCET')) setAdmissionCourse('GUJCET Preparation');
    else if (courseTitle.includes('Higher')) setAdmissionCourse('Higher Secondary Science');
    else setAdmissionCourse('Kindergarten / Primary / Secondary');
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-surface text-on-surface">
      <Header
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onSelectBranch={setSelectedBranch}
        onFilterInfra={setInfraCategory}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSlider />
        <AboutSection />
        <AchievementsSection />
        <CoursesSection
          selectedBranch={selectedBranch}
          onSelectBranch={setSelectedBranch}
          onEnquireCourse={handleEnquireCourse}
        />
        <WhySosSection />
        <FacultySection onViewProfile={(data) => setDetailModal({ type: 'faculty', data })} />
        <PublicationsSection onViewBook={(data) => setDetailModal({ type: 'book', data })} />
        <InfrastructureSection
          activeCategory={infraCategory}
          onSelectCategory={setInfraCategory}
          onOpenLightbox={(items, index) => setLightboxState({ items, index })}
        />
        <CampusTourSection />
        <AcademicsSection />
        <AdmissionSection
          branchValue={admissionBranch}
          courseValue={admissionCourse}
          onBranchChange={setAdmissionBranch}
          onCourseChange={setAdmissionCourse}
          onOpenWhatsAppDemo={() => setWhatsappOpen(true)}
        />
        <VideoDownloadSection onOpenVideo={(data) => setDetailModal({ type: 'video', data })} />
        <ContactSection onOpenWhatsAppDemo={() => setWhatsappOpen(true)} />
      </main>

      <Footer />

      {/* Modals & Drawers */}
      <MobileDrawer open={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />
      <DetailModal content={detailModal} onClose={() => setDetailModal(null)} />
      <LightboxModal
        items={lightboxState.items}
        index={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(index) => setLightboxState((prev) => ({ ...prev, index }))}
      />
      <WhatsAppDemoModal open={whatsappOpen} onClose={() => setWhatsappOpen(false)} />

      {/* Floating WhatsApp Demo Button */}
      <button
        type="button"
        onClick={() => setWhatsappOpen(true)}
        aria-label="Chat on WhatsApp (Demo)"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-success text-on-primary font-label text-label-md shadow-xl hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chat
        </span>
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </button>
    </div>
  );
}
