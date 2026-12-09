/**
 * Centralized Portfolio Data Configuration
 *
 * Architectural decision:
 * All personal details, project metadata, links, skills, education entries,
 * and contact channels live in this single typed module. Components render
 * conditionally based on populated fields—empty strings or empty arrays are
 * omitted from the UI without modifying any component code.
 */

export interface NavigationItem {
  label: string;
  href: string;
}

export interface ProjectLinks {
  liveDemoUrl: string;
  frontendRepoUrl: string;
  backendRepoUrl: string;
  repoUrl: string;
}

export interface ProjectScreenshot {
  url: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  links: ProjectLinks;
  screenshot: ProjectScreenshot;
  layoutVariant: 'flagship' | 'asymmetric' | 'monograph';
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  details: string[];
}

export interface ContactConfig {
  heading: string;
  invitation: string;
  githubUrl: string;
  email: string;
  linkedinUrl: string;
}

export interface PortfolioData {
  identity: {
    wordmark: string;
    name: string;
    title: string;
    headline: string;
    introduction: string;
    availability: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    portrait: {
      src: string;
      webpSrc: string;
      alt: string;
    };
  };
  navigation: NavigationItem[];
  about: {
    heading: string;
    lead: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  projectsSection: {
    heading: string;
    subtitle: string;
  };
  projects: ProjectItem[];
  skillsSection: {
    heading: string;
    subtitle: string;
  };
  skills: SkillCategory[];
  educationSection: {
    heading: string;
    subtitle: string;
  };
  education: EducationItem[];
  contact: ContactConfig;
  footer: {
    closingText: string;
  };
}

export const portfolioData: PortfolioData = {
  identity: {
    wordmark: 'Laraib Zia',
    name: 'Laraib Zia',
    title: 'Full-Stack Web Developer',
    headline: 'Building practical digital experiences.',
    introduction:
      "I'm a full-stack web developer and university student with hands-on experience building responsive interfaces, REST APIs, and practical web applications.",
    availability: 'Open to internship and junior developer opportunities.',
    primaryCtaLabel: 'Explore My Work',
    primaryCtaHref: '#projects',
    secondaryCtaLabel: 'View GitHub',
    portrait: {
      src: '/assets/aistudio/github_purple_profile_08a5f7a0.jpg',
      webpSrc: '/assets/laraib-portrait.webp',
      alt: 'Portrait of Laraib Zia, Full-Stack Web Developer',
    },
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    heading: 'Thoughtful implementation, grounded in practice.',
    lead:
      'Currently in my sixth semester at Virtual University of Pakistan, I build practical MERN full-stack applications designed around real-world workflows.',
    paragraphs: [
      'After completing a web development course, I gained hands-on experience developing and deploying responsive interfaces, REST APIs, and database-backed applications.',
      'Alongside AI-assisted development workflows, I am strengthening my independent coding, debugging, and problem-solving skills while seeking internship and junior developer opportunities.',
    ],
    highlights: [
      { label: 'Academic Standing', value: 'Sixth Semester, Virtual University of Pakistan' },
      { label: 'Core Focus', value: 'MERN Full-Stack Development' },
      { label: 'Training', value: 'Completed Web Development Course' },
      { label: 'Current Priority', value: 'Independent Coding, Debugging & Problem Solving' },
    ],
  },

  projectsSection: {
    heading: 'Selected Full-Stack Projects',
    subtitle:
      'Applications built and deployed to solve real-world service booking, student support, and developer API workflows.',
  },

  projects: [
    {
      id: 'sahulat',
      number: '01',
      title: 'Sahulat',
      category: 'Full-Stack Service Booking Platform',
      description:
        'A service booking platform designed to connect customers with service providers through a centralized digital experience.',
      features: [
        'Multiple user roles',
        'Service discovery',
        'Booking management',
        'Customer and provider dashboards',
        'Administrative management',
      ],
      technologies: [],
      links: {
        liveDemoUrl: 'https://sahulat-frontend-theta.vercel.app',
        frontendRepoUrl: 'https://github.com/LaraibZia16/sahulat-frontend',
        backendRepoUrl: 'https://github.com/LaraibZia16/sahulat-backend',
        repoUrl: '',
      },
      screenshot: {
        url: '',
        alt: '',
      },
      layoutVariant: 'flagship',
    },
    {
      id: 'saylani-hub',
      number: '02',
      title: 'Saylani Hub',
      category: 'Student Support and Management Platform',
      description:
        'A full-stack application designed to simplify communication and support workflows between students and administrators.',
      features: [
        'Role-based authentication',
        'Student complaint management',
        'Administrative dashboard',
        'Complaint status tracking',
        'Notifications',
        'PDF document preview and download',
      ],
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Vercel'],
      links: {
        liveDemoUrl: 'https://saylani-hub-frontend.vercel.app/login',
        frontendRepoUrl: '',
        backendRepoUrl: '',
        repoUrl: '',
      },
      screenshot: {
        url: '',
        alt: '',
      },
      layoutVariant: 'asymmetric',
    },
    {
      id: 'dummyjson-clone',
      number: '03',
      title: 'DummyJSON Clone',
      category: 'REST API and Developer Documentation Platform',
      description:
        'A full-stack API platform providing structured sample data and RESTful endpoints for developers.',
      features: [
        'Products, posts, users, and recipes resources',
        'CRUD operations',
        'Pagination',
        'API key protection for write operations',
        'Input validation and error handling',
        'Developer documentation',
      ],
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'JavaScript'],
      links: {
        liveDemoUrl: 'https://dummyjson-clone-alpha.vercel.app/',
        frontendRepoUrl: '',
        backendRepoUrl: '',
        repoUrl: 'https://github.com/LaraibZia16/dummyjson-clone.git',
      },
      screenshot: {
        url: '',
        alt: '',
      },
      layoutVariant: 'monograph',
    },
  ],

  skillsSection: {
    heading: 'Technical Capabilities',
    subtitle:
      'Core technologies, tooling, and engineering workflows used across frontend interfaces, backend APIs, and deployments.',
  },

  skills: [
    {
      id: 'frontend',
      title: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'EJS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      id: 'database',
      title: 'Database',
      items: ['MongoDB', 'MongoDB Atlas'],
    },
    {
      id: 'tools',
      title: 'Development Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'],
    },
    {
      id: 'workflow',
      title: 'Development Workflow',
      items: [
        'AI-assisted development',
        'API testing',
        'Responsive web development',
        'Deployment',
      ],
    },
  ],

  educationSection: {
    heading: 'Education & Training',
    subtitle: 'Academic foundation and structured full-stack web development training.',
  },

  education: [
    {
      id: 'vu-pakistan',
      institution: 'Virtual University of Pakistan',
      details: ['Undergraduate student', 'Currently in sixth semester'],
    },
    {
      id: 'web-dev-course',
      institution: 'Web Development Course',
      details: ['Completed', 'Practical full-stack web development training'],
    },
  ],

  contact: {
    heading: "Let's build something meaningful.",
    invitation:
      'I welcome internship opportunities, junior developer roles, professional connections, and thoughtful project collaborations.',
    githubUrl: 'https://github.com/LaraibZia16',
   email: 'iamlaraibzia@gmail.com',
    linkedinUrl: '',
  },

  footer: {
    closingText: 'Designed and built with precision for clarity, accessibility, and real-world engineering.',
  },
};
