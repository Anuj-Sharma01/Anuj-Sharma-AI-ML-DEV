export const IDENTITY = {
  name: "Anuj Sharma",
  title: "AI/ML Developer",
  positioning:
    "Information Technology undergraduate (Class of 2028) specializing in applied AI/ML, computer vision, and generative AI system design.",
  email: "anuj.sharma0904@gmail.com",
  linkedin: "https://linkedin.com/in/anuj-sharma-spring-dev",
  github: "https://github.com/Anuj-Sharma01",
} as const;

export const ABOUT = {
  summary:
    "Product-minded Information Technology undergraduate (Class of 2028) specializing in applied AI/ML, computer vision and generative AI system design. Seeking Software Development Engineer and AI/ML internships.",
  points: [
    "Self-driven builder with strong CS fundamentals (graph algorithms, data structures, databases, operating systems) and proficiency in Java, Python, C#, JavaScript and SQL.",
    "Ships end-to-end products across machine learning, computer vision, embedded systems and applied generative AI, including LLM integration, retrieval-augmented recommendation systems and agentic workflows explored through Google Cloud's Gen AI Academy APAC.",
    "Uses AI as a tool, not a crutch: grounds LLM outputs in verified data, questions model results and applies independent engineering judgement.",
    "Starts from the customer's problem, learns new stacks quickly, and wants to build software that connects intelligent algorithms with real-world hardware, backend architectures and automotive technologies.",
  ],
} as const;

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI/ML Intern",
    company: "Hanker Analytics",
    period: "Oct 2026 – Jan 1, 2027",
    bullets: [
      "Developing machine learning models for pharmaceutical sales forecasting, applying predictive modeling and data analysis in a production analytics environment.",
      "Building forecasting workflows in Python to turn sales data into actionable, business-facing insights.",
    ],
  },
];

export type SchematicKind =
  | "waypoint"
  | "varuna"
  | "autotwin"
  | "coderunner"
  | "attendance";

export interface ProjectItem {
  id: SchematicKind;
  title: string;
  period: string;
  stack: string[];
  github?: string;
  summary: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "waypoint",
    title: "WayPoint – AI Adaptive Onboarding Engine",
    period: "2025",
    stack: [
      "React",
      "FastAPI",
      "Python",
      "Groq Llama 3.3",
      "NetworkX",
      "Docker",
      "O*NET",
      "Coursera Dataset",
    ],
    github: "https://github.com/Anuj-Sharma01/Waypoint",
    summary:
      "Analyzes resumes and job descriptions to identify skill gaps and generate personalized learning pathways using graph algorithms, replacing one-size-fits-all onboarding with role-specific plans.",
    highlights: [
      "Owned system design across a FastAPI backend and React frontend, with a two-stage skill extraction pipeline using Groq Llama 3.3 and custom NER for evidence-based competency analysis.",
      "Designed a prerequisite DAG with NetworkX and used topological sorting for prerequisite-aware learning paths.",
      "Grounded LLM recommendations against 3,500+ verified Coursera courses and the O*NET skill taxonomy using retrieval augmentation, to minimize hallucinations and keep outputs explainable.",
      "Containerized with Docker; exposed REST APIs for resume parsing, ATS scoring, adaptive skill assessment and pathway generation.",
    ],
  },
  {
    id: "varuna",
    title: "VARUNA – AI-Powered Underwater Marine Debris Detection",
    period: "2026",
    stack: [
      "Python",
      "YOLO11s",
      "PyTorch",
      "OpenCV",
      "FastAPI",
      "PySide6",
      "PostgreSQL",
      "Docker",
    ],
    github:
      "https://github.com/Anuj-Sharma01/Varuna-AI-Marine-Debries-Detection-SIH26057",
    summary:
      "End-to-end desktop application that detects potential underwater hazards in side-scan sonar imagery, addressing slow and error-prone manual inspection.",
    highlights: [
      "Inference pipeline: Non-Local Means denoising, YOLO11s detection, confidence filtering, annotated image generation.",
      "Five target categories: shipwrecks, submarine pipelines, ghost nets, mine cylinders, crab pots.",
      "FastAPI backend, PySide6 desktop interface and PostgreSQL report storage, enabling local GPU-accelerated inference, structured JSON results and retrieval of past reports.",
      "Held-out sonar data: 79.5% precision, 69.1% recall, 71.3% mAP@50. Investigated false positives on natural seabed imagery to identify hard-negative training opportunities.",
      "Built modular ingestion, preprocessing, inference and reporting components; debugged XTF parsing and integration issues.",
    ],
  },
  {
    id: "autotwin",
    title: "AutoTwin – AI Edge Automotive Assistant",
    period: "June 2026 – Present, work in progress",
    stack: ["Python", "Machine Learning", "OBD-II", "IoT", "Generative AI"],
    github: "https://github.com/Anuj-Sharma01/AutoTwin-Edge-AI-Automotive-Assistant",
    summary:
      "Designed a predictive maintenance workflow that analyzes OBD-II sensor data to detect and forecast mechanical faults before they escalate.",
    highlights: [
      "Developed an AI fault explanation system that turns diagnostic trouble codes into plain-language guidance for non-technical drivers.",
      "Designed a road hazard detection and community reporting module using computer vision to alert drivers to potholes, waterlogging, debris and other hazards.",
      "Authored the system architecture, technical documentation and hackathon presentation.",
    ],
  },
  {
    id: "coderunner",
    title: "CodeRunner – Python Chronicles",
    period: "2026",
    stack: ["Unity", "C#", "Python"],
    summary:
      "Unity educational RPG where players solve Python challenges to progress through levels.",
    highlights: [
      "Python syntax validation engine in C# giving real-time feedback on submitted code.",
      "In-game coding terminal to write and validate Python without leaving the game.",
      "Puzzle-based gameplay mechanics that reinforce programming concepts.",
    ],
  },
  {
    id: "attendance",
    title: "Smart Attendance System using Facial Recognition and NFC",
    period: "2025",
    stack: ["OpenCV", "Arduino (RC522)", "SQLite", "Python"],
    github:
      "https://github.com/Anuj-Sharma01/NFC-and-Facial-based-Attendance-System",
    summary:
      "Combines facial recognition with RC522 NFC authentication to address proxy attendance.",
    highlights: [
      "Real-time face detection and recognition with OpenCV for dual-factor verification.",
      "Arduino Uno with RC522 reader authenticates RFID/NFC cards before recording attendance.",
      "SQLite database for user profiles, attendance logs and timestamped records.",
    ],
  },
];

export interface SkillCategory {
  category: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java", "Python", "JavaScript", "C#", "SQL", "HTML/CSS"],
  },
  {
    category: "CS Fundamentals",
    items: [
      "Data Structures and Algorithms",
      "Graph Algorithms (DAG, Topological Sort)",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    category: "Generative AI and ML",
    items: [
      "Gemini",
      "Vertex AI",
      "Agent Development Kit (ADK)",
      "Model Context Protocol (MCP)",
      "Retrieval-Augmented Generation (RAG)",
      "Gemma",
      "Prompt and Context Engineering",
      "LLM Integration (Groq Llama 3.3)",
      "LLM Agents (Contextual Memory, Tool Calling, Structured Outputs)",
      "Search and Retrieval (Embeddings, Vector Search, Hybrid BM25 + Dense, Reranking)",
      "Recommendation Systems (Candidate Retrieval, Ranking, Personalisation)",
      "LLM Evaluation (Retrieval Metrics, Groundedness, Structured-Output Validation)",
      "YOLO11s",
      "PyTorch",
      "OpenCV",
      "Computer Vision",
      "Custom NER",
      "Predictive Modeling",
      "Sales Forecasting",
    ],
  },
  {
    category: "Cloud and Frameworks",
    items: [
      "Google Cloud Platform (BigQuery, Cloud Run, AlloyDB)",
      "FastAPI",
      "React",
      "PySide6",
      "Unity",
      "Firebase",
      "OBD-II Integration",
      "Docker",
      "RESTful APIs",
      "Backend Reliability (SQL Schema & Query Design, API Reliability, Cloud Deployment)",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "SQLite", "Firebase Firestore", "AlloyDB"],
  },
  {
    category: "Concepts",
    items: [
      "AI-Assisted Development",
      "Agentic AI Workflows",
      "Problem Framing",
      "Customer Discovery",
      "Rapid Prototyping",
      "Technical Documentation",
      "Skill Taxonomy Mapping (O*NET)",
      "ATS Scoring",
    ],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "XAMPP", "Unity Editor"],
  },
];

export interface LearningTopic {
  topic: string;
  details: string;
}

export const CURRENTLY_LEARNING: LearningTopic[] = [
  {
    topic: "Multi-Agent Orchestration",
    details:
      "task delegation, state handoffs, and coordination patterns across specialized agents",
  },
  {
    topic: "Advanced Tool Calling",
    details:
      "schema-constrained function execution, error recovery, and multi-step tool chains",
  },
  {
    topic: "Contextual Memory Systems",
    details:
      "short-term working context, episodic recall, and persistent memory retrieval across sessions",
  },
  {
    topic: "Learning-to-Rank",
    details:
      "feature-based ranking models, pairwise and listwise objectives, and candidate re-ranking",
  },
  {
    topic: "LLM Evaluation & Observability",
    details:
      "automated eval harnesses, trace logging, latency and cost tracking, and failure analysis",
  },
  {
    topic: "RAG Evaluation Metrics",
    details:
      "context precision and recall, faithfulness, groundedness, and answer relevance",
  },
  {
    topic: "Redis & Asynchronous Processing",
    details:
      "in-memory caching, task queues, pub/sub messaging, and non-blocking background workers",
  },
];

export interface EducationItem {
  institution: string;
  credential: string;
  score: string;
  period: string;
}

export const EDUCATION: EducationItem[] = [
  {
    institution: "International Institute of Information Technology (I2IT), Pune",
    credential: "B.E. Information Technology (SPPU)",
    score: "CGPA 8.75",
    period: "Aug 2024 – May 2028",
  },
  {
    institution: "Jai Hind High School and Jr. College",
    credential: "HSC",
    score: "80.5%",
    period: "2024",
  },
];

export const ACHIEVEMENTS_AND_LEADERSHIP: string[] = [
  "Maharashtra Zonal Topper, Mimamsa Competition, organized by IISER Pune",
  "Google Cloud Gen AI Academy APAC (Cohort 3), completed all three tracks: Agentic AI with ADK, Gemini and RAG; Data Agents with Gemma and BigQuery; Productivity Agents on Cloud Run",
  "Secretary, IT Student Association Committee, I2IT Pune (AY 2026–27)",
];

