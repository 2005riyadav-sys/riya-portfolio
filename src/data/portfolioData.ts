import type {
  AchievementItem,
  CodingProfileItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

/**
 * Central configuration for Riya Yadav's portfolio.
 * Replace any placeholder values marked with "[Editable ...]" or `null` URLs
 * as you add new links, metrics, or project details.
 */
export const PERSONAL_INFO = {
  name: 'Riya Yadav',
  shortLogo: 'riya.dev',
  college: 'National Institute of Technology Arunachal Pradesh',
  collegeShort: 'NIT AP',
  degree: 'B.Tech in Computer Science and Engineering',
  graduationYear: '2028',
  location: 'India',
  email: 'riya.cse.24@nitap.ac.in',
  githubUrl: 'https://github.com/2005riyadav-sys',
  githubUsername: '2005riyadav-sys',
  linkedinUrl: 'https://linkedin.com/in/riyadv/',
  // Set your hosted resume PDF URL here when ready (e.g., '/resume-riya-yadav.pdf').
  // While `null`, the Download Resume button opens a clean Resume Preview / Print-to-PDF modal.
  resumeUrl: null as string | null,
  // Optional: set a Formspree / Web3Forms / backend endpoint URL to enable direct form POST submission.
  // While `null`, the contact form validates input and prepares a mailto/copy-ready message honestly.
  contactFormEndpoint: null as string | null,
  heroRoles: [
    'Computer Science Student',
    'Full Stack Developer',
    'Problem Solver',
    'Software Engineer in Progress',
  ],
  heroDescription:
    'Building things for the web, solving problems through code, and constantly exploring new technologies. Currently pursuing Computer Science Engineering at NIT Arunachal Pradesh.',
  identities: [
    'Computer Science Engineering Student',
    'Full Stack Developer',
    'DSA Enthusiast',
    'Problem Solver',
    'Exploring Generative AI and Agentic AI',
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_DATA = {
  heading: 'A Little About Me',
  paragraphs: [
    "I'm Riya Yadav, a Computer Science and Engineering undergraduate at the National Institute of Technology Arunachal Pradesh (Class of 2028). My curiosity about how software works under the hood naturally led me into building for the web and solving algorithmic challenges.",
    'I am actively developing my skills in Full Stack Development—turning ideas into responsive interfaces and structured backends—while sharpening my foundation in Data Structures and Algorithms through consistent problem solving.',
    "Alongside core software engineering, I'm exploring Generative AI and Agentic AI workflows, and I enjoy collaborating with peers in student tech communities where learning and building happen side by side.",
  ],
  highlightCards: [
    {
      title: 'NIT Arunachal Pradesh',
      subtitle: 'B.Tech Institute',
      iconKey: 'building' as const,
    },
    {
      title: 'B.Tech CSE',
      subtitle: 'Computer Science & Engg.',
      iconKey: 'cpu' as const,
    },
    {
      title: 'Class of 2028',
      subtitle: '2024 – 2028 Batch',
      iconKey: 'graduation' as const,
    },
    {
      title: 'Always Learning',
      subtitle: 'Full Stack • DSA • GenAI',
      iconKey: 'sparkles' as const,
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem solving and systems logic',
    items: [
      { name: 'C', iconKey: 'c', tag: 'Systems' },
      { name: 'C++', iconKey: 'cpp', tag: 'DSA & CP' },
      { name: 'JavaScript', iconKey: 'javascript', tag: 'Web' },
      { name: 'SQL', iconKey: 'sql', tag: 'Queries' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Crafting responsive, accessible user interfaces',
    items: [
      { name: 'HTML', iconKey: 'html', tag: 'Semantic UI' },
      { name: 'CSS', iconKey: 'css', tag: 'Layouts' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', tag: 'Styling' },
      { name: 'React.js', iconKey: 'react', tag: 'Components' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Building server APIs and data persistence layers',
    items: [
      { name: 'Node.js', iconKey: 'node', tag: 'Runtime' },
      { name: 'Express.js', iconKey: 'express', tag: 'REST APIs' },
      { name: 'MongoDB', iconKey: 'mongodb', tag: 'NoSQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Developer workflow, version control, and AI tooling',
    items: [
      { name: 'Git', iconKey: 'git', tag: 'Versioning' },
      { name: 'GitHub', iconKey: 'github', tag: 'Collaboration' },
      { name: 'VS Code', iconKey: 'vscode', tag: 'Editor' },
      { name: 'Antigravity', iconKey: 'antigravity', tag: 'Agentic IDE' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core CS Concepts',
    subtitle: 'Engineering fundamentals powering clean software',
    items: [
      { name: 'Data Structures and Algorithms', iconKey: 'dsa', tag: 'Problem Solving' },
      { name: 'Object-Oriented Programming', iconKey: 'oop', tag: 'Design' },
      { name: 'Database Management Systems', iconKey: 'dbms', tag: 'Storage' },
      { name: 'Computer Networks', iconKey: 'networks', tag: 'Protocols' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'amazon-clone',
    title: 'Amazon Clone',
    description: 'An e-commerce interface inspired by Amazon.',
    longDescription:
      'A responsive e-commerce storefront layout featuring product browsing sections, navigation bar, and shopping interface structure. [Editable: Add your specific features and live repository links in portfolioData.ts]',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Editable Stack'],
    techStackPlaceholder: true,
    githubUrl: null,
    liveDemoUrl: null,
    previewImage: '/previews/amazon-clone.svg',
    previewAlt: 'Preview illustration of the Amazon Clone e-commerce interface',
    category: 'Frontend UI',
    statusLabel: 'Editable Project',
  },
  {
    id: 'spotify-clone',
    title: 'Spotify Clone',
    description: 'A music streaming interface inspired by Spotify.',
    longDescription:
      'A dark-themed audio player and playlist discovery interface inspired by Spotify, focusing on layout hierarchy, media controls, and clean responsiveness. [Editable: Add your specific features and live repository links in portfolioData.ts]',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Editable Stack'],
    techStackPlaceholder: true,
    githubUrl: null,
    liveDemoUrl: null,
    previewImage: '/previews/spotify-clone.svg',
    previewAlt: 'Preview illustration of the Spotify Clone music streaming interface',
    category: 'Web Interface',
    statusLabel: 'Editable Project',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'My personal portfolio showcasing my development journey.',
    longDescription:
      'Designed and built to present my Computer Science journey, technical skills, projects, leadership at Coding Pundit, and learning across Full Stack Development and AI.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    techStackPlaceholder: false,
    githubUrl: 'https://github.com/2005riyadav-sys',
    liveDemoUrl: '#home',
    previewImage: '/previews/portfolio-preview.svg',
    previewAlt: 'Preview illustration of Riya Yadav personal developer portfolio',
    category: 'Full Stack / UI',
    statusLabel: 'Live Site',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'coding-pundit',
    title: 'Coding Pundit – Frontend Team Leadership',
    organization: 'NIT Arunachal Pradesh Coding Club',
    period: 'Editable Timeline (e.g., 2025 – Present)',
    type: 'Leadership',
    isEditablePlaceholder: true,
    highlights: [
      'Leading the frontend team of the college coding club website.',
      'Coordinating team members across UI tasks and reviews.',
      'Encouraging collaborative development workflows among peers.',
      'Working towards improving technical skills and project execution.',
    ],
  },
  {
    id: 'genai-internship',
    title: 'Generative AI and Agentic AI Internship',
    organization: 'Organization Name [Editable]',
    period: 'Editable Timeline (e.g., Month YYYY – Month YYYY)',
    type: 'Internship',
    isEditablePlaceholder: true,
    highlights: [
      'Exposure to Generative AI and Agentic AI concepts.',
      'Learning practical applications of AI in modern software.',
      'Working with AI-related development workflows.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'weekly-contest',
    title: 'Top 3 in Coding Club Weekly Coding Contest',
    category: 'Competitive Programming & DSA',
    description:
      'Ranked among the top 3 participants in the college coding club weekly coding contest, demonstrating strong algorithmic thinking under time constraints.',
    dateOrContext: '[Editable: Add contest date or round details]',
    iconKey: 'trophy',
    isEditable: true,
  },
  {
    id: 'hackathons-tech',
    title: 'Participation in Hackathons & Technical Activities',
    category: 'Building & Innovation',
    description:
      'Actively participating in hackathons and technical events to prototype ideas, collaborate under deadlines, and learn emerging engineering practices.',
    dateOrContext: '[Editable: Add hackathon names & outcomes]',
    iconKey: 'code',
    isEditable: true,
  },
  {
    id: 'tech-leadership',
    title: 'Technical Leadership & Collaborative Development',
    category: 'Community & Teamwork',
    description:
      'Contributing to peer learning and frontend collaboration within student developer initiatives at NIT Arunachal Pradesh.',
    dateOrContext: 'NIT Arunachal Pradesh • [Editable details]',
    iconKey: 'users',
    isEditable: true,
  },
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@2005riyadav-sys',
    profileUrl: 'https://github.com/2005riyadav-sys',
    summary:
      'Public repositories, web development experiments, and collaborative code.',
    isUrlPlaceholder: false,
    stats: [
      { label: 'Public Repositories', value: 'Live fetch / Editable', isPlaceholder: true },
      { label: 'Contribution Activity', value: 'View on GitHub', isPlaceholder: true },
      { label: 'Primary Focus', value: 'Web & DSA', isPlaceholder: false },
    ],
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: '[Editable LeetCode Username]',
    profileUrl: null,
    summary:
      'Practicing Data Structures, Algorithms, and problem-solving patterns in C++.',
    isUrlPlaceholder: true,
    stats: [
      { label: 'Problems Solved', value: '[Editable]', isPlaceholder: true },
      { label: 'Contest Rating', value: '[Editable]', isPlaceholder: true },
      { label: 'Contribution Activity', value: '[Editable]', isPlaceholder: true },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'nit-ap',
    institution: 'National Institute of Technology Arunachal Pradesh',
    shortName: 'NIT AP',
    degree: 'B.Tech – Computer Science and Engineering',
    period: '2024 – 2028',
    location: 'Arunachal Pradesh, India',
    cgpa: '[Editable — Add current CGPA]',
    isCgpaPlaceholder: true,
    highlights: [
      'Core coursework: Data Structures & Algorithms, OOP, DBMS, Computer Networks',
      'Active member & frontend team lead at Coding Pundit',
    ],
  },
];
