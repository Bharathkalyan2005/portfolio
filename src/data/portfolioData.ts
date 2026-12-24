export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  dates: string;
  bullets: string[];
  category: 'Dev' | 'Ops' | 'AI';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export type ProjectWidgetType =
  | 'rag'
  | 'businexa'
  | 'salary'
  | 'netflix'
  | 'ems'
  | 'astrology';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  group: 'Featured' | 'Client';
  stack: string[];
  result: string;
  description: string;
  whatIDid: string;
  highlights: string[];
  /** Optional path to a project screenshot in public/screenshots/ */
  screenshot?: string;
  /** Primary live deployment URL */
  demoUrl?: string;
  /** Optional additional live links (e.g. secondary portal) */
  links?: ProjectLink[];
  /** Optional GitHub repository URL */
  githubUrl?: string;
  type: ProjectWidgetType;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  iconName: string;
}

export interface StatItem {
  label: string;
  value: number | string;
  suffix: string;
}

const experiences: ExperienceItem[] = [
  {
    id: 'vrc',
    role: 'Software Developer',
    company: 'VRC Private Limited',
    dates: 'Oct 2025 – Aug 2026',
    category: 'Dev',
    bullets: [
      'Developed and maintained Suci Home, a web-based home-cleaning service booking platform.',
      'Worked on booking workflows: service selection, property types (1BHK, 2BHK, 3BHK) and time slots.',
      'Used SQL and Excel to organize booking data and examine service demand.',
      'Tested features, investigated issues and supported debugging.',
    ],
  },
  {
    id: 'dhurva',
    role: 'Operations Associate Intern',
    company: 'Dhurva Tech Pvt. Ltd.',
    dates: 'Mar 2026 – Jun 2026',
    category: 'Ops',
    bullets: [
      'Coordinated with freelancers and cross-functional teams on requirements and task updates.',
      'Maintained project trackers and operational records, and followed up on pending tasks.',
    ],
  },
  {
    id: 'edunet',
    role: 'AI Azure Intern',
    company: 'Edunet Foundation (IBM & AICTE)',
    dates: 'Jun – Jul 2025',
    category: 'AI',
    bullets: [
      'Developed a Python-based e-commerce price prediction application using LSTM and Prophet.',
      'Worked on data preprocessing and model evaluation.',
    ],
  },
];

const certifications: CertificationItem[] = [
  {
    id: 'tata-forage',
    title: 'Tata GenAI Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'Aug – Sep 2025',
  },
  {
    id: 'agents-workflows-openai',
    title: 'Agents and Workflows',
    issuer: 'OpenAI Academy',
  },
  {
    id: 'prompt-engineering-aws',
    title: 'Foundations of Prompt Engineering',
    issuer: 'AWS',
  },
  {
    id: 'deep-learning-pytorch',
    title: 'Introduction to Deep Learning with PyTorch',
    issuer: 'PyTorch',
  },
  {
    id: 'ai-product-management-udemy',
    title: 'AI Product Management – Explorer Level',
    issuer: 'Udemy',
  },
  {
    id: 'automl-beginners-udemy',
    title: 'Automated Machine Learning for Beginners',
    issuer: 'Udemy',
  },
  {
    id: 'cisco-data-analytics',
    title: 'Cisco Data Analytics Course',
    issuer: 'Cisco Networking Academy',
  },
  {
    id: 'learnathon-2025-ict',
    title: 'Learnathon 2025',
    issuer: 'ICT Academy',
  },
];

const featuredProjects: ProjectItem[] = [
  {
    id: 'rag-risk-analyst',
    index: '01',
    title: 'Financial Annual Report Risk Analyst',
    subtitle: 'Multi-Year RAG System',
    group: 'Featured',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Streamlit'],
    result: 'Recall@5 improved from 49.1% to 69.1% on 55 test questions',
    description:
      "Multi-year RAG system answering financial and risk questions on Apple's FY2021–FY2025 10-K filings with source citations.",
    whatIDid:
      "Built the FastAPI and Streamlit RAG pipeline with PostgreSQL pgvector hybrid vector-keyword search, Reciprocal Rank Fusion, and reranking across 736 chunks.",
    highlights: [
      "Answers financial and risk questions on Apple's FY2021–FY2025 10-K filings with source citations.",
      'Hybrid vector and keyword search with Reciprocal Rank Fusion and reranking over 736 chunks.',
      'On 55 questions, Recall@5 improved from 49.1% to 69.1% and MRR from 0.32 to 0.63.',
    ],
    // PLACEHOLDER: Uncomment once you add public/screenshots/rag.png
    // screenshot: '/screenshots/rag.png',
    // PLACEHOLDER: Add your GitHub repo URL if public
    // githubUrl: '',
    type: 'rag',
  },
  {
    id: 'businexa-ai',
    index: '02',
    title: 'Businexa AI',
    subtitle: 'Business Analytics Platform',
    group: 'Featured',
    stack: ['Next.js', 'React', 'FastAPI', 'Pandas', 'PostgreSQL'],
    result: 'Dashboards, KPIs and written summaries with raw data rows never sent to LLMs',
    description:
      'Business analytics platform providing dashboards, KPIs and written summaries for small businesses.',
    whatIDid:
      'Built a Next.js, React, and FastAPI analytics platform using Pandas and PostgreSQL to serve dashboards, KPIs, and LLM summaries without sending raw data rows.',
    highlights: [
      'Dashboards, KPIs and written summaries for small businesses.',
      'Raw data rows are never sent to the LLMs.',
    ],
    // PLACEHOLDER: Uncomment once you add public/screenshots/businexa.png
    // screenshot: '/screenshots/businexa.png',
    // PLACEHOLDER: Add your GitHub repo URL if public
    // githubUrl: '',
    type: 'businexa',
  },
  {
    id: 'salary-prediction',
    index: '03',
    title: 'AI-Powered Salary Prediction System',
    group: 'Featured',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'Flask', 'Streamlit'],
    result: 'Estimates salaries from job and candidate attributes with negotiation insights',
    description:
      'Machine learning application estimating salaries from job and candidate attributes with negotiation insights.',
    whatIDid:
      'Built a Scikit-learn and XGBoost salary estimator served via Flask and Streamlit to provide compensation estimates and negotiation insights.',
    highlights: [
      'Estimates salaries from job and candidate attributes, with negotiation insights.',
    ],
    // PLACEHOLDER: Uncomment once you add public/screenshots/salary.png
    // screenshot: '/screenshots/salary.png',
    // PLACEHOLDER: Add your GitHub repo URL if public
    // githubUrl: '',
    type: 'salary',
  },
  {
    id: 'netflix-analytics',
    index: '04',
    title: 'Netflix Movie Analytics Dashboard',
    group: 'Featured',
    stack: ['Excel', 'Power Query', 'Power BI'],
    result: 'Catalog analytics across content types, genres, ratings and release years',
    description:
      'Interactive Power BI analytics dashboard examining catalog content across types, genres, ratings and release years.',
    whatIDid:
      'Prepared catalog data with Excel and Power Query and built a Power BI dashboard covering content types, genres, ratings, and release years.',
    highlights: [
      'Analyses content types, genres, ratings and release years.',
    ],
    // PLACEHOLDER: Uncomment once you add public/screenshots/netflix.png
    // screenshot: '/screenshots/netflix.png',
    // PLACEHOLDER: Add your GitHub repo URL if public
    // githubUrl: '',
    type: 'netflix',
  },
];

const clientProjects: ProjectItem[] = [
  {
    id: 'suci-home',
    index: '01',
    title: 'Suci Home',
    subtitle: 'Home-Cleaning Service Platform',
    group: 'Client',
    stack: ['React', 'JavaScript', 'SQL', 'Vercel'],
    result: 'Live customer booking site and employee portal deployed on Vercel',
    description:
      'Web-based home-cleaning service booking platform and companion employee portal.',
    whatIDid:
      'Developed booking workflows for service selection, 1BHK/2BHK/3BHK property types, and time slots plus an employee portal with registration, document upload, admin dashboard, and cleaner PIN login.',
    highlights: [
      'Booking with service selection, property types and time slots.',
      'Employee portal with registration, document upload, admin dashboard and cleaner PIN login.',
    ],
    // PLACEHOLDER: Uncomment once you add public/screenshots/suci-home.png
    // screenshot: '/screenshots/suci-home.png',
    demoUrl: 'https://sparkclean-orcin.vercel.app/',
    links: [
      { label: 'Employee Portal', url: 'https://suci-home-employee.vercel.app/' },
    ],
    // PLACEHOLDER: Add your GitHub repo URL if public
    // githubUrl: '',
    type: 'ems',
  },
  {
    id: 'hasta-rekha',
    index: '02',
    title: 'Hasta Rekha',
    subtitle: 'Astrology Consultation Booking Site',
    group: 'Client',
    stack: ['Next.js', 'Clerk', 'Neon PostgreSQL', 'Vercel'],
    result: 'Live bilingual Telugu and English consultation booking site with WhatsApp follow-up',
    description:
      'Bilingual Telugu and English astrology consultation booking platform with slot scheduling and WhatsApp follow-up.',
    whatIDid:
      'Built a bilingual Telugu and English booking platform with Next.js, Clerk, and Neon PostgreSQL supporting slot scheduling and WhatsApp follow-up.',
    highlights: [
      'Bilingual Telugu and English site with slot booking.',
      'WhatsApp follow-up for each booking.',
    ],
    // PLACEHOLDER: Uncomment once you add public/screenshots/hasta-rekha.png
    // screenshot: '/screenshots/hasta-rekha.png',
    demoUrl: 'https://hasta-rekha-sooty.vercel.app/',
    // PLACEHOLDER: Add your GitHub repo URL if public
    // githubUrl: '',
    type: 'astrology',
  },
];

const allProjects: ProjectItem[] = [...featuredProjects, ...clientProjects];

export const PORTFOLIO_DATA = {
  name: 'Bharath Kalyan',
  fullName: 'Chapala Bharath Kalyan',
  title: 'Software Engineer & AI Builder',
  subTitle: 'Building things with data & code.',
  recruiterRole: 'Full-Stack and AI developer (fresher, B.Tech CSE AI & ML, graduating 2027)',
  location: 'Nellore, India',
  recruiterLocation: 'Nellore, open to work across India and willing to relocate',
  availability: 'Open to work across India and willing to relocate',
  languages: ['English', 'Telugu', 'Hindi'],
  degree: "B.Tech CSE (AI & ML) '27",
  cgpa: '7.01',
  email: 'chbharathkalyan666@gmail.com',
  github: 'https://github.com/Bharathkalyan2005',
  linkedin: 'https://www.linkedin.com/in/ch-bharath-kalyan-9b29132ba',

  bio: "I'm a Computer Science undergraduate specializing in AI & ML, with hands-on experience across Python, SQL, PostgreSQL, FastAPI, React, Next.js, TypeScript, and Power BI. I build full-stack web applications, RAG systems, analytics dashboards, and machine learning models.",

  stats: [
    { label: 'Internships & Roles', value: experiences.length, suffix: '' },
    { label: 'Projects', value: allProjects.length, suffix: '' },
    { label: 'CGPA', value: '7.01', suffix: '' },
  ] as StatItem[],

  techStack: [
    { name: 'Python', icon: 'Code2' },
    { name: 'FastAPI', icon: 'Zap' },
    { name: 'Next.js', icon: 'Layers' },
    { name: 'React.js', icon: 'Atom' },
    { name: 'TypeScript', icon: 'FileCode2' },
    { name: 'JavaScript', icon: 'FileCode' },
    { name: 'PostgreSQL', icon: 'Database' },
    { name: 'SQL', icon: 'Server' },
    { name: 'Generative AI', icon: 'Sparkles' },
    { name: 'RAG', icon: 'Search' },
    { name: 'Machine Learning', icon: 'Brain' },
    { name: 'Power BI', icon: 'BarChart3' },
    { name: 'Excel', icon: 'Table' },
    { name: 'Streamlit', icon: 'Layout' },
    { name: 'Git', icon: 'GitBranch' },
    { name: 'Vercel', icon: 'Globe' },
    { name: 'VS Code', icon: 'Terminal' },
  ],

  experiences,
  certifications,
  featuredProjects,
  clientProjects,
  projects: allProjects,

  skills: [
    {
      category: 'Programming',
      iconName: 'Code',
      skills: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Java', 'C'],
    },
    {
      category: 'AI & ML',
      iconName: 'Brain',
      skills: [
        'Generative AI',
        'RAG',
        'Machine Learning',
        'Scikit-learn',
        'XGBoost',
        'Data Preprocessing',
        'Prompt Engineering',
      ],
    },
    {
      category: 'Data Analytics',
      iconName: 'BarChart2',
      skills: [
        'Excel',
        'Power BI',
        'Power Query',
        'Pandas',
        'Dashboarding',
        'Data Visualization',
      ],
    },
    {
      category: 'Web Development',
      iconName: 'Globe',
      skills: [
        'Next.js',
        'React.js',
        'FastAPI',
        'Flask',
        'HTML',
        'CSS',
        'Tailwind CSS',
      ],
    },
    {
      category: 'Databases',
      iconName: 'Database',
      skills: ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB'],
    },
    {
      category: 'Tools & Workflow',
      iconName: 'Wrench',
      skills: ['Git', 'GitHub', 'Streamlit', 'Vercel', 'VS Code', 'Jupyter'],
    },
  ] as SkillCategory[],
};
