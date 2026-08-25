export interface Project {
  id: string;
  title: string;
  category: 'qa' | 'fullstack' | 'ai' | 'ai+fullstack' | 'frontend';
  tags: string[];
  description: string;
  impact?: string;
  image?: string;
  demoUrl: string;
  githubUrl: string;
  metrics?: { label: string; value: string }[];
  highlights?: string[];
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  color: string;
  skills: string[];
}

export interface TimelineItem {
  year: string;
  title: string;
  role: string;
  description: string;
  badges: string[];
  icon: string;
}

export interface BentoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  colSpan: string; // Tailwind col span
  gradient: string;
  icon: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Jyoti",
    role: "Quality Analyst • Full Stack • AI Engineer",
    badge: "Available for 2026 QA & Frontend Developer Internship",
    heroHeading: "Hi, I'm Jyoti.",
    heroSubheading: "I build AI products, test software like a quality analyst, and design experiences people love.",
    heroDescription: "Quality-first engineer passionate about AI, Full Stack Development and modern automated testing.",
    aboutHeading: "Something More About Jyoti.",
    aboutBody: "I bridge the gap between bulletproof software quality and high-speed full-stack engineering. With a relentless mindset for edge-case detection, clean architecture, and modern AI INTEGRATION, I craft resilient web products and automated test suites that ensure flawless end-user experiences.",
    github: "https://github.com/jyotidxt",
    linkedin: "https://www.linkedin.com/in/jyoti-d-b2b4b2338",
    email: "dixit.jyoti004@gmail.com",
  },

  stats: [
    { label: "QA Projects Tested", value: 3, suffix: "+" },
    { label: "AI Products Built", value: 6, suffix: "+" },
    { label: "Full Stack Apps", value: 5, suffix: "+" },
    { label: "GitHub Repositories", value: 18, suffix: "+" },
  ],

  skillCategories: [
    {
      category: "Quality Analyst",
      iconName: "ShieldCheck",
      color: "from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-300",
      skills: [
        "Manual Testing",
        "Regression Testing",
        "Smoke Testing",
        "Sanity Testing",
        "Exploratory Testing",
        "API Testing",
        "SQL Testing",
      ],
    },
    {
      category: "Automation",
      iconName: "Cpu",
      color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-300",
      skills: ["Playwright (JS)", "Postman", "Jira"],
    },
    {
      category: "Frontend",
      iconName: "Layout",
      color: "from-pink-500/20 to-rose-500/20 border-pink-500/30 text-pink-300",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      category: "Backend",
      iconName: "Server",
      color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-300",
      skills: ["Node.js", "Express", "PostgreSQL", "Prisma", "REST APIs"],
    },
    {
      category: "AI & Workflows",
      iconName: "Sparkles",
      color: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-300",
      skills: ["Gemini API", "Prompt Engineering", "AI Workflows"],
    },
  ] as SkillCategory[],

  featuredQAProjects: [
    {
      id: "Qatalyst-ai",
      title: "Qatalyst AI",
      category: "qa",
      tags: ["AI", "QA", "Playwright", "Gemini API"],
      description: "AI-powered quality platform generating intelligent test suites, automated bug triaging, execution reports and visual risk heatmaps.",
      impact: "Reduced test scenario creation time by 75% and flagged critical race conditions prior to staging release.",
      demoUrl: "https://qatalyst-ai.vercel.app/",
      githubUrl: "https://github.com/jyotidxt/Qatalyst-AI",
      featured: true,
      metrics: [
        { label: "Test Coverage", value: "98.4%" },
        { label: "Execution Time", value: "1.2s / spec" },
        { label: "Bug Detection Rate", value: "94%" },
      ],
      highlights: [
        "Gemini API automated edge-case generator based on dynamic API contracts",
        "Playwright headless parallel execution dashboard with video artifacts",
        "Heatmap visualizer mapping application risk surface area",
      ],
    },
    {
      id: "neobank-qa",
      title: "NeoBank QA Suite",
      category: "qa",
      tags: ["Banking", "API Testing", "SQL Verification", "Playwright"],
      description: "Enterprise banking testing suite covering end-to-end transaction validation, database integrity checks, API load testing, and automated compliance verification.",
      impact: "Simulated 10,000 concurrent user ledger transfers with zero data mismatches across PostgreSQL database nodes.",
      demoUrl: "https://github.com/jyotidxt/NeoBank",
      githubUrl: "https://github.com/jyotidxt/NeoBank",
      featured: true,
      metrics: [
        { label: "API Endpoints Tested", value: "120+" },
        { label: "Data Accuracy", value: "90%" },
        { label: "Automated Suite Pass", value: "90.8%" },
      ],
      highlights: [
        "Postman & Playwright API test harness for OAuth2 & double-entry ledger security",
        "Automated SQL verification scripts querying cross-table ACID compliance",
        "Interactive analytics dashboard visualizing API response latency percentiles",
      ],
    },
    {
  id: "shopsphere",
  title: "ShopSphere",
  category: "qa",
  tags: ["E-Commerce", "Manual QA", "Postman", "Playwright"],
  description:
    "End-to-end quality assurance suite for an e-commerce platform covering authentication, search, cart, wishlist, checkout, API validation, and database verification.",
  impact:
    "Improved release confidence by achieving 96% functional test coverage and identifying critical checkout defects before deployment.",
  demoUrl: "https://github.com/jyotidxt/ShopSphere",
  githubUrl: "https://github.com/jyotidxt/ShopSphere",
  featured: true,
  metrics: [
    { label: "Test Cases Executed", value: "150+" },
    { label: "Critical Bugs Found", value: "30" },
    { label: "Regression Coverage", value: "96%" },
  ],
  highlights: [
    "Playwright automation for login, product search, cart, wishlist and checkout workflows",
    "Postman API validation with authentication, cart and order endpoint verification",
    "SQL-based database integrity checks ensuring consistency across users, orders and inventory",
  ],
},
  ] as Project[],

  fullStackProjects: [
      {
      id: "theme-forge-AI",
      title: "ThemeForge AI",
      category: "ai",
      tags: ["TypeScript", "Gemini", "Node.js", "Framer Motion"],
      description: "Generate Shopify storefronts from natural-language prompts, preview them live, edit sections with AI, and export production-ready themes.",
      impact: "Turned plain-English prompts into customizable, production-ready Shopify themes with live visual editing and instant export.",
      demoUrl: "https://theme-forge-ai.vercel.app/",
      githubUrl: "https://github.com/jyotidxt/ThemeForge_AI",
    },
    {
      id: "veriHire",
      title: "VeriHire - AI cAareer Intelligence Platform",
      category: "ai+fullstack",
      tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      description: "An AI-powered Chrome Extension and Full Stack SaaS platform that helps job seekers analyze opportunities, evaluate trust signals, optimize resumes, prepare for interviews, and manage their entire job search journey—all from one place.",
      impact: "Instead of copying and pasting job descriptions into an AI chatbot, VeriHire works directly inside supported job portals such as LinkedIn. The extension detects job listings, extracts relevant information, performs intelligent analysis, and seamlessly connects with the SaaS dashboard.",
      demoUrl: "https://veri-hire-web.vercel.app/",
      githubUrl: "https://github.com/jyotidxt/veriHire",
    },
     {
      id: "vechicleBookingFigma",
      title: "Vechicle Bokking Figma to React code",
      category: "frontend",
      tags: ["React", "Tailwind"],
      description: "AI-driven voice and conversational business management suite empowering localized business with automated CRM and sales analytics.",
      impact: "Pixel-perfect conversion of a complete Figma vehicle booking design into a fully responsive React application.",
      demoUrl: "https://vehicle-booking-figma-react-code.vercel.app/",
      githubUrl: "https://github.com/jyotidxt/VehicleBookingFigma-ReactCode",
    },

    {
      id: "redditChromeExtension",
      title: "Reddit Chrome Extension",
      category: "fullstack",
      tags: ["React", "Gemini API", "Node.js", "Tailwind"],
      description: "A powerful Chrome extension designed to elevate your Reddit experience. By leveraging the power of AI, this extension filters out noise, highlights high-quality content, and assists in generating meaningful interactions for both posts and comments directly within your browser.",
      impact: "Easy to use extension which helps u easily find any particular post or comments fast and directly",
      demoUrl: "https://github.com/jyotidxt/reddit-chromeExtension",
      githubUrl: "https://github.com/jyotidxt/reddit-chromeExtension",
    },
     {
      id: "AIJobAgent",
      title: "AI Job Application Agent",
      category: "ai+fullstack",
      tags: ["Next.js", "React", "Supabase", "Browserbase", "Antigravity AI"],
      description: "An AI-powered job application platform that helps job seekers automate and organize their job search. Upload your resume, discover matching opportunities, track applications, save jobs, and let an AI-powered browser agent apply to jobs faster.",
      impact: "Reduced the manual job search process by combining AI matching, application tracking, and automated browser-based job applications.",
      demoUrl: "https://ai-job-application-agent-mu.vercel.app/",
      githubUrl: "https://github.com/jyotidxt/AI_jobApplication-agent",
    },
    {
      id: "bolobiz",
      title: "BoloBiz",
      category: "ai",
      tags: ["React", "Gemini API", "Node.js", "Tailwind"],
      description: "AI-driven voice and conversational business management suite empowering localized business with automated CRM and sales analytics.",
      impact: "AI business assistant helping local shop owners manage sales, credit, inventory, and business insights in one place",
      demoUrl: "https://bolobiz.vercel.app",
      githubUrl: "https://github.com/jyotidxt/BoloBiz",
    },
    
  ] as Project[],

  timeline: [
    {
      year: "2023 - 2027",
      title: "B-TECH(CSE) and QA Engineering Foundation",
      role: "Quality Analyst & Manual Tester",
      description: "Studied btech fundamental subjects and exploring testing methodologies, test plan creation, bug lifecycle tracking in Jira, and rigorous API validation via Postman and SQL.",
      badges: ["Manual QA", "Postman", "SQL", "Jira"],
      icon: "ShieldAlert",
    },
    {
      year: "2024 - 2025",
      title: "Frontend Craft & Automation Expansion",
      role: "Full Stack Developer & Test Automation",
      description: "Scaled into Playwright automated testing, React 19, Next.js, and modern UI design principles with Tailwind CSS and Framer Motion.",
      badges: ["Playwright", "Next.js", "TypeScript", "Tailwind"],
      icon: "Code2",
    },
    {
      year: "2025 - Present",
      title: "AI Workflows & Product Engineering",
      role: "AI Engineer & Quality Architect",
      description: "Combined LLMs (Gemini API), autonomous test generators, and micro-frontend architectures to create self-healing web systems.",
      badges: ["Gemini API", "AI QA", "R3F", "Three.js"],
      icon: "Sparkles",
    },
    {
      year: "2026 Target",
      title: "Internship Preparation 2026",
      role: "QA & Frontend Developer Candidate",
      description: "Seeking a high-impact QA / Software Engineering internship to deliver robust product features and automated test infrastructure.",
      badges: ["Ready for 2026 Internship", "Full Stack QA"],
      icon: "Rocket",
    },
  ] as TimelineItem[],

  bentoGrid: [
    {
      id: "ai-products",
      title: "AI Products",
      subtitle: "LLM-driven automation",
      description: "Creating conversational bots, intelligent test scenario generators, and multi-agent workflow tools powered by Gemini API.",
      tag: "Generative AI",
      colSpan: "md:col-span-2",
      gradient: "from-purple-900/40 via-purple-600/20 to-transparent",
      icon: "Bot",
    },
    {
      id: "quality-eng",
      title: "Quality Engineering",
      subtitle: "Zero-flaw guarantee",
      description: "Building automated Playwright pipelines, Postman collection test runners, and exploratory test frameworks.",
      tag: "Bulletproof QA",
      colSpan: "md:col-span-1",
      gradient: "from-blue-900/40 via-cyan-600/20 to-transparent",
      icon: "CheckCircle2",
    },
    {
      id: "beautiful-ui",
      title: "Beautiful UI / UX",
      subtitle: "Micro-interactions & 3D",
      description: "Crafting modern glassmorphic designs, spring physics animations, and immersive 3D canvas experiences.",
      tag: "Apple x Linear Vibe",
      colSpan: "md:col-span-1",
      gradient: "from-pink-900/40 via-rose-600/20 to-transparent",
      icon: "LayoutTemplate",
    },
    {
      id: "prompt engineering",
      title: "Prompt Engineering",
      subtitle: "Era of AI ",
      description: "Designing structured AI prompts to generate accurate, reliable, and context-aware outputs from large language models.",
      tag: "fast and good quality web applications",
      colSpan: "md:col-span-2",
      gradient: "from-emerald-900/40 via-teal-600/20 to-transparent",
      icon: "Robot",
    },
    {
      id: "product-design",
      title: "Product Design",
      subtitle: "User-centric empathy",
      description: "Translating wireframe concepts into production interfaces that balance aesthetic elegance with high usability.",
      tag: "Design Craftsmanship",
      colSpan: "md:col-span-2",
      gradient: "from-amber-900/40 via-orange-600/20 to-transparent",
      icon: "Palette",
    },
    {
      id: "automation",
      title: "Continuous Testing",
      subtitle: "CI/CD & Risk Heatmaps",
      description: "Integrating GitHub Actions, automated smoke checks, and regression test reports before every deployment.",
      tag: "Continuous QA",
      colSpan: "md:col-span-1",
      gradient: "from-cyan-900/40 via-blue-600/20 to-transparent",
      icon: "Workflow",
    },
  ] as BentoItem[],
};
