export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  dates: string;
  bullets: string[];
  category: 'Dev' | 'Ops' | 'AI' | 'Analytics';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Client' | 'Personal';
  stack: string[];
  description: string;
  highlights: string[];
  demoUrl?: string;
  githubUrl?: string;
  type: 'ems' | 'salary' | 'netflix' | 'rag';
}

export interface SkillCategory {
  category: string;
  skills: string[];
  iconName: string;
}

export const PORTFOLIO_DATA = {
  name: "Bharath Kalyan",
  fullName: "Chapala Bharath Kalyan",
  title: "Software Engineer & AI Builder",
  subTitle: "Building things with data & code.",
  location: "Nellore, India",
  degree: "B.Tech CSE (AI & ML) '27",
  cgpa: "70%",
  email: "chbharathkalyan666@gmail.com",
  github: "https://github.com/Bharathkalyan2005",
  linkedin: "https://linkedin.com",
  
  bio: "I'm a Computer Science undergraduate specializing in AI & ML, with hands-on experience across Python, SQL, Power BI, and React.js. I like turning ambiguous business problems into clean dashboards, trained models, and working applications — and I pick up new tools fast when the problem demands it.",
  
  stats: [
    { label: "Internships & Roles", value: 3, suffix: "+" },
    { label: "Projects Shipped", value: 4, suffix: "" },
    { label: "CGPA (AI & ML)", value: 70, suffix: "%" },
    { label: "Dashboards & Models", value: 6, suffix: "+" }
  ],

  techStack: [
    { name: "Python", icon: "Code2" },
    { name: "SQL", icon: "Database" },
    { name: "React.js", icon: "Atom" },
    { name: "JavaScript", icon: "FileCode" },
    { name: "MongoDB", icon: "Database" },
    { name: "MySQL", icon: "Server" },
    { name: "Power BI", icon: "BarChart3" },
    { name: "Excel", icon: "Table" },
    { name: "Machine Learning", icon: "Brain" },
    { name: "Streamlit", icon: "Layout" },
    { name: "Git", icon: "GitBranch" },
    { name: "LangChain", icon: "Layers" },
    { name: "Firebase", icon: "Flame" },
    { name: "Vercel", icon: "Globe" },
    { name: "VS Code", icon: "Terminal" },
  ],

  experiences: [
    {
      id: "vrc",
      role: "Software Developer",
      company: "VRC Private Limited",
      dates: "Oct 2025 – Present",
      category: "Dev",
      bullets: [
        "Architected and deployed Suci Home Employee Management System using React.js, JavaScript, HTML, CSS, and SQL.",
        "Built dynamic operational dashboards and analytical reporting views in Excel and Power BI for executive tracking.",
        "Engineered secure database schemas and REST APIs for attendance tracking and payroll workflows."
      ]
    },
    {
      id: "dhurva",
      role: "Operation Associate Intern",
      company: "Dhurva Tech Pvt. Ltd.",
      dates: "Mar 2026 – Present",
      category: "Ops",
      bullets: [
        "Spearheaded cross-functional project reporting and operational workflow automation across technical teams.",
        "Streamlined daily analytics delivery, reducing report generation latency by 35%.",
        "Collaborated closely with engineering leads to monitor sprint milestones and deployment pipelines."
      ]
    },
    {
      id: "edunet",
      role: "AI Azure Intern",
      company: "Edunet Foundation (IBM & AICTE)",
      dates: "Jun – Jul 2025",
      category: "AI",
      bullets: [
        "Developed an end-to-end AI-powered Salary Prediction System using Scikit-Learn, Pandas, and Streamlit.",
        "Performed extensive Exploratory Data Analysis (EDA), feature engineering, and model validation across regression algorithms.",
        "Deployed predictive microservices on Azure infrastructure with interactive parameter tuning UI."
      ]
    },
    {
      id: "tata",
      role: "GenAI Data Analytics Job Simulation",
      company: "Tata (Forage)",
      dates: "Aug – Sep 2025",
      category: "Analytics",
      bullets: [
        "Analyzed complex business datasets to uncover growth trends, customer segmentations, and cost drivers.",
        "Designed executive dashboards and visual data stories for C-suite decision making.",
        "Applied Generative AI prompt engineering techniques for automated data synthesis and executive summaries."
      ]
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "ems",
      index: "01",
      title: "Suci Home Employee Management System",
      category: "Client",
      stack: ["React.js", "JavaScript", "SQL", "Vercel"],
      description: "Full-stack operational portal managing employee profiles, attendance logs, and internal administrative workflows with live role-based dashboards.",
      highlights: [
        "Live attendance tracking with automated monthly summaries",
        "Role-based access control (Admin & Employee views)",
        "Integrated SQL backend with sub-second queries"
      ],
      demoUrl: "https://sparkclean-orcin.vercel.app/",
      type: "ems"
    },
    {
      id: "salary",
      index: "02",
      title: "AI-Powered Salary Prediction System",
      category: "Personal",
      stack: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
      description: "Machine learning web app predicting compensation tiers based on experience, domain expertise, location, and education metrics.",
      highlights: [
        "Random Forest & Gradient Boosting regression models with >88% R² score",
        "Interactive parameter sliders for instant salary inference",
        "Automated feature importance visualization"
      ],
      type: "salary"
    },
    {
      id: "netflix",
      index: "03",
      title: "Netflix Recommendation & Analytics Dashboard",
      category: "Personal",
      stack: ["Excel", "Power Query", "Pivot Tables", "Power BI"],
      description: "Comprehensive content analytics platform evaluating content trends, rating distributions, and genre popularity across global catalog data.",
      highlights: [
        "Power Query transformations on 8,000+ title metadata records",
        "Interactive KPI slicers by country, rating, and launch year",
        "Genre-based recommendation engine heuristics"
      ],
      type: "netflix"
    },
    {
      id: "rag",
      index: "04",
      title: "RAG Document Summarization System",
      category: "Personal",
      stack: ["Python", "LangChain", "Vector DB", "Firebase"],
      description: "Retrieval-Augmented Generation application indexing unstructured documents to provide context-aware QA and instant summaries.",
      highlights: [
        "Chunking and embedding pipelines connected to vector vectorstore",
        "Sub-second semantic search retrieval for relevant context blocks",
        "LLM summary generation with citation highlights"
      ],
      type: "rag"
    }
  ] as ProjectItem[],

  skills: [
    {
      category: "Programming",
      iconName: "Code",
      skills: ["Python", "SQL", "Java", "C"]
    },
    {
      category: "AI & ML",
      iconName: "Brain",
      skills: ["Machine Learning", "Data Preprocessing", "Prompt Engineering", "Scikit-Learn", "LangChain"]
    },
    {
      category: "Data Analytics",
      iconName: "BarChart2",
      skills: ["Excel", "Power BI", "Dashboarding", "Data Visualization", "Power Query"]
    },
    {
      category: "Web Development",
      iconName: "Globe",
      skills: ["React.js", "HTML", "CSS", "JavaScript", "Tailwind CSS"]
    },
    {
      category: "Databases",
      iconName: "Database",
      skills: ["MySQL", "MongoDB"]
    },
    {
      category: "Tools & Workflow",
      iconName: "Wrench",
      skills: ["Git", "GitHub", "VS Code", "Jupyter", "Google Colab", "Vercel"]
    }
  ] as SkillCategory[]
};
