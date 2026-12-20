/**
 * Centralized Portfolio Data for Pragya Mishra
 *
 * Synced with Pragya Mishra's uploaded resume PDF, real portraits,
 * HCLTech Campus Ambassador photo, and GfG 160 certificate.
 */

export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
}

export interface SiteConfig {
  name: string;
  brandLabel: string;
  roleLine: string;
  heroHeadingLead: string;
  heroHeadingAccent: string;
  heroSubtitle: string;
  availability: string;
  portraitUrl: string;
  portraitAlt: string;
  hclPhotoUrl: string;
  hclPhotoAlt: string;
  gfgCertificateUrl: string;
  gfgCertificateAlt: string;
  resumeUrl: string;
  resumeFileName: string;
  contactFormEndpoint: string;
  socials: SocialLinks;
  education: {
    degree: string;
    institution: string;
    institutionShort: string;
    duration: string;
    currentStanding: string;
    cgpa: string;
    graduationYear: string;
    schooling: Array<{
      level: string;
      school: string;
      score: string;
      year: string;
    }>;
  };
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  icon: 'code' | 'cpu' | 'brain' | 'layers' | 'cloud';
  skills: string[];
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: string;
  timeline?: string;
  summary: string;
  problemStatement: string;
  solution: string;
  workflowSteps: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  keyFeatures: string[];
  techStack: string[];
  imageUrl?: string;
  imageAlt: string;
  screenshotFrame?: boolean;
  artworkVariant?: 'averra' | 'intervora' | 'trustforge';
  githubUrl: string;
  liveDemoUrl: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  meta: string;
  description: string;
  photoUrl?: string;
  photoAlt?: string;
  featured?: boolean;
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  highlight?: string;
  icon: 'award' | 'briefcase' | 'trophy' | 'sparkles' | 'code' | 'star';
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  description: string;
  credentialUrl: string;
  accentMark: string;
  imageUrl?: string;
  imageAlt?: string;
  pdfUrl?: string;
}

export interface BeyondItem {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'terminal' | 'sparkles' | 'layers' | 'users';
}

export const PERSONAL_EXTRAS = {
  heading: 'A Little More About Me',
  languages: ['Hindi', 'English', 'French'],
  interests: [
    'Competitive Programming',
    'AI Innovation',
    'Painting',
    'Singing',
    'Learning Languages',
    'Building Projects',
  ],
};

export const SITE_CONFIG: SiteConfig = {
  name: 'Pragya Mishra',
  brandLabel: 'Pragya Mishra',
  roleLine: 'Computer Science Undergraduate | Developer | AI Enthusiast',
  heroHeadingLead: 'Turning Complex Problems Into',
  heroHeadingAccent: 'Intelligent Solutions.',
  heroSubtitle:
    "I'm Pragya, a Computer Science undergraduate who loves building software, exploring AI and solving challenging problems. From multi-agent systems to competitive programming, I enjoy turning ideas into working solutions.",
  availability: 'Open to Software & AI Internships',
  portraitUrl: '/assets/aistudio/portfolio_0386db6f.png',
  portraitAlt: 'Portrait of Pragya Mishra, B.Tech CSE student at PSIT',
  hclPhotoUrl: '/assets/aistudio/image_247b74fd.png',
  hclPhotoAlt: 'Pragya Mishra at the HCLTech Campus Playlist event as a Campus Ambassador',
  gfgCertificateUrl: '/assets/aistudio/_170B8D5E-0EC5-410D-AC97-802548FA6ABF__3340a1ba.png',
  gfgCertificateAlt: 'GeeksforGeeks GfG 160 - 160 Days of Problem Solving certificate awarded to Pragya Mishra',
  resumeUrl: '/assets/aistudio/PRAGYA_MISHRA._76d06c8e.pdf',
  resumeFileName: 'Pragya_Mishra_Resume.pdf',
  contactFormEndpoint: 'https://formsubmit.co/ajax/pragya.mishra.0806@gmail.com',
  socials: {
    github: 'https://github.com/pragyamishra2006/',
    linkedin: 'https://www.linkedin.com/in/pragya-mishra',
    leetcode: 'https://leetcode.com/u/pragyamishra08/',
    email: 'pragya.mishra.0806@gmail.com',
  },
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'Pranveer Singh Institute of Technology (PSIT), Kanpur',
    institutionShort: 'PSIT',
    duration: '2024–2028',
    currentStanding: 'Currently 3rd Year · 5th Semester',
    cgpa: '8.7 / 10',
    graduationYear: '2028',
    schooling: [
      {
        level: 'Class XII (ISC)',
        school: 'Dr. Virendra Swarup Education Centre, Kanpur',
        score: '88.25%',
        year: '2024',
      },
      {
        level: 'Class X (ICSE)',
        school: 'Dr. Virendra Swarup Education Centre, Kanpur',
        score: '92.80%',
        year: '2022',
      },
    ],
  },
};

export const HERO_CODE_SNIPPET = [
  'class ReasoningAgent:',
  '    def investigate(self, signal):',
  '        context = self.gather_logs(signal)',
  '        hypotheses = self.rank_causes(context)',
  '        return self.propose_fix(hypotheses[0])',
];

export const ABOUT_STORY = {
  heading: 'Curiosity brought me here. Building keeps me going.',
  paragraphs: [
    "I'm Pragya Mishra, a Computer Science undergraduate at Pranveer Singh Institute of Technology (PSIT), passionate about software development, problem-solving and exploring the evolving world of Artificial Intelligence. I enjoy turning ideas into practical solutions through code, continuous experimentation and learning.",
    'My interests lie in Software Engineering, Machine Learning and Agentic AI, where I explore intelligent systems, multi-agent architectures and innovative applications of technology. I also enjoy competitive programming and challenging myself with problems that strengthen my analytical and logical thinking.',
    "Beyond technology, I'm someone who loves expressing creativity through painting and singing. I believe in staying curious, embracing challenges and growing a little every day.",
  ],
  journeySteps: [
    {
      index: '01',
      title: 'Core Foundations',
      description: 'Strong grounding in C++, Python, Java, DSA, OS, DBMS, Computer Networks, and OOP.',
    },
    {
      index: '02',
      title: 'Competitive Consistency',
      description: '1000+ LeetCode problems, Rank 35,000, 200+ day streak, 1733 rating, and 5-star HackerRank coder.',
    },
    {
      index: '03',
      title: 'Agentic AI & Systems',
      description: 'Building multi-agent AIOps, crop intelligence, RAG interview tools, auth analysis, and FinOps agents.',
    },
    {
      index: '04',
      title: 'Leadership & Experience',
      description: '6-month intern at EduFutura, HCLTech Campus Ambassador (from 8,000+ applicants), and SmartED Ambassador.',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core languages for algorithms, backend logic, automation, and structured data querying.',
    icon: 'code',
    skills: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'cs-core',
    label: 'Computer Science',
    description: 'Foundational systems and algorithmic theory behind dependable, scalable software.',
    icon: 'cpu',
    skills: [
      'Data Structures & Algorithms',
      'Operating System',
      'DBMS',
      'Computer Network',
      'Complexity Analysis',
      'OOP',
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML & Observability',
    description: 'Intelligent models, RAG pipelines, multi-agent systems, and production telemetry.',
    icon: 'brain',
    skills: [
      'Machine Learning',
      'Computer Vision',
      'Generative AI',
      'Agentic AI',
      'Multi-Agent Systems',
      'LangChain',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
    ],
  },
  {
    id: 'development',
    label: 'Backend & Development',
    description: 'Modern web apps, APIs, vector/SQL/NoSQL storage, and testing workflows.',
    icon: 'layers',
    skills: [
      'React.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'MongoDB',
      'MySQL',
      'ChromaDB',
      'Unit & Integration Testing',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Distributed Tools',
    description: 'Platforms and tooling for resilient microservices, containers, and shipping code.',
    icon: 'cloud',
    skills: [
      'AWS',
      'Microservices',
      'Fault Tolerance',
      'Docker',
      'Linux',
      'Git',
      'GitHub',
      'Postman',
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'rootlens',
    number: '01',
    name: 'RootLens',
    subtitle: 'Multi-Agent AI System for Automated Root Cause Analysis',
    category: 'Multi-Agent AIOps · Incident Diagnosis',
    timeline: 'Dec 2026 – Present',
    summary:
      'A multi-agent AIOps platform built with Python and FastAPI to investigate distributed microservice incidents through log, metric, and trace correlation.',
    problemStatement:
      'When distributed microservices degrade, engineers lose critical recovery time manually correlating fragmented logs, metrics, and request traces across interconnected services.',
    solution:
      'RootLens coordinates specialized LLM agents over OpenTelemetry, Prometheus, and Grafana telemetry to investigate failures, run root-cause verification across fault-injection scenarios, and support automated recovery workflows.',
    workflowSteps: [
      {
        step: '01',
        title: 'Correlate Telemetry',
        detail: 'Aggregates logs, metrics, and traces across distributed services via OpenTelemetry.',
      },
      {
        step: '02',
        title: 'Verify Root Cause',
        detail: 'Evaluates incidents against 4 fault-injection scenarios with synthetic telemetry.',
      },
      {
        step: '03',
        title: 'Assess Recovery',
        detail: 'Supports automated failure detection, timeout handling, and recovery workflows.',
      },
    ],
    keyFeatures: [
      'Multi-agent AIOps platform using Python and FastAPI for microservice incident investigation',
      'Unified log, metric, and trace correlation across Prometheus, Grafana, and OpenTelemetry',
      '4 fault-injection scenarios with synthetic telemetry and root-cause verification',
      'Automated failure detection, timeout handling, and recovery workflow evaluation',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'LLMs',
      'Agentic AI',
      'Docker',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
    ],
    imageUrl: '/src/assets/images/rootlens_warm_editorial_1797700180096.jpg',
    imageAlt: 'Sculptural glass prism and copper arcs illustration representing RootLens multi-agent diagnosis',
    githubUrl: 'https://github.com/pragyamishra2006/RootLens-Multi-Agent-AI-System-for-Automated-Root-Cause-Analysis',
    liveDemoUrl: '',
  },
  {
    id: 'averra-ai',
    number: '02',
    name: 'Averra AI',
    subtitle: 'Satellite-Based Crop Intelligence Platform',
    category: 'Machine Learning · Computer Vision · GIS',
    timeline: 'June 2026 – Nov 2026',
    summary:
      'An AI-powered crop monitoring platform analyzing 847+ hectares using Sentinel-1 SAR and Sentinel-2 imagery, NDVI, Random Forest, and computer vision.',
    problemStatement:
      'Monitoring crop health and moisture variability across large agricultural tracts manually is slow, error-prone, and difficult to scale consistently.',
    solution:
      'Averra AI combines satellite remote sensing (Sentinel-1 SAR and Sentinel-2) with NDVI computation, Random Forest classification, and computer vision to generate automated crop health maps, moisture trends, and insights at 92.4% model accuracy.',
    workflowSteps: [
      {
        step: '01',
        title: 'Satellite Ingestion',
        detail: 'Combines Sentinel-1 SAR and Sentinel-2 multispectral imagery over 847+ hectares.',
      },
      {
        step: '02',
        title: 'ML & Vision Modeling',
        detail: 'Extracts NDVI indicators and runs Random Forest & computer vision classification.',
      },
      {
        step: '03',
        title: 'Automated Reporting',
        detail: 'Delivers NDVI health maps, moisture trends, and classification reports at 92.4% accuracy.',
      },
    ],
    keyFeatures: [
      'Crop health analysis across 847+ hectares using Sentinel-1 SAR and Sentinel-2 imagery',
      'NDVI computation paired with Random Forest and computer vision pipelines',
      'Automated reporting for NDVI health maps, moisture trends, and crop classification',
      'Achieved 92.4% model accuracy for crop classification insights',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Python',
      'GIS',
      'Machine Learning',
      'Computer Vision',
      'Sentinel-1 SAR',
      'Sentinel-2',
      'NDVI',
    ],
    imageUrl: '/assets/aistudio/_F865FF17-B159-4370-B114-7C49B5834101__6e3f98c0.png',
    screenshotFrame: true,
    imageAlt: 'Averra AI sustainable agriculture and smart farming preview',
    githubUrl: 'https://github.com/pragyamishra2006/Averra-AI-Intelligent-Agriculture-Crop-Monitoring-Platform',
    liveDemoUrl: 'https://averra-ai-intelligent-agriculture-c.vercel.app/',
  },
  {
    id: 'intervora',
    number: '03',
    name: 'Intervora',
    subtitle: 'AI-Powered Mock Interview Platform',
    category: 'RAG · Generative AI · Document Intelligence',
    timeline: 'Jan 2026 – April 2026',
    summary:
      'A Retrieval-Augmented Generation (RAG) mock interview platform delivering personalized questions and context-aware answers with ~95% retrieval accuracy and 70% faster responses.',
    problemStatement:
      'Generic interview prep tools ask static questions disconnected from a candidate’s actual resume, target role, or uploaded technical materials.',
    solution:
      'Intervora pairs LangChain, ChromaDB, HuggingFace Embeddings, and Ollama with a semantic document intelligence pipeline to ground personalized interview questions and feedback in relevant context.',
    workflowSteps: [
      {
        step: '01',
        title: 'Embed & Index',
        detail: 'Indexes user documents into ChromaDB using HuggingFace vector embeddings.',
      },
      {
        step: '02',
        title: 'Semantic Retrieval',
        detail: 'Retrieves relevant context at ~95% retrieval accuracy via RAG orchestration.',
      },
      {
        step: '03',
        title: 'Context-Aware Practice',
        detail: 'Generates tailored questions and responses while reducing response time by 70%.',
      },
    ],
    keyFeatures: [
      'Personalized mock interview questions grounded in Retrieval-Augmented Generation (RAG)',
      'Scalable semantic search and vector embedding pipeline with ChromaDB and HuggingFace',
      'Achieved ~95% retrieval accuracy on document intelligence queries',
      'Reduced response time by 70% through optimized local/LLM retrieval workflows',
    ],
    techStack: [
      'Python',
      'Streamlit',
      'LangChain',
      'ChromaDB',
      'HuggingFace Embeddings',
      'Ollama',
    ],
    imageUrl: '/assets/aistudio/_8C23EE52-0950-44E4-8036-344C89128BDA__8b4bd6d5.png',
    screenshotFrame: true,
    imageAlt: 'Intervora AI-powered mock interview platform interface',
    githubUrl: 'https://github.com/pragyamishra2006/Intervora',
    liveDemoUrl: 'https://intervora.vercel.app/',
  },
  {
    id: 'trustforge',
    number: '04',
    name: 'TrustForge',
    subtitle: 'AI Authentication Analyzer',
    category: 'AI Security · Authentication Analysis',
    summary:
      'An AI-powered authentication analyzer designed to evaluate authentication workflows, examine verification signals, and help surface potential security risks.',
    problemStatement:
      'Modern web and API applications rely on multi-layered authentication flows where subtle misconfigurations, weak verification patterns, or anomalous access behaviors can compromise trust.',
    solution:
      'TrustForge applies intelligent analysis to inspect authentication flows and verification signals, helping developers spot potential weaknesses and improve identity security posture with clear findings.',
    workflowSteps: [
      {
        step: '01',
        title: 'Inspect Flows',
        detail: 'Reviews authentication steps, session patterns, and verification checkpoints.',
      },
      {
        step: '02',
        title: 'Analyze Signals',
        detail: 'Uses AI-assisted evaluation to detect anomalies and potential configuration gaps.',
      },
      {
        step: '03',
        title: 'Report Guidance',
        detail: 'Produces clear, structured observations supporting stronger authentication hygiene.',
      },
    ],
    keyFeatures: [
      'AI-assisted review of application authentication workflows and flows',
      'Detection of suspicious patterns or potential verification weaknesses',
      'Structured analytical summaries aimed at developer remediation',
      'Designed around clarity, transparency, and practical security checks',
    ],
    techStack: ['Python', 'AI Analysis', 'Authentication Security', 'REST APIs'],
    imageUrl: '/assets/aistudio/_8535905E-7D3D-42DB-9EC2-BDABE231FF5F__b2e18dae.png',
    screenshotFrame: true,
    imageAlt: 'TrustForge GitHub repository authenticity analyzer interface',
    githubUrl: 'https://github.com/pragyamishra2006/TrustForge-GitHub-Repository-Authenticity-Analyzer',
    liveDemoUrl: 'https://trust-forge-git-hub-repository-auth.vercel.app/',
  },
  {
    id: 'finagent',
    number: '05',
    name: 'FinAgent',
    subtitle: 'AI Cloud Cost Monitoring Agent Using Agentic AI',
    category: 'Agentic AI · Cloud FinOps',
    summary:
      'An intelligent cloud cost monitoring agent designed to track expenditure, detect cost anomalies, identify underutilized resources, and recommend optimization strategies.',
    problemStatement:
      'Cloud expenditure expands quickly across services, making it difficult for teams to catch idle compute, cost drift, or unexpected spend spikes before budgets escalate.',
    solution:
      'FinAgent uses an agentic AI workflow to monitor cloud cost patterns, isolate anomalous spending signals, identify underutilized resources, and propose actionable optimization steps.',
    workflowSteps: [
      {
        step: '01',
        title: 'Monitor Spend',
        detail: 'Observes cloud usage and expenditure signals across infrastructure services.',
      },
      {
        step: '02',
        title: 'Detect Waste',
        detail: 'Flags cost anomalies, spending drift, and underutilized cloud assets.',
      },
      {
        step: '03',
        title: 'Recommend Optimization',
        detail: 'Generates prioritized cloud cost-saving recommendations for engineering review.',
      },
    ],
    keyFeatures: [
      'Automated monitoring of cloud expenditure patterns across services',
      'Anomaly detection for unexpected spending spikes and budget drift',
      'Detection of idle or underutilized cloud resources',
      'Actionable optimization strategies with clear engineering rationale',
    ],
    techStack: ['Python', 'Agentic AI', 'Generative AI', 'AWS', 'REST APIs'],
    imageUrl: '/assets/aistudio/image_11f5b940.png',
    screenshotFrame: true,
    imageAlt: 'FinAgent AI cloud cost monitoring and FinOps dashboard interface',
    githubUrl: 'https://github.com/pragyamishra2006/FinAgent-AI-Powered-Cloud-Cost-Monitoring-Agent',
    liveDemoUrl: '',
  },
];

export const CODING_STATS = [
  {
    id: 'problems',
    target: 1000,
    suffix: '+',
    label: 'LeetCode Problems Solved',
    detail: 'Contest Rating 1733 · Strong DSA fluency',
  },
  {
    id: 'streak',
    target: 200,
    suffix: '+',
    label: 'Day LeetCode Streak',
    detail: 'Consistent daily problem-solving habit',
  },
  {
    id: 'rank',
    target: 35000,
    prefix: '',
    suffix: '',
    label: 'LeetCode Rank',
    detail: 'Active weekly contest participant',
  },
  {
    id: 'hackerrank',
    target: 5,
    suffix: '★',
    label: 'Star Coder · HackerRank',
    detail: 'Python, C++, SQL & Problem Solving',
  },
];

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    id: 'edufutura',
    role: 'Intern',
    organization: 'EduFutura',
    meta: '6 Months Internship',
    description:
      'Completed a 6-month internship contributing to practical engineering and educational technology workflows.',
  },
  {
    id: 'hcltech-ambassador',
    role: 'Campus Ambassador',
    organization: 'HCLTech',
    meta: 'Selected from 8,000+ applicants',
    description:
      'Selected as HCLTech Campus Ambassador out of 8,000+ applicants nationwide, representing HCLTech initiatives on campus.',
    photoUrl: '/assets/aistudio/image_247b74fd.png',
    photoAlt: 'Pragya Mishra at the HCLTech Campus Playlist event wearing her HCLTech lanyard',
    featured: true,
  },
  {
    id: 'smarted-ambassador',
    role: 'Campus Ambassador',
    organization: 'SmartED',
    meta: 'Leadership & Outreach',
    description:
      'Serving as SmartED Campus Ambassador, connecting students with technical learning initiatives and community programs.',
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'hcltech-highlight',
    title: 'HCLTech Campus Ambassador',
    category: 'National Selection',
    highlight: '8,000+ applicants',
    description: 'Selected as HCLTech Campus Ambassador from over 8,000+ applicants.',
    icon: 'award',
  },
  {
    id: 'hackerrank-5star',
    title: '5-Star Coder on HackerRank',
    category: 'Competitive Programming',
    highlight: '5★ Rated',
    description: 'Earned 5-star badges in Python, C++, SQL, and Problem Solving on HackerRank.',
    icon: 'star',
  },
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRID 8.0 Semi-Finalist',
    category: 'National Hackathon',
    description: 'Recognized as a Semi-Finalist in Flipkart’s national-level engineering hackathon.',
    icon: 'trophy',
  },
  {
    id: 'amazon-hackon',
    title: 'HackOn With Amazon 6.0 Final Round',
    category: 'National Hackathon',
    description: 'Advanced to the Final Round of Amazon India’s national-level hackathon.',
    icon: 'sparkles',
  },
  {
    id: 'isro-hackathon',
    title: 'ISRO Antariksh Hackathon',
    category: 'Participation',
    description: 'Participated in ISRO’s Antariksh Hackathon organized by the Indian Space Research Organization.',
    icon: 'code',
  },
  {
    id: 'cummins-internship',
    title: 'Cummins Internship Selection',
    category: 'Selection',
    description: 'Selected in the Cummins Internship Program.',
    icon: 'briefcase',
  },
  {
    id: 'tcs-tech-day',
    title: 'TCS Tech Day AI Hackathon Selection',
    category: 'Hackathon Selection',
    description: 'Selected for the TCS Tech Day AI Hackathon.',
    icon: 'sparkles',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'gfg-160',
    title: 'GfG 160 – 160 Days of Problem Solving',
    issuer: 'GeeksforGeeks',
    description:
      'Awarded in recognition of dedication, consistency, and successful completion of 160 days of structured problem solving.',
    credentialUrl: '',
    accentMark: 'GfG',
    imageUrl: '/assets/aistudio/_170B8D5E-0EC5-410D-AC97-802548FA6ABF__3340a1ba.png',
    imageAlt: 'GeeksforGeeks GfG 160 Days of Problem Solving certificate for Pragya Mishra',
  },
  {
    id: 'hcltech-ai-future',
    title: 'AI Skills for the Future Masterclass',
    issuer: 'HCLTech × The Economic Times',
    date: 'August 8, 2026',
    description:
      'Focused masterclass conducted by HCLTech in collaboration with The Economic Times covering modern AI skills.',
    credentialUrl: '',
    accentMark: 'HCL',
    imageUrl: '/assets/aistudio/HCLTech_AI_Masterclass_b8d12de1.png',
    imageAlt: 'HCLTech and The Economic Times AI Skills for the Future Masterclass certificate for Pragya Mishra',
  },
  {
    id: 'aws-ml',
    title: 'AWS Academy Graduate – Machine Learning Foundations',
    issuer: 'AWS Academy',
    date: '10 Feb 2026',
    description:
      '20-hour training badge covering machine learning workflows, core algorithms, and cloud ML services on AWS.',
    credentialUrl: 'https://www.credly.com/go/DL5gx2a5',
    accentMark: 'AWS',
    imageUrl: '/assets/certificates/aws_ml_foundations.png',
    imageAlt: 'AWS Academy Graduate Machine Learning Foundations certificate for Pragya Mishra',
    pdfUrl: '/assets/aistudio/AWS_Academy_Graduate_Machine_Learning_Foundations_credly_939a5eda.pdf',
  },
  {
    id: 'ibm-genai',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM SkillsBuild',
    date: '11 Dec 2026',
    description:
      'Foundational exploration of Generative AI principles, capabilities, responsible use, and practical applications.',
    credentialUrl: 'https://www.credly.com/go/sdkAtP9K',
    accentMark: 'IBM',
    imageUrl: '/assets/certificates/ibm_genai.png',
    imageAlt: 'IBM SkillsBuild Getting Started with Generative AI certificate for Pragya Mishra',
    pdfUrl: '/assets/aistudio/GenAI_IBMskillbuild_credly_e619ee2c.pdf',
  },
  {
    id: 'oracle-agentic',
    title: 'Oracle Certified Foundations Associate – Agentic AI',
    issuer: 'Oracle University',
    date: '27 Sep 2026 – 27 Sep 2028',
    credentialId: '103550101AAI26OFA',
    description:
      'Certification recognizing core knowledge of Agentic AI architectures, autonomous reasoning, and enterprise AI foundations.',
    credentialUrl: '',
    accentMark: 'ORACLE',
    pdfUrl: '/assets/aistudio/Oracle_42711f59.pdf',
  },
  {
    id: 'tcs-ion-ai',
    title: 'AI for All – AI and Cybersecurity Awareness',
    issuer: 'TCS iON · MPIT–CoE & TCS Foundation',
    date: '24 Aug 2026',
    credentialId: '277082-31566360-1016',
    description:
      'Guinness World Records “AI for All” initiative covering artificial intelligence and cybersecurity awareness.',
    credentialUrl: '',
    accentMark: 'TCS iON',
    pdfUrl: '/assets/aistudio/tcs_89258216.pdf',
  },
];

export const BEYOND_CODE: BeyondItem[] = [
  {
    id: 'learning',
    title: 'Learning new technologies',
    description: 'Exploring new frameworks, architectures, and tools with genuine curiosity and hands-on experiments.',
    icon: 'compass',
  },
  {
    id: 'cp',
    title: 'Competitive programming',
    description: 'Sharpening speed, pattern recognition, and calm thinking across LeetCode contests and HackerRank.',
    icon: 'terminal',
  },
  {
    id: 'ai-apps',
    title: 'Building AI-powered applications',
    description: 'Turning intelligent models, RAG pipelines, and multi-agent ideas into practical systems.',
    icon: 'sparkles',
  },
  {
    id: 'emerging',
    title: 'Exploring emerging technologies',
    description: 'Following how Agentic AI, observability, and cloud-native tooling reshape software engineering.',
    icon: 'layers',
  },
  {
    id: 'leading',
    title: 'Collaborating and leading projects',
    description: 'Bringing teams together across hackathons and ambassador programs with clear communication and ownership.',
    icon: 'users',
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;
