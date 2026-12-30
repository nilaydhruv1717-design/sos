export type BranchKey = 'khambhala' | 'rajkot';

export interface HeroSlide {
  src: string;
  alt: string;
  fallbackLabel: string;
}

export interface AchievementStat {
  icon: string;
  category: string;
  target: number;
  description: string;
}

export interface CourseItem {
  title: string;
  branches: BranchKey[];
  standards: string;
  mediums: string;
  icon: string;
  desc: string;
}

export interface WhyItem {
  icon: string;
  iconColorClass: string;
  title: string;
  desc: string;
  highlight?: boolean;
}

export interface FacultyMember {
  name: string;
  subject: string;
  qual: string;
  img: string;
  bio: string;
}

export interface PublicationItem {
  title: string;
  subject: string;
  volume: string;
  isNew: boolean;
  img: string;
  desc: string;
}

export interface InfraItem {
  cat: string;
  title: string;
  img: string;
  span: string;
}

export interface TourHotspot {
  x: number;
  y: number;
  label: string;
  detail: string;
}

export interface TourLocation {
  id: string;
  badge: string;
  title: string;
  img: string;
  desc: string;
  hotspots: TourHotspot[];
}

export interface VideoItem {
  title: string;
  subtitle: string;
  poster: string;
  alt: string;
  desc: string;
}

export interface DownloadItem {
  title: string;
  subtitle: string;
  url: string;
  icon: string;
  iconColorClass: string;
}

export interface BranchContact {
  name: string;
  img: string;
  alt: string;
  address: string;
  phones: { label: string; href: string }[];
  email: string;
  mapsUrl: string;
}

export const SOS_LOGO_URL = '/images/sos-logo.png';

export const HERO_CAMPUS_IMG = '/images/hero-campus.jpg';

export const ONLINE_EXAM_LAB_IMG = '/images/online-exam-lab.jpg';

export const ABOUT_IMAGES = {
  main: '/images/about-1.jpg',
  left: '/images/about-2.jpg',
  right: '/images/about-3.jpg',
};

export const WHY_CAMPUS_IMG = '/images/why-campus.jpg';

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: HERO_CAMPUS_IMG,
    alt: 'The School of Science (SOS) Main Campus Building',
    fallbackLabel: 'SOS Main Campus Building',
  },
  {
    src: '/images/infra-classroom.jpg',
    alt: 'SOS Interactive Classroom Learning Environment',
    fallbackLabel: 'SOS Interactive Classroom',
  },
  {
    src: '/images/infra-computerlab.jpg',
    alt: 'SOS NTA-Format Online Exam Computer Laboratory',
    fallbackLabel: 'SOS Online Exam Computer Lab',
  },
  {
    src: '/images/infra-sciencelab.jpg',
    alt: 'SOS Physics, Chemistry and Biology Laboratories',
    fallbackLabel: 'SOS Science Laboratories',
  },
  {
    src: '/images/hero-teaching.jpg',
    alt: 'SOS Faculty Teaching and Personal Guidance',
    fallbackLabel: 'SOS Faculty Teaching',
  },
  {
    src: '/images/infra-smartroom.jpg',
    alt: 'SOS Smart Digital Classroom',
    fallbackLabel: 'SOS Smart Digital Classroom',
  },
  {
    src: '/images/infra-library.jpg',
    alt: 'SOS Competitive Reference Library',
    fallbackLabel: 'SOS Competitive Library',
  },
  {
    src: '/images/infra-sports.jpg',
    alt: 'SOS 3-Acre Sports and Athletics Ground',
    fallbackLabel: 'SOS Sports Ground',
  },
  {
    src: '/images/hero-activities.jpg',
    alt: 'SOS Campus Activities and Student Development',
    fallbackLabel: 'SOS Campus Activities',
  },
];

export const ACHIEVEMENTS_DATA: AchievementStat[] = [
  {
    icon: 'medical_services',
    category: 'MBBS & Medical',
    target: 804,
    description: 'Students secured admission in Medical colleges',
  },
  {
    icon: 'engineering',
    category: 'IIT / NIT / State Engg.',
    target: 4739,
    description: 'Students secured admission in Engineering',
  },
  {
    icon: 'biotech',
    category: 'Dental, Ayurvedic, Homeopathic',
    target: 879,
    description: 'Students secured admission in Paramedical streams',
  },
];

export const COURSES_DATA: CourseItem[] = [
  {
    title: 'Kindergarten',
    branches: ['khambhala'],
    standards: 'Jr. KG & Sr. KG',
    mediums: 'English & Gujarati',
    icon: 'child_care',
    desc: 'Foundational early-learning environment nurturing curiosity, language, and joyful discovery.',
  },
  {
    title: 'Primary School',
    branches: ['khambhala'],
    standards: 'Std. 1 to 5',
    mediums: 'English & Gujarati',
    icon: 'menu_book',
    desc: 'Strong literacy, numeracy, and conceptual science foundations with caring personal attention.',
  },
  {
    title: 'Secondary School',
    branches: ['khambhala'],
    standards: 'Std. 6 to 10',
    mediums: 'English & Gujarati',
    icon: 'auto_stories',
    desc: 'Rigorous GSEB board preparation paired with early analytical thinking for future Science streams.',
  },
  {
    title: 'Higher Secondary Science',
    branches: ['khambhala', 'rajkot'],
    standards: 'Std. 11 & 12 Science',
    mediums: 'English & Gujarati',
    icon: 'biotech',
    desc: 'Core Physics, Chemistry, Biology, and Mathematics led by senior subject-expert owners.',
  },
  {
    title: 'NEET Preparation',
    branches: ['khambhala', 'rajkot'],
    standards: 'Std. 11 & 12 Medical Stream',
    mediums: 'English & Gujarati',
    icon: 'medical_services',
    desc: 'NCERT-anchored Biology, Physics, and Chemistry mastery with weekly MCQ drills and medical counseling.',
  },
  {
    title: 'JEE Preparation',
    branches: ['khambhala', 'rajkot'],
    standards: 'Std. 11 & 12 Engg. Stream',
    mediums: 'English & Gujarati',
    icon: 'architecture',
    desc: 'Problem-solving depth for JEE Main & Advanced with NTA-format computer-based test simulations.',
  },
  {
    title: 'GUJCET Preparation',
    branches: ['khambhala', 'rajkot'],
    standards: 'Std. 12 Science',
    mediums: 'English & Gujarati',
    icon: 'fact_check',
    desc: 'High-speed objective practice, state board alignment, and 5-round Mega Tests for top percentiles.',
  },
];

export const BRANCH_META: Record<BranchKey, { title: string; desc: string; label: string; formValue: string }> = {
  khambhala: {
    title: 'Khambhala Campus — Full K-12 & Competitive Science Wing',
    desc: 'Jamnagar Road, Near Nyara Village, Khambhala • 6-Acre Campus with Hostel',
    label: 'Khambhala',
    formValue: 'Khambhala Branch',
  },
  rajkot: {
    title: 'Rajkot City Campus — Higher Secondary Science & Competitive Wing',
    desc: 'Behind K.K.V. Hall, Kalawad Road, Rajkot – 360005 • Dedicated Science & Exam Labs',
    label: 'Rajkot City',
    formValue: 'Rajkot City Branch',
  },
};

export const WHY_SOS_DATA: WhyItem[] = [
  {
    icon: 'co_present',
    iconColorClass: 'text-primary',
    title: 'Experienced Faculty',
    desc: '30+ M.Sc., B.Ed., M.Phil., and Ph.D. educators who lead both teaching and school management.',
  },
  {
    icon: 'person_raised_hand',
    iconColorClass: 'text-primary',
    title: 'Personal Attention',
    desc: 'Individual doubt-solving and continuous mentoring tailored to each student’s weak topics.',
  },
  {
    icon: 'emoji_events',
    iconColorClass: 'text-gold-accent',
    title: 'Academic Excellence',
    desc: 'Consistent landmark outcomes in GSEB State Board, NEET, JEE Main, and GUJCET.',
  },
  {
    icon: 'target',
    iconColorClass: 'text-primary',
    title: 'Competitive Exam Prep',
    desc: 'Integrated NEET, JEE, and GUJCET coaching aligned with Board fundamentals.',
  },
  {
    icon: 'domain',
    iconColorClass: 'text-primary',
    title: 'Modern Infrastructure',
    desc: '6-acre campus with fire-safe buildings, 3-acre sports ground, and hygienic hostel.',
  },
  {
    icon: 'cast_for_education',
    iconColorClass: 'text-primary',
    title: 'Smart Classrooms',
    desc: 'Interactive digital boards and ventilated 500 sq. ft. classrooms with natural lighting.',
  },
  {
    icon: 'science',
    iconColorClass: 'text-primary',
    title: 'Science Laboratories',
    desc: 'Dedicated Physics, Chemistry, and Biology labs equipped for hands-on practical investigations.',
  },
  {
    icon: 'quiz',
    iconColorClass: 'text-primary',
    title: 'Online Examination',
    desc: '4 computer labs running NTA-format MCQ tests with instant step-by-step solutions.',
  },
  {
    icon: 'diversity_3',
    iconColorClass: 'text-primary',
    title: 'Holistic Student Development',
    desc: 'Balanced focus on athletics across a 3-acre playground, art, music, dance, and disciplined residential life.',
    highlight: true,
  },
];

export const FACULTY_SUBJECTS = ['All', 'Physics', 'Chemistry', 'Biology', 'Maths', 'English', 'Management'];

export const FACULTY_DATA: FacultyMember[] = [
  {
    name: 'Prof. Bharat Paneliya',
    subject: 'Physics',
    qual: 'M.Sc.',
    img: '/images/faculty-bharat.jpg',
    bio: 'Senior Physics faculty and institutional leader specializing in conceptual mechanics, electromagnetism, and JEE/NEET problem-solving.',
  },
  {
    name: 'Dr. Ketan Bhalodia',
    subject: 'Biology',
    qual: 'M.Sc., B.Ed., M.Phil., Ph.D., C.C.I.T.R.',
    img: '/images/faculty-ketan.jpg',
    bio: 'Doctorate in Biology guiding medical aspirants toward top NEET scores with NCERT mastery and clinical clarity.',
  },
  {
    name: 'Mr. Dharmesh Patel',
    subject: 'English',
    qual: 'B.A.',
    img: '/images/faculty-dharmesh.jpg',
    bio: 'Dedicated English educator building strong communication, comprehension, and board examination writing skills.',
  },
  {
    name: 'Mr. Garala',
    subject: 'Maths',
    qual: 'M.Sc., B.Ed.',
    img: '/images/faculty-garala.jpg',
    bio: 'Mathematics specialist focused on calculus, algebra, and high-speed analytical techniques for JEE and GUJCET.',
  },
  {
    name: 'Mr. Punit Vyas',
    subject: 'Physics',
    qual: 'M.Sc., B.Ed.',
    img: '/images/faculty-punit.jpg',
    bio: 'Experienced Physics mentor known for clear visual explanations and structured doubt-resolution sessions.',
  },
  {
    name: 'Dr. Vishal Narodiya',
    subject: 'Chemistry',
    qual: 'M.Sc., B.Ed., Ph.D.',
    img: '/images/faculty-vishal.jpg',
    bio: 'Ph.D. Chemistry educator simplifying organic reaction mechanisms and physical chemistry numericals.',
  },
  {
    name: 'Mr. Shatrughan Sinhar',
    subject: 'Chemistry',
    qual: 'B.E. Chemical, M.B.A., B.Ed.',
    img: '/images/faculty-shatrughan.jpg',
    bio: 'Chemical Engineering and Education specialist teaching Std. 11–12 English Medium Chemistry.',
  },
  {
    name: 'Mr. Vipul Paneliya',
    subject: 'Management',
    qual: 'B.B.A.',
    img: '/images/faculty-vipul.jpg',
    bio: 'Campus operations and student welfare coordinator ensuring smooth academic scheduling and parent communication.',
  },
];

export const PUBLICATION_SUBJECTS = [
  { key: 'All', label: 'All Subjects' },
  { key: 'Chemistry', label: 'Chemistry' },
  { key: 'Physics', label: 'Physics' },
  { key: 'Biology', label: 'Biology' },
  { key: 'Mathematics', label: 'Mathematics' },
];

export const PUBLICATIONS_DATA: PublicationItem[] = [
  {
    title: 'Chemistry Vol-1 (New)',
    subject: 'Chemistry',
    volume: 'Volume 1',
    isNew: true,
    img: '/images/book-chem-1.jpg',
    desc: 'Std. 11–12 Chemistry Volume 1 covering foundational physical & inorganic concepts with solved MCQs.',
  },
  {
    title: 'Chemistry Vol-2 (New)',
    subject: 'Chemistry',
    volume: 'Volume 2',
    isNew: true,
    img: '/images/book-chem-2.jpg',
    desc: 'Std. 11–12 Chemistry Volume 2 with board & NEET/JEE practice banks.',
  },
  {
    title: 'Chemistry Vol-3 (New)',
    subject: 'Chemistry',
    volume: 'Volume 3',
    isNew: true,
    img: '/images/book-chem-3.jpg',
    desc: 'Std. 12 Chemistry Volume 3 focusing on organic mechanisms and electrochemistry.',
  },
  {
    title: 'Chemistry Vol-4 (New)',
    subject: 'Chemistry',
    volume: 'Volume 4',
    isNew: true,
    img: '/images/book-chem-4.jpg',
    desc: 'Std. 12 Chemistry Volume 4 for advanced competitive revision.',
  },
  {
    title: 'Physics Vol-1 (New)',
    subject: 'Physics',
    volume: 'Volume 1',
    isNew: true,
    img: '/images/book-phy-1.jpg',
    desc: 'Mechanics, motion, and foundational physics theory authored by SOS Physics faculty.',
  },
  {
    title: 'Physics Vol-2 (New)',
    subject: 'Physics',
    volume: 'Volume 2',
    isNew: true,
    img: '/images/book-phy-2.jpg',
    desc: 'Thermodynamics, waves, and oscillations with graded numerical exercises.',
  },
  {
    title: 'Physics Vol-3 (New)',
    subject: 'Physics',
    volume: 'Volume 3',
    isNew: true,
    img: '/images/book-phy-3.jpg',
    desc: 'Electrostatics, current electricity, and magnetism for Board, NEET & JEE.',
  },
  {
    title: 'Physics Vol-4 (New)',
    subject: 'Physics',
    volume: 'Volume 4',
    isNew: true,
    img: '/images/book-phy-4.jpg',
    desc: 'Optics, modern physics, and semiconductor electronics.',
  },
  {
    title: 'Biology Vol-1 (New)',
    subject: 'Biology',
    volume: 'Volume 1',
    isNew: true,
    img: '/images/book-bio-1.jpg',
    desc: 'Botany and cell biology aligned line-by-line with NCERT for NEET.',
  },
  {
    title: 'Biology Vol-2 (New)',
    subject: 'Biology',
    volume: 'Volume 2',
    isNew: true,
    img: '/images/book-bio-2.jpg',
    desc: 'Human physiology and structural organization with high-yield diagrams.',
  },
  {
    title: 'Biology Vol-3 (New)',
    subject: 'Biology',
    volume: 'Volume 3',
    isNew: true,
    img: '/images/book-bio-3.jpg',
    desc: 'Genetics, biotechnology, and molecular inheritance.',
  },
  {
    title: 'Biology Vol-4 (New)',
    subject: 'Biology',
    volume: 'Volume 4',
    isNew: true,
    img: '/images/book-bio-4.jpg',
    desc: 'Ecology, reproduction, and comprehensive NEET mock question banks.',
  },
  {
    title: 'Mathematics Vol-1 (New)',
    subject: 'Mathematics',
    volume: 'Volume 1',
    isNew: true,
    img: '/images/book-math-1.jpg',
    desc: 'Algebra, trigonometry, and coordinate geometry for JEE & GUJCET.',
  },
  {
    title: 'Mathematics Vol-2 (New)',
    subject: 'Mathematics',
    volume: 'Volume 2',
    isNew: true,
    img: '/images/book-math-2.jpg',
    desc: 'Differential calculus and conic sections with shortcut methods.',
  },
  {
    title: 'Mathematics Vol-3 (New)',
    subject: 'Mathematics',
    volume: 'Volume 3',
    isNew: true,
    img: '/images/book-math-3.jpg',
    desc: 'Integral calculus, vectors, and 3D geometry.',
  },
  {
    title: 'Mathematics Vol-4 (New)',
    subject: 'Mathematics',
    volume: 'Volume 4',
    isNew: true,
    img: '/images/book-math-4.jpg',
    desc: 'Probability, matrices, and full-syllabus competitive problem sets.',
  },
];

export const INFRA_CATEGORIES = [
  { key: 'All', label: 'All' },
  { key: 'Modern Campus', label: 'Modern Campus' },
  { key: 'Smart Classrooms', label: 'Smart Classrooms' },
  { key: 'Science Laboratories', label: 'Science Laboratories' },
  { key: 'Computer Laboratories', label: 'Computer Laboratories' },
  { key: 'Library', label: 'Library' },
  { key: 'Hostel Facilities', label: 'Hostel Facilities' },
  { key: 'Sports Playground', label: 'Sports Playground' },
  { key: 'Art, Music and Dance', label: 'Art, Music & Dance' },
];

export const INFRA_DATA: InfraItem[] = [
  {
    cat: 'Modern Campus',
    title: '6-Acre State-of-the-Art Campus',
    img: '/images/campus-khambhala.jpg',
    span: 'sm:col-span-2 lg:row-span-2',
  },
  {
    cat: 'Smart Classrooms',
    title: 'Interactive Smart Classrooms',
    img: '/images/infra-smartroom.jpg',
    span: '',
  },
  {
    cat: 'Science Laboratories',
    title: 'Physics, Chemistry & Biology Labs',
    img: '/images/infra-sciencelab.jpg',
    span: '',
  },
  {
    cat: 'Computer Laboratories',
    title: 'NTA-Format Online Exam Computer Labs',
    img: '/images/infra-computerlab.jpg',
    span: '',
  },
  {
    cat: 'Library',
    title: '7,000+ Book Competitive Library',
    img: '/images/infra-library.jpg',
    span: '',
  },
  {
    cat: 'Hostel Facilities',
    title: 'Hygienic Campus Hostel & Dining Hall',
    img: '/images/infra-hostel.jpg',
    span: 'sm:col-span-2',
  },
  {
    cat: 'Sports Playground',
    title: '3-Acre Athletics & Sports Ground',
    img: '/images/infra-sports.jpg',
    span: '',
  },
  {
    cat: 'Art, Music and Dance',
    title: 'Cultural, Art, Music & Dance Studio',
    img: '/images/infra-art.jpg',
    span: '',
  },
];

export const TOUR_LOCATIONS: TourLocation[] = [
  {
    id: 'entrance',
    badge: 'Entrance',
    title: 'Main Campus Entrance',
    img: HERO_CAMPUS_IMG,
    desc: 'Welcoming 6-acre campus entrance with fire-safe architectural planning and lush green surroundings.',
    hotspots: [
      { x: 28, y: 52, label: 'Main Academic Wing', detail: 'Houses dedicated Science classrooms and faculty rooms.' },
      { x: 70, y: 58, label: 'Campus Courtyard', detail: 'Open-air student assembly and green walkway.' },
    ],
  },
  {
    id: 'reception',
    badge: 'Reception',
    title: 'Reception & Academic Counseling',
    img: ABOUT_IMAGES.main,
    desc: 'Dedicated admissions desk and parent counseling lounge for Rajkot & Khambhala branches.',
    hotspots: [
      { x: 48, y: 46, label: 'Parent Help Desk', detail: 'Personalized academic counseling Monday to Saturday.' },
    ],
  },
  {
    id: 'classrooms',
    badge: 'Classrooms',
    title: 'Interactive Smart Classrooms',
    img: '/images/infra-smartroom.jpg',
    desc: 'Spacious, well-ventilated classrooms equipped with interactive smart boards for visual concept clarity.',
    hotspots: [
      { x: 38, y: 42, label: 'Smart Interactive Board', detail: '3D diagrams and visual simulations for Physics & Biology.' },
      { x: 66, y: 60, label: 'Ergonomic Seating', detail: 'Designed for focused State Board & NEET/JEE lectures.' },
    ],
  },
  {
    id: 'computer-lab',
    badge: 'Computer Labs',
    title: 'NTA-Format Online Exam Computer Labs',
    img: '/images/infra-computerlab.jpg',
    desc: '4 dedicated computer labs simulating National Testing Agency interfaces with chapter-wise MCQ analytics.',
    hotspots: [
      { x: 45, y: 48, label: 'NTA Simulation Terminals', detail: 'Weekly online tests and 5-Round Mega Test series.' },
    ],
  },
  {
    id: 'science-lab',
    badge: 'Science Labs',
    title: 'Physics, Chemistry & Biology Laboratories',
    img: '/images/infra-sciencelab.jpg',
    desc: 'Fully equipped practical laboratories supporting GSEB board experiments and scientific inquiry.',
    hotspots: [
      { x: 52, y: 50, label: 'Experiment Workstations', detail: 'Individual apparatus for hands-on Physics & Chemistry.' },
    ],
  },
  {
    id: 'library',
    badge: 'Library',
    title: '7,000+ Book Competitive Library',
    img: '/images/infra-library.jpg',
    desc: 'Quiet reading room stocked with NCERT, JEE, NEET, and SOS in-house reference publications.',
    hotspots: [
      { x: 40, y: 45, label: 'Reference Archive', detail: 'Over 7,000 curated Science & Competitive volumes.' },
    ],
  },
  {
    id: 'hostel',
    badge: 'Hostel',
    title: 'Campus Hostel & Hygienic Dining',
    img: '/images/infra-hostel.jpg',
    desc: 'Safe, disciplined residential facilities with nutritious dining and supervised evening study hours.',
    hotspots: [
      { x: 55, y: 54, label: 'Residential Care', detail: '24/7 warden supervision and structured study schedule.' },
    ],
  },
  {
    id: 'sports',
    badge: 'Sports',
    title: '3-Acre Sports & Athletics Ground',
    img: '/images/infra-sports.jpg',
    desc: 'Expansive outdoor playground for cricket, athletics, and holistic physical development.',
    hotspots: [
      { x: 50, y: 55, label: 'Multi-Sport Ground', detail: 'Dedicated 3-acre campus sports and fitness zone.' },
    ],
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    title: 'Campus Infrastructure Tour',
    subtitle: 'Classrooms, Science Labs & 6-Acre Grounds',
    poster: HERO_CAMPUS_IMG,
    alt: 'SOS Campus Tour Video',
    desc: 'Experience our 6-acre campus, fire-safe classrooms, 3-acre sports ground, and residential hostel facilities.',
  },
  {
    title: 'Online Exam & MCQ Lab',
    subtitle: 'NTA-Simulated Competitive Testing',
    poster: ONLINE_EXAM_LAB_IMG,
    alt: 'SOS Online Exam System Video',
    desc: 'See how SOS students practice thousands of NEET, JEE, and GUJCET MCQs on our dedicated computer lab software.',
  },
];

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    title: 'English Brochure 2026',
    subtitle: 'Official SOS Prospectus (PDF)',
    url: 'https://www.sosrajkot.com/Upload/Brochure/20260506093453888English%20Brochure%202026.pdf',
    icon: 'picture_as_pdf',
    iconColorClass: 'text-primary',
  },
  {
    title: 'Gujarati Brochure 2026',
    subtitle: 'Official Gujarati Prospectus (PDF)',
    url: 'https://www.sosrajkot.com/Upload/Brochure/20260506093514545Gujarati%20Brochure%202026.pdf',
    icon: 'picture_as_pdf',
    iconColorClass: 'text-primary',
  },
  {
    title: 'S.S.C. Paper Set 2026 (English Medium)',
    subtitle: 'Board Exam Preparation Resource (PDF)',
    url: 'https://www.sosrajkot.com/Upload/Circular/20260122055612868PAPER%20SET%202026%20EM.pdf',
    icon: 'description',
    iconColorClass: 'text-gold-accent',
  },
  {
    title: 'S.S.C. Paper Set 2026 (Gujarati Medium)',
    subtitle: 'Board Exam Preparation Resource (PDF)',
    url: 'https://www.sosrajkot.com/Upload/Circular/20260122055625463PAPER%20SET%202026%20GM.pdf',
    icon: 'description',
    iconColorClass: 'text-gold-accent',
  },
];

export const BRANCH_CONTACTS: BranchContact[] = [
  {
    name: 'Rajkot City Branch',
    img: '/images/campus-rajkot.jpg',
    alt: 'SOS Rajkot City Branch Building',
    address: 'Behind K.K.V. Hall, Kalawad Road, Rajkot – 360005',
    phones: [
      { label: '0281-2588300', href: 'tel:02812588300' },
      { label: '0281-2575511', href: 'tel:02812575511' },
      { label: '+91 85111 17275', href: 'tel:+918511117275' },
    ],
    email: 'sosrajkot@gmail.com',
    mapsUrl: 'https://maps.google.com/?q=Behind+KKV+Hall+Kalawad+Road+Rajkot+360005',
  },
  {
    name: 'Khambhala Branch',
    img: '/images/campus-khambhala.jpg',
    alt: 'SOS Khambhala Branch Campus',
    address: 'Jamnagar Road, Near Nyara Village, Khambhala',
    phones: [
      { label: '+91 96876 64164', href: 'tel:+919687664164' },
      { label: '+91 93774 56780', href: 'tel:+919377456780' },
    ],
    email: 'sosrajkot@gmail.com',
    mapsUrl: 'https://maps.google.com/?q=The+School+of+Science+Khambhala+Jamnagar+Road',
  },
];
