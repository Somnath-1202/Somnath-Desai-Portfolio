export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'blue' | 'violet' | 'emerald' | 'amber';
  items: {
    name: string;
    context: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  repoStatusText?: string;
  githubPlaceholder?: boolean;
  imageUrl?: string;
  badge: string;
  visualType: 'intellihire' | 'dexa' | 'placeholder';
  wakeWord?: string;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  rank: string;
  rankTier: 'gold' | 'silver' | 'bronze';
  title: string;
  competition: string;
  level: string;
  year: string;
  category: 'National' | 'State' | 'Contest & Event';
  awardPhotoUrl?: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Awards & Stage' | 'Leadership' | 'Events & Bootcamps' | 'Hackathon' | 'Inspiration';
  imageUrl: string;
  year: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  badge: string;
  responsibilities: string[];
  description: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  duration: string;
  type: string;
  areas: string[];
  summary: string;
  certificateUrl?: string;
  credentialUrl?: string;
}

export interface GoogleBadgeMilestone {
  id: string;
  title: string;
  program: string;
  type: 'Skill Badge' | 'Google Milestone';
  dateOrTier: string;
  badgeImageUrl?: string;
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  status: string;
  highlight?: string;
  aggregate?: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateOrDuration: string;
  category: string;
  imageUrl: string;
  credentialUrl?: string;
}

export const PORTFOLIO_CONFIG = {
  fullName: 'Somnath Uttam Desai',
  displayName: 'SOMNATH DESAI',
  initials: 'SUD',
  introTagline: 'Driven by Curiosity. Defined by Innovation.',
  heroTagline: 'Turning Ideas into Innovation, Challenges into Opportunities.',
  location: 'Warananagar, Maharashtra, India',
  currentRoleSummary: 'B.Tech CSBS Student • Technical Lead, GDG on Campus TKIET',
  identities: [
    'AI & Software Development Enthusiast',
    'Aspiring Software Developer',
    'Problem Solver & Innovation Enthusiast',
    'Computer Science & Business Systems Student',
    'Technical Lead — GDG on Campus TKIET',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Software Development',
    'Problem Solving',
    'Technology Innovation',
  ],
  profileImageUrl: '/assets/profile/somnath.png',
  resumePdfUrl: '/resume/OnlineSomnath_RESUME.pdf',
  resumeFileName: 'OnlineSomnath_RESUME.pdf',
  socials: {
    linkedin: 'https://www.linkedin.com/in/somnathdesai12/',
    github: 'https://github.com/Somnath-1202',
    githubPlaceholderText: 'https://github.com/Somnath-1202',
    email: 'desaisomnath212@gmail.com',
    emailPlaceholderText: 'desaisomnath212@gmail.com',
  },
  contactFormEndpoint: 'https://formsubmit.co/ajax/desaisomnath212@gmail.com',
  googleCloudProfileUrl: 'https://www.skills.google/public_profiles/77550811-5b59-4392-b3e1-bb81864b2e35',
};

export const HERO_METRICS = [
  { label: 'State & National Recognitions', value: 9, suffix: '+', detail: 'Verified Competition Awards' },
  { label: 'Technical Event Participations', value: 20, suffix: '+', detail: 'Coding, Papers & Exhibitions' },
  { label: 'Diploma Aggregate', value: 89.88, suffix: '%', decimals: 2, detail: 'Computer Engineering, BSIET' },
  { label: 'AI Industrial Training', value: 12, suffix: ' Wks', detail: 'iGAP Technology (2025)' },
];

export const ABOUT_STORY = {
  headline: 'From Diploma Foundation to B.Tech Innovation & Technical Leadership',
  summary:
    'I am Somnath Uttam Desai, a CSBS student driven by curiosity, innovation and continuous learning. Passionate about AI and software development, I enjoy transforming ideas into practical solutions and creating meaningful impact through technology and leadership.',
  pillars: [
    {
      id: 'foundation',
      label: 'Academic Journey',
      title: 'Diploma-to-B.Tech Progression',
      content:
        'Transitioned from a strong practical foundation in Computer Engineering (89.88% aggregate) to Computer Science and Business Systems (CSBS) at TKIET, blending core engineering with system thinking and business perspective.',
    },
    {
      id: 'builder',
      label: 'AI & Engineering',
      title: 'Building Practical AI Solutions',
      content:
        'Driven by Artificial Intelligence, Machine Learning, Generative AI, and Software Development. Completed a 12-week AI Industrial Training at iGAP Technology and built impactful projects like IntelliHire and DEXA.',
    },
    {
      id: 'leader',
      label: 'Leadership & Impact',
      title: 'Leading Student Tech Communities',
      content:
        'Appointed Technical Lead at GDG on Campus TKIET (2026–27) and Core Committee Technical Support Team Member at LogiCode Coding Club. Passionate about mentoring peers, organizing bootcamps, and competing nationally.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming & Databases',
    subtitle: 'Core languages & structured data querying',
    accent: 'cyan',
    items: [
      { name: 'C', context: 'Structured logic' },
      { name: 'C++', context: 'OOP & problem solving' },
      { name: 'Python', context: 'AI/ML & scripting' },
      { name: 'Java', context: 'Object-oriented development' },
      { name: 'SQL', context: 'Relational database querying' },
    ],
  },
  {
    id: 'web',
    title: 'Web & Full Stack',
    subtitle: 'Frontend structure & end-to-end application building',
    accent: 'blue',
    items: [
      { name: 'HTML', context: 'Semantic web markup' },
      { name: 'CSS', context: 'Responsive styling & layouts' },
      { name: 'Full Stack', context: 'End-to-end web development' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Technology',
    subtitle: 'Intelligent systems & applied models',
    accent: 'violet',
    items: [
      { name: 'AI/ML Fundamentals', context: 'Model training & evaluation' },
      { name: 'Generative AI', context: 'Adaptive GenAI workflows' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'IDEs & rapid prototyping environments',
    accent: 'emerald',
    items: [
      { name: 'VS Code', context: 'Primary code IDE' },
      { name: 'Android Studio', context: 'Mobile app development' },
      { name: 'Streamlit', context: 'Python AI web apps' },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    subtitle: 'Engineering mindset & communication',
    accent: 'amber',
    items: [
      { name: 'Problem Solving', context: 'Competitive coding' },
      { name: 'Debugging', context: 'Systematic verification' },
      { name: 'Teamwork', context: 'Hackathons & committees' },
      { name: 'Communication', context: 'Community leadership' },
      { name: 'Presentation', context: 'National pitching' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intellihire',
    title: 'IntelliHire',
    subtitle: 'AI-Powered Adaptive Interview Intelligence System',
    description:
      'An AI-powered interview preparation platform featuring mock interviews, report generation, resume analysis, aptitude practice, and personalized learning roadmaps.',
    highlights: [
      'AI-driven mock interviews with adaptive questioning',
      'Automated performance report generation',
      'Intelligent resume analysis & feedback',
      'Aptitude practice modules & personalized learning roadmaps',
    ],
    technologies: ['Generative AI', 'AI/ML', 'Web Platform', 'Live Deployment'],
    liveUrl: 'https://interview-coach-frontend-jz9i.onrender.com/',
    githubUrl: 'https://github.com/Somnath-1202/IntelliHire',
    imageUrl: '/assets/projects/intellhire-home.png',
    badge: 'Featured AI Platform',
    visualType: 'intellihire',
  },
  {
    id: 'dexa',
    title: 'DEXA',
    subtitle: 'AI-Based Voice Assistant for Disabled Users',
    description:
      'A voice assistant project designed to help users interact with computer systems through voice commands, enabling accessible hands-free computing.',
    highlights: [
      'Hands-free system interaction via voice commands',
      'Custom wake word activation: "DEXA"',
      'Designed specifically with accessibility in mind for disabled users',
      'Python-powered command processing & automation',
    ],
    technologies: ['Python', 'Voice Recognition', 'AI Assistant', 'Accessibility'],
    wakeWord: 'DEXA',
    imageUrl: '/assets/projects/DEXA-Image.jpeg',
    repoStatusText: 'Repo update soon...',
    badge: 'Assistive AI System',
    visualType: 'dexa',
  },
  {
    id: 'movie-recommendation',
    title: 'Movie Recommendation System',
    subtitle: 'Machine Learning Content Recommendation Engine',
    description:
      'A machine learning recommendation system that suggests relevant movies to users based on similarity matching and interactive discovery.',
    highlights: [
      'Personalized movie suggestions based on user selection',
      'Python & Machine Learning similarity pipeline',
      'Interactive web interface for exploring recommendations',
    ],
    technologies: ['Python', 'Machine Learning', 'Streamlit'],
    githubUrl: 'https://github.com/Somnath-1202/Movie-Recommendation-System',
    imageUrl: '/assets/projects/movie recomendation.png',
    badge: 'ML Project',
    visualType: 'placeholder',
  },
  {
    id: 'heart-disease-prediction',
    title: 'Heart Disease Prediction',
    subtitle: 'Machine Learning Healthcare Risk Prediction Dashboard',
    description:
      'A machine learning classification application designed to predict heart disease risk from clinical input parameters via an interactive dashboard.',
    highlights: [
      'Clinical feature analysis for heart disease risk prediction',
      'Interactive prediction dashboard for real-time inputs',
      'Built with Python and Machine Learning models',
    ],
    technologies: ['Python', 'Machine Learning', 'Streamlit'],
    githubUrl: 'https://github.com/Somnath-1202/Heart-Disease-Prediction-Using-Machine-Learning',
    imageUrl: '/assets/projects/Heart Disease Prediction Dashboard.png',
    badge: 'Healthcare ML',
    visualType: 'placeholder',
  },
  {
    id: 'car-price-prediction',
    title: 'Car Price Prediction',
    subtitle: 'Machine Learning Vehicle Valuation System',
    description:
      'A machine learning regression project that estimates used car resale prices based on vehicle attributes and historical market data.',
    highlights: [
      'Regression-based price estimation from vehicle specifications',
      'Clean interactive interface for testing price predictions',
      'Built with Python and Machine Learning',
    ],
    technologies: ['Python', 'Machine Learning', 'Streamlit'],
    githubUrl: 'https://github.com/Somnath-1202/Car-Price-Prediction-Using-Machine-Learning',
    imageUrl: '/assets/projects/Car-pricePrediction image .png',
    badge: 'ML Regression',
    visualType: 'placeholder',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'jidnyasa-2026',
    rank: '1st Place',
    rankTier: 'gold',
    title: 'National Project Presentation',
    competition: 'JIDNYASA 2K26',
    level: 'National Level',
    year: '2026',
    category: 'National',
    awardPhotoUrl: '/assets/awards/Jidnysa-2k26.jpeg',
    description: 'Secured 1st Place presenting technical project innovation at the national level.',
  },
  {
    id: 'wordcamp-2026',
    rank: '1st Place',
    rankTier: 'gold',
    title: 'Social Media Contest',
    competition: 'WordCamp Kolhapur 2026',
    level: 'Community Event',
    year: '2026',
    category: 'Contest & Event',
    awardPhotoUrl: '/assets/awards/WoldCamp-Swags.jpeg',
    description: 'Won 1st Place in the official WordCamp Kolhapur 2026 Social Media Contest.',
  },
  {
    id: 'impulse-2026',
    rank: '2nd Place',
    rankTier: 'silver',
    title: 'National Coding Competition',
    competition: 'IMPULSE 2K26',
    level: 'National Level',
    year: '2026',
    category: 'National',
    awardPhotoUrl: '/assets/awards/Impulse-2k26.jpeg',
    description: 'Achieved 2nd Place competing against national-level programmers in algorithmic problem solving.',
  },
  {
    id: 'ornate-2025',
    rank: '2nd Place',
    rankTier: 'silver',
    title: 'National Paper Presentation',
    competition: 'ORNATE 2K25',
    level: 'National Level',
    year: '2025',
    category: 'National',
    awardPhotoUrl: '/assets/awards/ORNATE 2K25.jpeg',
    description: 'Awarded 2nd Place for technical research articulation and presentation at ORNATE 2K25.',
  },
  {
    id: 'digifest-2025',
    rank: '2nd Place',
    rankTier: 'silver',
    title: 'Coding Competition',
    competition: 'DIGIFEST 2025',
    level: 'Inter-Collegiate',
    year: '2025',
    category: 'Contest & Event',
    awardPhotoUrl: '/assets/awards/DIGIFEST 2025.jpeg',
    description: 'Earned 2nd Place in competitive coding and debugging challenges at DIGIFEST 2025.',
  },
  {
    id: 'softclones-2024',
    rank: '2nd Place',
    rankTier: 'silver',
    title: 'State-Level Poster Competition',
    competition: 'SOFTCLONES 2K24',
    level: 'State Level',
    year: '2024',
    category: 'State',
    awardPhotoUrl: '/assets/awards/SOFTCLONES 2K24.jpeg',
    description: 'Secured 2nd Place in the State-Level Technical Poster Competition.',
  },
  {
    id: 'anuttara-2025',
    rank: '2nd Runner-Up',
    rankTier: 'bronze',
    title: 'Paper Presentation',
    competition: 'ANUTTARA 2K25',
    level: 'Technical Symposium',
    year: '2025',
    category: 'Contest & Event',
    awardPhotoUrl: '/assets/awards/ANUTTARA 2K25.jpeg',
    description: 'Recognized as 2nd Runner-Up for technical paper presentation at ANUTTARA 2K25.',
  },
  {
    id: 'ornate-2024',
    rank: '2nd Runner-Up',
    rankTier: 'bronze',
    title: 'National-Level Paper Presentation',
    competition: 'ORNATE 2K24',
    level: 'National Level',
    year: '2024',
    category: 'National',
    awardPhotoUrl: '/assets/awards/Ornate_2024.jpeg',
    description: 'Achieved 2nd Runner-Up in the ORNATE 2K24 National-Level Paper Presentation Competition.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-research',
    title: 'Published Research Paper Certificate',
    issuer: 'MAT Journals (JoMR)',
    dateOrDuration: 'Published Research',
    category: 'Research Publication',
    imageUrl: '/assets/certificates/Research-paper-Certificate.jpeg',
    credentialUrl: 'https://matjournals.net/engineering/index.php/JoMR/article/view/3098',
  },
  {
    id: 'cert-cdac',
    title: 'CDAC Pune AI Bootcamp',
    issuer: 'CDAC Pune at BSIET',
    dateOrDuration: 'AI Bootcamp & Organization',
    category: 'AI Bootcamp',
    imageUrl: '/assets/certificates/C-DAC-Certificate.jpeg',
  },
  {
    id: 'cert-hackathon',
    title: 'Hackathon Participation & Project',
    issuer: 'Hackathon',
    dateOrDuration: 'Hackathon Experience',
    category: 'Hackathon',
    imageUrl: '/assets/certificates/Hachathon-Certificate.jpeg',
  },
  {
    id: 'cert-nextwave',
    title: 'NextWave Leadership Certification',
    issuer: 'NextWave',
    dateOrDuration: 'Leadership Program',
    category: 'Leadership',
    imageUrl: '/assets/certificates/NextWave-Leadership.jpeg',
  },
  {
    id: 'cert-python',
    title: 'Python Programming Certification',
    issuer: 'Verified Course',
    dateOrDuration: 'Programming',
    category: 'Python',
    imageUrl: '/assets/certificates/Python-Certificate.jpeg',
  },
  {
    id: 'cert-skill-contest',
    title: 'Skill Contest Certificate',
    issuer: 'Technical Competition',
    dateOrDuration: 'Competition',
    category: 'Skill Contest',
    imageUrl: '/assets/certificates/Skill-sontest Certificate.jpeg',
  },
  {
    id: 'cert-studycubs',
    title: 'Study Cubs Certification',
    issuer: 'Study Cubs',
    dateOrDuration: 'Technical Training',
    category: 'Training',
    imageUrl: '/assets/certificates/Study-cubs-certificate.jpeg',
  },
];

export const RESEARCH_PAPER = {
  title: 'Research & Publications',
  subtitle: 'Journal of Management and Research (JoMR) — MAT Journals',
  description:
    'Explores the working principles and industrial applications of Robot Vision Systems, highlighting how visual technologies support automation, object recognition, and intelligent decision-making in modern industries.',
  highlights: [
    'Peer-reviewed engineering & management publication',
    'Indexed under MAT Journals (JoMR)',
    'Verified Research Paper Certificate',
    'Full article accessible online',
  ],
  tags: ['Research Paper', 'MAT Journals', 'JoMR', 'Published'],
  url: 'https://matjournals.net/engineering/index.php/JoMR/article/view/3098',
  certificateImageUrl: '/assets/gallery/Research-paper-Certificate.jpeg',
  previewImageUrl: '/assets/gallery/Research-paper-web.jpeg',
};

export const HACKATHON_EXPERIENCE = {
  title: 'Hackathon Experience',
  subtitle: 'Collaborative Rapid Prototyping & Problem Solving',
  description:
    'Actively participated in hackathons, collaborating with teams under tight timelines to architect, build, and pitch working software solutions.',
  certificateUrl: '/assets/certificates/Hachathon-Certificate.jpeg',
  photos: [
    '/assets/gallery/Hachathon-1.jpeg',
    '/assets/gallery/Hachathon-2.jpeg',
    '/assets/gallery/Hachathon-3.jpeg',
    '/assets/gallery/Hachathon-4.jpeg',
  ],
};

export const LEADERSHIP_TIMELINE: LeadershipItem[] = [
  {
    id: 'gdg-tkiet',
    role: 'Technical Lead',
    organization: 'Google Developer Groups on Campus (GDG on Campus TKIET)',
    period: 'Academic Year 2026–27',
    badge: 'Core Technical Leadership',
    description:
      'Leading technical initiatives, developer workshops, and peer-to-peer engineering culture for GDG on Campus at TKIET.',
    responsibilities: [
      'Spearheading technical sessions, hands-on workshops, and developer community events',
      'Guiding students in modern software development and AI technologies',
      'Collaborating with campus leads to foster innovation and project building',
    ],
  },
  {
    id: 'logicode',
    role: 'Technical Support Team Member',
    organization: 'LogiCode Coding Club (Core Committee)',
    period: 'Academic Year 2026–27',
    badge: 'Core Committee',
    description:
      'Supporting technical operations, coding contests, and problem-solving initiatives within the LogiCode Coding Club.',
    responsibilities: [
      'Assisting in organizing coding competitions and technical challenges',
      'Providing technical support and mentoring for club participants',
      'Contributing to core committee planning and execution',
    ],
  },
  {
    id: 'cdac-bootcamp',
    role: 'Lead Volunteer / Organizer',
    organization: 'CDAC Pune AI Bootcamp at BSIET',
    period: 'Diploma Tenure',
    badge: 'Event Organizer',
    description:
      'Coordinated logistics, participant onboarding, and technical readiness for the CDAC Pune AI Bootcamp hosted at BSIET.',
    responsibilities: [
      'Managed end-to-end coordination between visiting CDAC Pune resource persons and students',
      'Facilitated smooth execution of hands-on AI bootcamp sessions',
    ],
  },
  {
    id: 'naukri-ambassador',
    role: 'Student Ambassador',
    organization: 'Naukri Campus',
    period: 'Campus Representation',
    badge: 'Campus Ambassador',
    description:
      'Representing Naukri Campus initiatives on campus to connect peers with career readiness resources and competitions.',
    responsibilities: [
      'Promoting skill-building challenges and career opportunities among students',
      'Bridging campus talent with national student engagement programs',
    ],
  },
  {
    id: 'vp-bsiet',
    role: 'Vice President – Computer Department',
    organization: 'Dr. Bapuji Salunkhe Institute (BSIET), Kolhapur',
    period: 'Diploma Tenure',
    badge: 'Departmental Leadership',
    description:
      'Elected/appointed student leadership role overseeing departmental technical events and student coordination during Diploma.',
    responsibilities: [
      'Coordinated departmental technical activities, seminars, and student events',
      'Represented Computer Engineering students alongside faculty coordinators',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'igap-training',
    title: 'AI Industrial Training',
    organization: 'iGAP Technology',
    duration: '12 Weeks (2 June – 22 August 2025)',
    type: 'Industrial Training',
    areas: ['Python', 'Machine Learning', 'Deep Learning', 'Practical Project Development'],
    summary:
      'Completed an intensive 12-week industrial training program focused on building end-to-end Python, Machine Learning, and Deep Learning capabilities through hands-on practical project development.',
  },
  {
    id: 'cdac-ai-bootcamp',
    title: 'CDAC Pune AI Bootcamp',
    organization: 'CDAC Pune (Hosted at BSIET)',
    duration: 'Bootcamp & Organizing Role',
    type: 'Technical Bootcamp',
    areas: ['Artificial Intelligence', 'Hands-on AI Sessions', 'Lead Volunteer / Organizer'],
    summary:
      'Participated in and helped organize the CDAC Pune AI Bootcamp at BSIET, gaining exposure to applied AI concepts while coordinating technical session delivery.',
    certificateUrl: '/assets/certificates/C-DAC-Certificate.jpeg',
  },
];

export const GOOGLE_MILESTONES: GoogleBadgeMilestone[] = [
  {
    id: 'gc-skill-badges',
    title: 'Google Cloud Skill Badges',
    program: 'Google Cloud Skills Boost',
    type: 'Skill Badge',
    dateOrTier: 'Verified Public Profile',
    credentialUrl: 'https://www.skills.google/public_profiles/77550811-5b59-4392-b3e1-bb81864b2e35',
  },
  {
    id: 'gc-arcade-games',
    title: 'Google Cloud Arcade Games',
    program: 'Google Cloud Arcade',
    type: 'Google Milestone',
    dateOrTier: 'Completed Arcade Games & Labs',
    credentialUrl: 'https://www.skills.google/public_profiles/77550811-5b59-4392-b3e1-bb81864b2e35',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-tkiet',
    degree: 'B.Tech – Computer Science and Business Systems (CSBS)',
    field: 'Computer Science and Business Systems',
    institution: 'Tatyasaheb Kore Institute of Engineering and Technology (TKIET)',
    location: 'Warananagar, Maharashtra, India',
    status: 'Current (Second-Year)',
    highlight: 'GDG on Campus Technical Lead (2026–27) • LogiCode Core Committee',
    details: [
      'Pursuing undergraduate engineering combining core computer science with business systems.',
      'Actively competing in national-level project, coding, and paper presentation events.',
    ],
  },
  {
    id: 'diploma-bsiet',
    degree: 'Diploma in Computer Engineering',
    field: 'Computer Engineering',
    institution: 'Dr. Bapuji Salunkhe Institute (BSIET)',
    location: 'Kolhapur, Maharashtra, India',
    status: 'Completed',
    aggregate: '89.88%',
    highlight: 'Vice President of Computer Department',
    details: [
      'Graduated with an 89.88% aggregate in Computer Engineering.',
      'Served as Vice President of the Computer Department and Lead Volunteer for CDAC Pune AI Bootcamp.',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-all-certs',
    title: 'Milestone Certificates Collection',
    category: 'Inspiration',
    imageUrl: '/assets/gallery/1All-certificates.jpeg',
    year: '2025',
  },
  {
    id: 'gal-subodh-meet',
    title: 'Industry Mentor Meetup',
    category: 'Inspiration',
    imageUrl: '/assets/gallery/2Subodh_Gajare-meet.jpeg',
    year: '2025',
  },
  {
    id: 'gal-impulse',
    title: 'IMPULSE 2K26 — 2nd Place',
    category: 'Awards & Stage',
    imageUrl: '/assets/gallery/Impulse-2k26.jpeg',
    year: '2026',
  },
  {
    id: 'gal-coa-1',
    title: 'Conference with COA',
    category: 'Events & Bootcamps',
    imageUrl: '/assets/gallery/Confferance-with-COA.jpeg',
    year: '2025',
  },
  {
    id: 'gal-coa-2',
    title: 'COA Conference Session',
    category: 'Events & Bootcamps',
    imageUrl: '/assets/gallery/Confferance-with-COA-2.jpeg',
    year: '2025',
  },
  {
    id: 'gal-wordcamp',
    title: 'WordCamp Kolhapur 2026',
    category: 'Awards & Stage',
    imageUrl: '/assets/gallery/WoldCamp-Swags.jpeg',
    year: '2026',
  },
  {
    id: 'gal-anuttara',
    title: 'ANUTTARA 2K25 — 2nd Runner-Up',
    category: 'Awards & Stage',
    imageUrl: '/assets/gallery/ANUTTARA 2K25.jpeg',
    year: '2025',
  },
  {
    id: 'gal-jidnyasa',
    title: 'JIDNYASA 2K26 — 1st Place',
    category: 'Awards & Stage',
    imageUrl: '/assets/gallery/Jidnysa-2k26.jpeg',
    year: '2026',
  },
  {
    id: 'gal-ornate-25',
    title: 'ORNATE 2K25 — 2nd Place',
    category: 'Awards & Stage',
    imageUrl: '/assets/gallery/ORNATE 2K25.jpeg',
    year: '2025',
  },
  {
    id: 'gal-softclones',
    title: 'SOFTCLONES 2K24 — 2nd Place',
    category: 'Awards & Stage',
    imageUrl: '/assets/gallery/SOFTCLONES 2K24.jpeg',
    year: '2024',
  },
  {
    id: 'gal-hack-1',
    title: 'Hackathon Team Collaboration',
    category: 'Hackathon',
    imageUrl: '/assets/gallery/Hachathon-1.jpeg',
    year: '2025',
  },
  {
    id: 'gal-hack-3',
    title: 'Hackathon Presentation',
    category: 'Hackathon',
    imageUrl: '/assets/gallery/Hachathon-3.jpeg',
    year: '2025',
  },
];
