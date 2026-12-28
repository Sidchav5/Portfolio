export const hero = {
  name: 'Siddhesh Chavan',
  role: 'AI and Data Science Undergraduate',
  tagline: 'Building software for payments, mobility and digital wellness.',
  description:
    'I study AI and Data Science at VIT Pune. My projects range from processing inter-bank payments to detecting posture changes with computer vision.',
  email: 'csiddhesh768@gmail.com',
  resumeUrl: '/resume.html',
  location: 'Pune, Maharashtra',
  quickFacts: [
    'B.Tech AI & Data Science (2023-2027)',
    'CGPA: 9.33 / 10',
    'Languages: English, Hindi, Marathi',
    'Open to internships and collaborations',
  ],
};

export const summary =
  'AI & Data Science undergraduate with a 9.33 CGPA and hands-on experience in software engineering, distributed systems, computer vision, and intelligent automation.';

export const skillGroups = [
  {
    title: "Programming Languages",
    items: [
      "Java",
      "Python",
      "C",
      "JavaScript",
      "TypeScript"
    ]
  },
  {
    title: "Software Development",
    items: [
      "React",
      "React Native",
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "Socket.IO"
    ]
  },
  {
    title: "Databases & Distributed Systems",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Apache Kafka"
    ]
  },
  {
    title: "Computer Science Fundamentals",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "OS",
      "Computer Networks",
      "System Design",
      "Design Patterns"
    ]
  },
  {
    title: "AI & Machine Learning",
    items: [
      "BERT",
      "Computer Vision",
      "OpenCV",
      "MediaPipe",
      "LLMs",
      "RAG",
      "AI Agents",
      "Prompt Engineering"
    ]
  },
  {
    title: "DevOps & Engineering Tools",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker",
      "Automated Testing",
      "Agile",
      "AWS Fundamentals"
    ]
  }
];

export const experience = {
  title: "AI Ergonomics & Digital-Wellness Monitoring System",
  impact: "Navanvesha Foundation · Sponsored Project",
  points: [
    "Developed a real-time ergonomic monitoring system using facial and pose landmark detection to assess posture, screen distance, and digital wellness.",
    "Engineered configurable safety rules and temporal persistence logic for posture classification and reduction of transient false alerts.",
    "Implemented live video monitoring, wellness analytics, MongoDB telemetry, PDF session reports, and JWT authentication."
  ],
  techStack: [
    "Python",
    "Flask",
    "React",
    "OpenCV",
    "MediaPipe",
    "MongoDB",
    "JWT"
  ]
};

export const projects = [
  {
    title: "BankFlow – Distributed Banking & Payment Processing Platform",
    impact: "11 domain services, each with its own database.",
    githubUrl: "https://github.com/Sidchav5/Banking_System_Service",
    points: [
      "Connected the services through an API gateway and isolated their data stores.",
      "Engineered a double-entry ledger with ACID transactions and pessimistic locking (SELECT FOR UPDATE) to prevent race conditions and double-spending.",
      "Implemented Saga orchestration with compensating transactions to maintain eventual consistency across inter-bank payments.",
      "Integrated Apache Kafka, transactional outbox, and DLQ for resilient and fault-tolerant domain event processing."
    ],
    techStack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "Docker"
    ]
  },
  {
    title: "AI-Powered Legal Contract Clause Analysis & Community Platform",
    impact: "Approximately 90% accuracy in classifying contract clause risk.",
    githubUrl: "https://github.com/Sidchav5/College_LawgicAI",
    points: [
      "Developed a Stacking Ensemble classifier combining XGBoost, LightGBM, Random Forest, Logistic Regression, and a meta-learner, achieving approximately 90% accuracy in contract clause risk classification.",
      "Combined LegalBERT contextual embeddings and TF-IDF features, using Stratified K-Fold validation during ensemble training.",
      "Engineered a hybrid risk engine integrating rule-based heuristic overrides with Gemini LLM for risk summaries and contract renegotiation suggestions."
    ],
    techStack: [
      "Python",
      "React",
      "Flask",
      "LegalBERT",
      "Gemini",
      "JWT",
      "MySQL"
    ]
  },
  {
    title: "SoberFolks – On-Demand Designated Driver Platform",
    impact: "Riders can book a driver for their own vehicle and track the trip in real time.",
    githubUrl: "https://github.com/Sidchav5/SoberFolk",
    points: [
      "Built a cross-platform mobility platform with geohash-based spatial indexing for efficient driver–rider matching and real-time location tracking.",
      "Developed secure backend APIs with JWT authentication, OTP verification, RBAC, and ride lifecycle management.",
      "Integrated Google Maps APIs for routing, ETA estimation, fare calculation, and multi-passenger booking.",
      "Implemented Twilio WhatsApp safety alerts, payment workflows, and application deployment on Render."
    ],
    techStack: [
      "React Native",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Google Maps API",
      "Twilio"
    ]
  },
  {
    title: 'Smart Warehouse & Retail Inventory Management System',
    impact: 'Enabled better stock utilization across channels and roles.',
    githubUrl: 'https://github.com/Sidchav5?tab=repositories',
    points: [
      'Architected a multi-role platform for consumers, retail stores, and warehouse managers.',
      'Implemented real-time stock allocation for online and offline sales.',
      'Built freshness-based inventory tracking and predictive restocking insights.',
      'Designed scalable Flask APIs with MySQL optimization for high-volume transactions.',
    ],
  },
  {
    title: 'Constitution AI Platform - Legal Education & Engagement Tool',
    impact: 'Improved accessibility of constitutional learning with AI.',
    githubUrl: 'https://github.com/Sidchav5/COI_made_easy',
    points: [
      'Developed an AI platform for Indian Constitutional education.',
      'Built Gemini chatbot with retrieval-augmented generation (RAG).',
      'Implemented quizzes with difficulty progression and live leaderboard logic.',
    ],
  },
  {
    title: 'Deep Learning-Based Answer Evaluator',
    impact: 'Improved evaluation speed and consistency for descriptive answer grading.',
    githubUrl: 'https://github.com/Sidchav5/Deep-Learning-Based-Answer-Evaluater',
    points: [
      'Built an AI-based answer assessment pipeline using SBERT, NLI, and ANN models.',
      'Implemented multi-metric scoring for semantic similarity, relevance, completeness, and clarity.',
      'Added RAG-powered feedback generation with Groq LLaMA models for actionable student insights.',
      'Developed a role-based Flask + React platform with JWT authentication and DOCX/PDF support.',
    ],
  },
  {
    title: 'Credibility Verification System',
    impact: 'Strengthened news reliability checks through automated fact-verification workflows.',
    githubUrl: 'https://github.com/Sidchav5/Credibility-Verification-',
    points: [
      'Created an AI-powered system to verify news credibility from URLs or text summaries.',
      'Integrated Google Fact Check and Custom Search APIs to cross-reference trusted sources.',
      'Implemented NLP-based similarity analysis and classification into Fake, Suspicious, or Correct.',
      'Built Flask backend workflows with web scraping, summarization, and result visualizations.',
    ],
  },
  {
    title: 'ResumeForge AI — ATS Resume Builder & Analyzer',
    impact: 'Streamlined resume creation and optimization to maximize ATS screening pass-rates.',
    githubUrl: 'https://github.com/Sidchav5/Credibility-Verification-',
    points: [
      'Architected a responsive, split-screen React 19 workspace featuring real-time PDF generation and LaTeX compilation.',
      'Implemented an AI-powered analyzer scoring resumes across ATS, Content, Formatting, and Technical dimensions.',
      'Built a dynamic styling engine supporting customizable typography, layout templates, spacing, and font-scaling.',
    ],
  },
];

export const education = {
  degree: 'B.Tech in Artificial Intelligence & Data Science',
  institute: 'Vishwakarma Institute of Technology, Pune',
  timeline: '2023-2027',
  cgpa: '9.33 / 10',
  honors: [
    'JEE Percentile: 93.76',
    'MHT-CET Percentile: 96.74',
    '10th CBSE: 94%',
  ],
};

export const achievements = [
  {
    text: 'President, Speaker\'s Club, VIT Pune - led 60+ members and organized public speaking workshops, group discussions and debate competitions.',
    category: 'leadership',
    date: '2025–2026',
    badge: 'Leadership',
  },
  {
    text: 'Execution Lead, Speaker\'s Club - coordinated cross-functional event teams.',
    category: 'leadership',
    date: '2024-2025',
    badge: 'Leadership',
  },
  {
    text: 'Runner-up, Srujana 2.0 Hackathon at Biorad Medisys. Used YOLO and visual anomaly detection to monitor and inspect surgical instruments.',
    category: 'achievement',
    date: '2026',
    badge: 'Achievement',
  },
  {
    text: 'Finalist, UBS Campus Hackathon. Selected from 300+ students across the institute.',
    category: 'achievement',
    date: '2025',
    badge: 'Achievement',
  },
  {
    text: 'Finalist, GeekVishwa 2.0 (VIIT Pune). Ranked among the top 15 teams.',
    category: 'achievement',
    badge: 'Achievement',
  },
  {
    text: 'IBM DevOps and Software Engineering',
    category: 'certification',
    badge: 'Certification',
  },
  {
    text: 'NVIDIA: Applications of AI for Anomaly Detection, Generative AI with Diffusion Models.',
    category: 'certification',
    badge: 'Certification',
  },
  {
    text: 'LinkedIn Learning: Introduction to AI, Python Quick Start.',
    category: 'certification',
    badge: 'Certification',
  },
  {
    text: 'SoberFolks: On-Demand Driver Allocation System for Safe Personal Vehicle Mobility. International Journal of Research and Innovation in Applied Science (IJRIAS).',
    category: 'publication',
    date: 'Apr. 27, 2026',
    badge: 'Publication',
    link: 'https://rsisinternational.org/journals/ijrias/view/soberfolks-on-demand-driver-allocation-system-for-safe-personal-vehicle-mobility',
  },
  {
    text: 'Development of Image Processing Library in C++.',
    category: 'publication',
    date: 'IEEE Xplore · Feb. 24, 2026',
    badge: 'Publication',
    link: 'https://ieeexplore.ieee.org/abstract/document/11390636',
  },
];

export const blogs = [
  {
    slug: 'lawgicai-clause-risk-insights',
    title: 'Building LawgicAI: From Legal PDFs to Actionable Clause Risk Insights',
    category: 'Project Experience',
    date: 'Mar 2026',
    excerpt:
      'How we designed a clause-level risk pipeline with LegalBERT, TF-IDF, and a stacking ensemble to reduce manual contract review effort.',
    tags: ['NLP', 'Flask', 'React', 'Legal Tech'],
    link: 'https://github.com/Sidchav5/College_LawgicAI',
    details: [
      {
        heading: 'Problem We Solved',
        paragraphs: [
          'Contract teams were spending too much time manually scanning long agreements for risky clauses. The process was slow, inconsistent, and difficult to scale across high document volumes.',
          'Our goal was to build a system that could flag clause-level risks, explain why the risk exists, and help users move from document reading to decision-making faster.',
        ],
      },
      {
        heading: 'System Design',
        paragraphs: [
          'We combined LegalBERT embeddings with TF-IDF features and trained a stacking ensemble using stratified K-fold validation. A hybrid engine applies rule-based overrides and uses Gemini to summarize risks and suggest changes.',
          'A Flask backend exposes document ingestion, clause extraction, and scoring APIs, while React provides role-based interfaces for reviewers, admins, and community contributors.',
        ],
      },
      {
        heading: 'Execution and Leadership',
        paragraphs: [
          'I led integration across model, backend, and UI modules, ensuring each team member had clear responsibilities and weekly milestones.',
          'We used iterative validation with real legal-style samples, improving false-positive handling and making outputs easier for non-technical users to interpret.',
        ],
      },
      {
        heading: 'Outcome and Learning',
        paragraphs: [
          'The platform reduced manual review time significantly and improved review consistency by standardizing risk signals.',
          'The biggest learning was that explainability matters as much as accuracy in legal tech; users trust systems that show reasoning, not only predictions.',
        ],
      },
    ],
  },
  {
    slug: 'speakers-club-leadership-lessons',
    title: 'Leading 60+ Members as Speaker\'s Club President',
    category: 'Leadership',
    date: '2025–2026',
    excerpt:
      'What I learned about ownership, team delegation, and execution while managing institute-level events and cross-functional student teams.',
    tags: ['Leadership', 'Team Management', 'Execution'],
    details: [
      {
        heading: 'Leadership Context',
        paragraphs: [
          'As President, I worked with a team of 60+ members across event operations, sponsorship, communications, and stage management.',
          'Our challenge was maintaining high execution quality while balancing academics, deadlines, and frequent changes in event requirements.',
        ],
      },
      {
        heading: 'Operational Framework',
        paragraphs: [
          'I introduced a simple planning rhythm: define event outcomes, split responsibilities by function, set weekly checkpoints, and run short post-event retrospectives.',
          'This framework improved accountability and reduced last-minute coordination issues because owners had visible timelines and measurable tasks.',
        ],
      },
      {
        heading: 'Team Management Learnings',
        paragraphs: [
          'Delegation worked best when paired with context. Instead of assigning tasks only, we shared goals, audience expectations, and constraints so members could make better decisions independently.',
          'Conflict resolution became easier when discussions focused on outcomes, not individual preferences, which kept the team aligned under pressure.',
        ],
      },
      {
        heading: 'Impact',
        paragraphs: [
          'We delivered institute-level events with stronger coordination and smoother on-ground execution.',
          'This experience sharpened my ability to lead cross-functional teams, make decisions with limited information, and keep momentum during high-stakes execution windows.',
        ],
      },
    ],
  },
  {
    slug: 'deep-learning-answer-evaluation',
    title: 'Deep Learning-Based Answer Evaluation: Multi-Metric Scoring in Practice',
    category: 'Project Experience',
    date: 'Feb 2026',
    excerpt:
      'A practical walkthrough of combining semantic similarity, NLI reasoning, and RAG feedback to improve descriptive answer assessment quality.',
    tags: ['SBERT', 'NLI', 'RAG', 'Groq'],
    link: 'https://github.com/Sidchav5/Deep-Learning-Based-Answer-Evaluater',
    details: [
      {
        heading: 'Why This Project',
        paragraphs: [
          'Traditional descriptive answer checking is time-intensive and can vary between evaluators. We aimed to create a consistent scoring engine that still gives meaningful human-readable feedback.',
          'The system needed to assess not only keyword overlap but also semantic meaning, logical alignment, and explanation quality.',
        ],
      },
      {
        heading: 'Evaluation Pipeline',
        paragraphs: [
          'We combined SBERT embeddings for semantic similarity, NLI for reasoning consistency, and ANN-based feature scoring for structured aggregation.',
          'The final score blends multiple metrics such as relevance, completeness, and clarity to avoid overfitting to a single measurement method.',
        ],
      },
      {
        heading: 'Feedback Layer',
        paragraphs: [
          'Beyond scoring, we added a RAG-powered feedback layer using Groq-hosted models to explain strengths and gaps in student responses.',
          'This transformed the tool from an evaluator into a learning assistant by returning actionable suggestions rather than only marks.',
        ],
      },
      {
        heading: 'Results and Takeaways',
        paragraphs: [
          'The platform improved grading consistency and reduced turnaround time for descriptive evaluations.',
          'A key takeaway was that educational AI must be transparent and supportive; clear feedback drives adoption more than raw score precision alone.',
        ],
      },
    ],
  },
];

export const contact = {
  name: 'Siddhesh Chavan',
  email: 'csiddhesh768@gmail.com',
  phoneRaw: '+918459861918',
  phoneDisplay: '+91 84598 61918',
  linkedin: 'https://www.linkedin.com/in/siddhesh-chavan-1b2b2727a',
  github: 'https://github.com/Sidchav5',
  resumeUrl: '/resume.html',
};