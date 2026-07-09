import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavLink,
  PersonalInfo,
  ProjectItem,
  SkillGroup,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Chinta Bhargava Sai",
  title: "AI/ML Developer",
  location: "Hyderabad, India",
  email: "bhargavkanuchinta@gmail.com",
  phone: "+91 6300717829",
  linkedin: "https://www.linkedin.com/in/chinta-bhargava-sai-4ba066228/",
  github: "https://github.com/Bhargavasai2005",
  summary:
    "AI/ML Developer with professional experience across internship and full-time roles building LLM-powered applications, NLP systems, semantic search solutions, and scalable APIs with Python and FastAPI. Skilled in Machine Learning, Prompt Engineering, Retrieval-Augmented Generation (RAG), data processing, model evaluation, and end-to-end AI solution development — currently leading an AI-based examination evaluation platform at NeXCen Global.",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    skills: ["Python", "SQL"],
  },
  {
    category: "Machine Learning",
    skills: [
      "Regression",
      "Classification",
      "Clustering",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    category: "Generative AI",
    skills: [
      "LLMs",
      "Prompt Engineering",
      "RAG",
      "Semantic Search",
      "OpenAI API",
      "NLP",
    ],
  },
  {
    category: "Frameworks",
    skills: ["FastAPI", "Scikit-learn", "TensorFlow", "PyTorch"],
  },
  {
    category: "Libraries",
    skills: ["Pandas", "NumPy", "Matplotlib"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "REST APIs", "JSON"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    title: "AI/ML Developer",
    company: "NeXCen Global Pvt. Ltd.",
    location: "Hyderabad, Telangana, India",
    period: "Jun 2026 – Present",
    bullets: [
      "Leading development of an AI-Based Examination Evaluation System using Python, FastAPI, NLP, and LLM-powered semantic analysis.",
      "Building scalable backend APIs and end-to-end machine learning workflows for automated answer assessment.",
      "Implementing NLP and semantic similarity techniques for intelligent evaluation and scoring.",
      "Contributing to solution design, testing, deployment, and maintenance activities.",
      "Coordinating development tasks and supporting interns throughout the project lifecycle.",
    ],
  },
  {
    title: "AI/ML Intern",
    company: "NeXCen Global Pvt. Ltd.",
    location: "Hyderabad, Telangana, India",
    period: "Dec 2025 – Jun 2026",
    bullets: [
      "Assisted in developing AI-powered examination evaluation workflows using Python and FastAPI.",
      "Built data preprocessing and validation pipelines using Pandas and NumPy.",
      "Worked with NLP and LLM-based semantic analysis for automated answer evaluation.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title:
      "AI-Driven Ambulance Routing With Traffic Signal Integration And Clinical Booking",
    description:
      "Route optimization system that combines real-time traffic conditions with hospital bed/availability data to compute the fastest emergency route and coordinate clinical booking in a single automated workflow.",
    highlights: [
      "Built route optimization using real-time traffic and hospital availability data",
      "Integrated API-based navigation to reduce emergency response time",
      "Applied Python OOP concepts (classes, functions, modular design) to structure backend logic",
      "Designed workflow-based logic to process real-time inputs and automate routing decisions aligned with system requirements",
    ],
    techStack: ["Python", "OOP", "REST APIs", "Real-Time Data", "Navigation APIs"],
    image: "/projects/ambulance-routing.svg",
    githubUrl: "https://github.com/Bhargavasai2005/ambulance-project",
    featured: true,
  },
  {
    title: "NLP Query Engine",
    description:
      "LLM-powered document query system that lets users ask natural-language questions and get answers retrieved directly from source documents, without writing SQL or manual search.",
    highlights: [
      "Implemented Semantic Search and Retrieval-Augmented Generation (RAG) over document embeddings",
      "Built with OpenAI API + FastAPI for low-latency question answering",
      "Designed REST APIs for intelligent document retrieval and Q&A",
    ],
    techStack: ["Python", "FastAPI", "OpenAI API", "RAG"],
    image: "/projects/nlp-query.svg",
    githubUrl: "https://github.com/Bhargavasai2005/NLP-Query-Engine",
    featured: true,
  },
  {
    title: "Customer Segmentation Using Machine Learning",
    description:
      "End-to-end clustering pipeline that groups customers into behaviorally distinct segments to surface actionable insights for targeted marketing strategies.",
    highlights: [
      "Applied K-Means clustering and evaluated cluster quality using silhouette scores",
      "Built full preprocessing and feature engineering pipeline with Pandas and NumPy",
    ],
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    image: "/projects/customer-segmentation.svg",
    githubUrl:
      "https://github.com/Bhargavasai2005/Customer-segementation-using-machachine-learning",
    featured: true,
  },
];

export const education: EducationItem[] = [
  {
    degree:
      "B.Tech in Computer Science & Engineering, Artificial Intelligence and Machine Learning",
    institution:
      "Marri Laxman Reddy Institute of Technology and Management",
    period: "May 2021 – May 2025",
    location: "Hyderabad, India",
    cgpa: "7.4 / 10",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "Generative AI",
    issuer: "Infosys Springboard",
  },
  {
    name: "Google AI/ML Developer Program",
    issuer: "AICTE",
    url: "https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=f216dc528b30eebbe0d36eae1ed575e6",
  },
  {
    name: "Python Certification",
    issuer: "HackerRank",
  },
];

export const siteConfig = {
  name: personalInfo.name,
  title: `${personalInfo.name} | ${personalInfo.title}`,
  description: personalInfo.summary,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/profile.png",
  resumePath: "/resume.pdf",
};
