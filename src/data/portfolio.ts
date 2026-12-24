export type AccentTheme = 'cyan' | 'emerald' | 'amber';

export interface ProjectNode {
  label: string;
  sublabel: string;
}

export type ProjectCategory = 'GenAI / RAG' | 'Full-Stack' | 'Automation' | 'ML / NLP';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  year: string;
  status: string;
  repoVisibility: 'private' | 'active' | 'github';
  repoNote: string;
  impact: string;
  description: string;
  problem: string;
  solution: string;
  architecture: ProjectNode[];
  decisions: string[];
  tech: string[];
  image: string;
  href: string;
}

export interface ExperienceModule {
  title: string;
  badge: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  modules: ExperienceModule[];
  highlights: string[];
  tech: string[];
}

export interface JournalEntry {
  id: string;
  title: string;
  time: string;
  date: string;
  topic: string;
  summary: string;
  keyPoints: string[];
  body: string[];
  image: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  tag: string;
  detail: string;
  image: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  tools: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface PipelineSample {
  id: string;
  label: string;
  question: string;
  handwrittenInput: string;
  ocrConfidence: string;
  ocrTokens: number;
  chunks: {
    id: string;
    source: string;
    score: number;
    excerpt: string;
  }[];
  rubric: {
    criterion: string;
    awarded: number;
    max: number;
    note: string;
  }[];
  verdict: string;
  latenciesMs: [number, number, number, number];
}

export const PROFILE = {
  name: 'Chinta Bhargava Sai',
  monogram: 'BS',
  location: 'Hyderabad, IN',
  email: 'bhargavkanuchinta@gmail.com',
  phone: '+91 6300717829',
  phoneHref: 'tel:+916300717829',
  linkedin: 'https://www.linkedin.com/in/chinta-bhargava-sai-4ba066228',
  github: 'https://github.com/Bhargavasai2005',
  githubHandle: '@Bhargavasai2005',
  resumeUrl: '/Bhargava_Sai_AI_Engineer.pdf',
  resumeFileName: 'Bhargava_Sai_AI_Engineer.pdf',
  summary:
    'AI/ML Developer with 1 year of experience owning production Generative AI systems end to end: RAG, OCR and VLM-based document understanding, LLM evaluation, speech-to-text, and API deployment with Python, FastAPI, and Docker.',
  availability: 'Available for AI/ML, GenAI & Full-Stack roles',
};

export const ROLES = [
  'AI/ML Developer',
  'GenAI Engineer',
  'Lead Developer — ScorelyAI',
  'Full-Stack & LLM Builder',
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-nexcen-it',
    role: 'AI/ML Developer (Lead Developer — ScorelyAI)',
    organization: 'Nexcen IT Services Pvt. Ltd.',
    type: 'On-Premises Production • Private Repo',
    period: 'Dec 2025 – Present',
    isCurrent: true,
    summary:
      'Leading end-to-end engineering of ScorelyAI, an AI-powered assessment platform combining handwritten answer evaluation, RAG-grounded scoring, live viva speech-to-text, browser proctoring, and Docker Compose deployment.',
    modules: [
      {
        title: 'Handwritten Evaluation Pipeline',
        badge: '12 pgs • 1–25 batch',
        detail:
          'PDF rendering, PaddleOCR + EasyOCR ensemble with learned-list snapping for cover-page identity matching, question-wise segmentation, parallel workers, and CSV reports.',
      },
      {
        title: 'RAG & VLM Scoring Engine',
        badge: 'Qwen2.5-VL • Qwen3-8B',
        detail:
          'Embedding-based retrieval feeds expert reference answers for grounded question-level scoring via vLLM and FastAPI services.',
      },
      {
        title: 'Live Viva & Speech Module',
        badge: 'Faster-Whisper int8',
        detail:
          'RAG-based question generation, CPU int8-quantised Faster-Whisper speech-to-text, spoken-answer evaluation, and live Socket.IO sessions.',
      },
      {
        title: 'Proctoring & Load-Test Lab',
        badge: '200 sim. students',
        detail:
          'Browser proctoring (face absence, covered camera, tab switches, blocked shortcuts, tiered penalties) plus load testing for concurrent grading and token usage.',
      },
    ],
    highlights: [
      'Stabilised production by fixing 8 critical issues: OCR/model timeouts, a PaddleOCR runtime crash, MySQL schema migrations, and a broken viva subsystem.',
      'Built admin Sessions & Results tabs for reviewing live viva recordings, scores, and proctoring verdicts.',
      'Packaged the full stack with Docker Compose (app, MySQL, Caddy reverse proxy) for reliable on-premises deployment.',
    ],
    tech: [
      'Qwen3-8B',
      'Qwen2.5-VL',
      'vLLM',
      'Faster-Whisper',
      'PaddleOCR',
      'EasyOCR',
      'RAG',
      'FastAPI',
      'Socket.IO',
      'MySQL',
      'Docker Compose',
      'Caddy',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'scorely-ai-eval',
    title: 'ScorelyAI — Assessment Platform',
    category: 'GenAI / RAG',
    tag: 'Lead Developer • Production GenAI',
    year: '2025–2026',
    status: 'On-Premises Production',
    repoVisibility: 'private',
    repoNote: 'Private Repository — Nexcen IT Services',
    impact: '200-student load tested',
    description:
      'End-to-end handwritten-answer evaluation & live viva platform featuring an OCR ensemble, RAG reference retrieval, Qwen2.5-VL / Qwen3-8B via vLLM, Faster-Whisper STT, and browser proctoring.',
    problem:
      'Manual grading of handwritten scripts (up to 12 pages per student) and oral viva exams is slow, inconsistent, and cannot rely on external cloud LLM APIs due to privacy constraints.',
    solution:
      'Built a self-hosted assessment pipeline with parallel OCR/grading workers, PaddleOCR + EasyOCR ensemble with learned-list snapping, embedding RAG retrieval, vLLM-served Qwen models, live Socket.IO viva sessions, and Docker Compose + Caddy packaging.',
    architecture: [
      { label: 'PDF & OCR', sublabel: 'PaddleOCR + EasyOCR' },
      { label: 'RAG Retrieve', sublabel: 'Expert ref answers' },
      { label: 'vLLM Grading', sublabel: 'Qwen2.5-VL & Qwen3-8B' },
      { label: 'Viva & Reports', sublabel: 'Whisper + CSV / Admin' },
    ],
    decisions: [
      'Used an OCR ensemble with learned-list snapping to reliably match student identity from noisy answer-sheet cover pages.',
      'Quantised Faster-Whisper to int8 for CPU execution inside live Socket.IO viva sessions.',
      'Fixed 8 production issues (timeouts, PaddleOCR crash, MySQL migrations, viva subsystem) and built a 200-student load-test lab.',
    ],
    tech: ['Qwen3-8B', 'Qwen2.5-VL', 'vLLM', 'PaddleOCR', 'Faster-Whisper', 'Docker'],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    href: '#contact',
  },
  {
    id: 'autonomous-testing-bot',
    title: 'Autonomous Testing Bot',
    category: 'Automation',
    tag: 'Ongoing • AI-Assisted QA Automation',
    year: '2026',
    status: 'Ongoing Project',
    repoVisibility: 'active',
    repoNote: 'Ongoing private development',
    impact: 'AI-driven browser QA',
    description:
      'An AI-assisted testing tool built with Python, Playwright, and LLMs for automatic page discovery, workflow exploration, test-scenario generation, and browser-based execution.',
    problem:
      'Traditional hand-written E2E scripts fall behind fast-moving web apps, leaving critical workflows untested or requiring heavy manual regression effort.',
    solution:
      'Developing an autonomous agentic QA pipeline that discovers application routes, explores flows, generates scenarios with LLMs, executes Playwright tests, captures screenshot evidence, and outputs structured defect reports.',
    architecture: [
      { label: 'Discovery', sublabel: 'Page & flow crawl' },
      { label: 'LLM Scenarios', sublabel: 'Test generation' },
      { label: 'Playwright Run', sublabel: 'Browser execution' },
      { label: 'Evidence', sublabel: 'Screenshots & defects' },
    ],
    decisions: [
      'Captures screenshot evidence alongside every assertion for rapid visual debugging.',
      'Outputs structured pass/fail results designed to integrate cleanly into engineering triage.',
      'Separates exploration from validation so generated scenarios remain repeatable.',
    ],
    tech: ['Python', 'Playwright', 'LLMs', 'Automation', 'QA'],
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80',
    href: '#contact',
  },
  {
    id: 'nexcen-training-portal',
    title: 'NexCen AI Training Portal',
    category: 'Full-Stack',
    tag: 'Production LMS • Full-Stack Web',
    year: '2026',
    status: 'Production System',
    repoVisibility: 'private',
    repoNote: 'Private Repository — Nexcen IT Services',
    impact: 'Pre/Post tests & certs',
    description:
      'A production Learning Management System engineered with a configurable assessment engine, automated MCQ scoring, FFmpeg/HLS streaming, authentication, and certificate verification.',
    problem:
      'Training cohorts needed a secure, end-to-end portal supporting reliable video playback, controlled assessment rules, automated grading, and verifiable completion certificates.',
    solution:
      'Built a full-stack LMS using PHP 8.2, MariaDB, JavaScript, and FFmpeg/HLS video pipelines featuring pre/post tests, configurable pass marks, attempt limits, and admin security controls.',
    architecture: [
      { label: 'Auth & Security', sublabel: 'Role & admin access' },
      { label: 'HLS Video', sublabel: 'FFmpeg streaming' },
      { label: 'Exam Engine', sublabel: 'Pre/post & MCQ score' },
      { label: 'Certificates', sublabel: 'Verification portal' },
    ],
    decisions: [
      'Transcoded course videos into adaptive HLS streams with FFmpeg for smooth playback across bandwidths.',
      'Made pass marks, attempt limits, and pre/post test rules configurable per course without code changes.',
      'Added built-in certificate verification and administrative security checks.',
    ],
    tech: ['PHP 8.2', 'MariaDB', 'FFmpeg', 'HLS', 'JavaScript'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
    href: '#contact',
  },
  {
    id: 'nlp-query-engine',
    title: 'NLP Query Engine',
    category: 'ML / NLP',
    tag: 'NLP • Semantic Search',
    year: '2025',
    status: 'Completed System',
    repoVisibility: 'github',
    repoNote: 'View source on GitHub',
    impact: 'Context-grounded Q&A',
    description:
      'A natural-language query workflow designed to retrieve contextual information and turn unstructured documents into grounded, actionable answers.',
    problem:
      'Keyword search breaks down when users ask conceptual questions across multi-page technical documentation using phrasing that differs from the source text.',
    solution:
      'Built an embedding-based semantic retrieval pipeline with FastAPI endpoints that normalizes queries, ranks relevant document passages by vector similarity, and surfaces concise contextual answers.',
    architecture: [
      { label: 'Documents', sublabel: 'Chunk & normalize' },
      { label: 'Embeddings', sublabel: 'Dense vector encode' },
      { label: 'Similarity Rank', sublabel: 'Top-K retrieval' },
      { label: 'FastAPI', sublabel: 'Structured response' },
    ],
    decisions: [
      'Balanced chunk size and overlap to preserve multi-sentence context without diluting similarity.',
      'Exposed clean REST contracts so downstream apps can plug in semantic search quickly.',
      'Surfaced matched source snippets alongside answers to keep responses verifiable.',
    ],
    tech: ['Python', 'NLP', 'Embeddings', 'Semantic Search', 'FastAPI'],
    image:
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80',
    href: 'https://github.com/Bhargavasai2005/NLP-Query-Engine',
  },
  {
    id: 'ambulance-routing',
    title: 'AI-Driven Ambulance Routing',
    category: 'ML / NLP',
    tag: 'Machine Learning • Intelligent Systems',
    year: '2025',
    status: 'System Concept',
    repoVisibility: 'github',
    repoNote: 'View source on GitHub',
    impact: 'Emergency response focus',
    description:
      'A routing architecture connecting traffic-signal intelligence with clinical booking to streamline emergency response workflows.',
    problem:
      'Ambulances lose critical response time to uncoordinated intersections and manual hospital intake handoffs during peak congestion.',
    solution:
      'Designed an integrated ML-assisted routing concept linking live corridor priority estimation with destination hospital slot readiness through unified APIs.',
    architecture: [
      { label: 'Telemetry', sublabel: 'Traffic & GPS feed' },
      { label: 'ML Routing', sublabel: 'ETA & corridor score' },
      { label: 'Signal Sync', sublabel: 'Priority dispatch' },
      { label: 'Clinical API', sublabel: 'Intake readiness' },
    ],
    decisions: [
      'Modeled route selection around travel-time variance rather than raw shortest distance.',
      'Coupled routing with pre-arrival clinical availability so patients reach ready facilities.',
      'Kept orchestration modular via REST APIs for straightforward simulation.',
    ],
    tech: ['Python', 'ML', 'Routing', 'APIs', 'Data'],
    image:
      'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1200&q=80',
    href: 'https://github.com/Bhargavasai2005/ambulance-project',
  },
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation',
    category: 'ML / NLP',
    tag: 'Machine Learning • Analytics',
    year: '2024',
    status: 'Analytics Workflow',
    repoVisibility: 'github',
    repoNote: 'View source on GitHub',
    impact: 'Actionable cluster insights',
    description:
      'Customer behavior segmentation using unsupervised machine-learning techniques to uncover actionable groups and purchasing patterns.',
    problem:
      'Aggregate averages hide distinct customer cohorts, leading to blunt retention and campaign decisions.',
    solution:
      'Cleaned and scaled behavioral features in Pandas, evaluated optimal cluster geometry with K-Means, and translated resulting segments into clear business personas.',
    architecture: [
      { label: 'Raw Records', sublabel: 'Transaction history' },
      { label: 'Feature Prep', sublabel: 'Pandas & NumPy' },
      { label: 'K-Means', sublabel: 'Cluster discovery' },
      { label: 'Insights', sublabel: 'Cohort profiling' },
    ],
    decisions: [
      'Applied careful feature scaling so high-magnitude spend fields did not dominate distance metrics.',
      'Validated cluster count using quantitative separation rather than arbitrary bucket sizes.',
      'Summarized centroids in plain language for immediate decision-making.',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'K-Means', 'SQL'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    href: 'https://github.com/Bhargavasai2005/Customer-segementation-using-machachine-learning',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'private-genai-local-llms',
    title: 'Serving Qwen3-8B & Qwen2.5-VL in production with vLLM',
    time: '6 min read',
    date: '2026',
    topic: 'Local Inference',
    summary:
      'Architectural trade-offs from integrating open-weight LLMs and VLMs behind FastAPI and Docker Compose for ScorelyAI.',
    keyPoints: [
      'Separate OCR/VLM extraction from rubric scoring for predictable latency.',
      'Benchmark concurrent calls and token usage early using a load-test lab (up to 200 simulated students).',
      'Package app, MySQL, and Caddy reverse proxy together for reliable on-prem rollouts.',
    ],
    body: [
      'Running local models in production shifts your focus from API token bills to concurrency, timeout resilience, and GPU throughput. Serving Qwen2.5-VL and Qwen3-8B through vLLM behind clean FastAPI contracts keeps the rest of the platform decoupled from model internals.',
      'In ScorelyAI, pairing an OCR ensemble with narrow, rubric-grounded prompts consistently beats pushing entire multi-page PDFs into one oversized LLM call.',
      'A dedicated load-test harness simulating up to 200 concurrent students exposed timeout bottlenecks before real exam batches hit the system.',
    ],
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ocr-to-question-eval',
    title: 'OCR ensembles & learned-list snapping for exam scripts',
    time: '5 min read',
    date: '2026',
    topic: 'Document AI',
    summary:
      'Why combining PaddleOCR and EasyOCR with learned-list snapping solved messy handwritten cover-page matching.',
    keyPoints: [
      'Single OCR engines struggle with noisy scans and varied handwriting styles.',
      'Learned-list snapping anchors extracted IDs against known student rosters.',
      'Parallel OCR workers keep 12-page PDF batches (1–25 students) responsive.',
    ],
    body: [
      'Handwritten answer sheets rarely behave like clean digital PDFs. Crossed-out lines, skew, and varied pen pressure introduce subtle character errors on cover pages and inside answers.',
      'Combining PaddleOCR and EasyOCR into an ensemble—and snapping extracted names/roll numbers against the expected roster—dramatically improved identity matching reliability.',
      'Handling runtime crashes and timeouts explicitly at the worker level kept the rest of the batch progressing cleanly.',
    ],
    image:
      'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'live-viva-faster-whisper',
    title: 'Real-time viva assessment with Faster-Whisper (int8 CPU)',
    time: '4 min read',
    date: '2026',
    topic: 'Speech & RAG',
    summary:
      'Designing low-overhead spoken-answer evaluation using int8-quantised Faster-Whisper and Socket.IO sessions.',
    keyPoints: [
      'int8 quantisation enables practical Faster-Whisper transcription directly on CPU.',
      'Socket.IO keeps live viva questions, transcripts, and evaluation state in sync.',
      'Browser proctoring tiers turn raw events into clear, auditable policies.',
    ],
    body: [
      'Not every subsystem deserves a dedicated GPU. Quantising Faster-Whisper to int8 let us run reliable speech-to-text transcription on CPU while reserving GPU memory for vLLM grading and vision tasks.',
      'Pairing RAG-based question generation with live Socket.IO rooms enabled seamless viva sessions alongside automated spoken-answer scoring.',
      'Rule-based proctoring tiers (clean, warning, flagged with 10% penalty, auto-fail) kept integrity decisions transparent for administrators reviewing the Sessions and Results tabs.',
    ],
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'stabilising-production-ai',
    title: 'Fixing 8 production issues in an on-premises AI platform',
    time: '7 min read',
    date: '2026',
    topic: 'Production Engineering',
    summary:
      'Real debugging lessons from OCR/model timeouts, a PaddleOCR runtime crash, MySQL migrations, and a broken viva subsystem.',
    keyPoints: [
      'Model and OCR timeouts need bounded retries and clear per-page failure states.',
      'Treat schema migrations and reverse-proxy routing as first-class parts of AI delivery.',
      'Reproducible Docker Compose stacks turn firefights into quick, verifiable fixes.',
    ],
    body: [
      'Shipping the first working demo of a GenAI system is easy; keeping it stable under real batches of students is where engineering happens.',
      'Hardening ScorelyAI meant hunting down 8 distinct production bugs spanning OCR timeouts, LLM latency spikes, a PaddleOCR runtime crash, MySQL schema drift, and state bugs inside the viva flow.',
      'Every fix was backed by reproducible container builds (app, MySQL, Caddy) and repeatable stress checks in the 200-student load-test lab.',
    ],
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
  },
];

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: 'exp-1',
    title: 'OCR Ensemble',
    tag: 'PaddleOCR • EasyOCR',
    detail: 'Cover-page snapping & question segmentation',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'exp-2',
    title: 'vLLM Model Serving',
    tag: 'Qwen3-8B • Qwen2.5-VL',
    detail: 'High-throughput local inference via FastAPI',
    image:
      'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'exp-3',
    title: 'Live Viva Speech',
    tag: 'Faster-Whisper • Socket.IO',
    detail: 'int8 CPU transcription & spoken grading',
    image:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'exp-4',
    title: 'Browser Proctoring',
    tag: 'OpenCV • Tier Rules',
    detail: 'Face absence, tab switches & 10% penalty tiers',
    image:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'exp-5',
    title: 'Autonomous QA Bot',
    tag: 'Playwright • LLMs',
    detail: 'Page discovery, scenarios & screenshot evidence',
    image:
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'exp-6',
    title: 'Docker + Caddy Stack',
    tag: 'MySQL • Compose',
    detail: 'On-premises packaging & 200-student load tests',
    image:
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=700&q=80',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming and database querying languages used daily across AI & backend work.',
    tools: ['Python', 'SQL', 'JavaScript', 'PHP 8.2'],
  },
  {
    id: 'genai',
    title: 'Generative AI & Evaluation',
    description: 'Designing grounded, auditable LLM and VLM workflows with retrieval and structured scoring.',
    tools: ['LLMs', 'VLMs', 'RAG', 'Embeddings', 'Prompt Engineering', 'LLM Evaluation', 'OpenAI API'],
  },
  {
    id: 'models',
    title: 'Models & Speech',
    description: 'Deploying open-weight language, vision-language, and CPU-quantised speech models.',
    tools: ['Qwen3-8B', 'Qwen2.5-VL', 'Whisper (Faster-Whisper)', 'Hugging Face Transformers'],
  },
  {
    id: 'doc-cv',
    title: 'Document AI & Computer Vision',
    description: 'Extracting structured text, identity fields, and visual signals from noisy real-world inputs.',
    tools: ['PaddleOCR', 'EasyOCR', 'OpenCV', 'Layout Segmentation'],
  },
  {
    id: 'serving',
    title: 'Serving, Infra & Automation',
    description: 'Production APIs, reverse proxies, relational databases, and Playwright-driven QA automation.',
    tools: ['FastAPI', 'Flask', 'vLLM', 'Ollama', 'Docker', 'MySQL', 'MariaDB', 'Caddy', 'Playwright', 'FFmpeg', 'HLS', 'Git', 'Pandas', 'NumPy'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'Marri Laxman Reddy Institute of Technology and Management',
    location: 'Hyderabad',
    period: 'May 2021 – May 2025',
    score: 'CGPA: 7.4 / 10',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Generative AI', issuer: 'Infosys Springboard' },
  { title: 'Google AI/ML Developer Program', issuer: 'AICTE' },
  { title: 'Python Certification', issuer: 'HackerRank' },
];

export const STATS = [
  { value: '1 yr', label: 'AI/ML Experience', sub: 'Owning GenAI systems end to end' },
  { value: '200', label: 'Simulated Students', sub: 'Load-test lab benchmarked' },
  { value: '12', label: 'Pages / Student PDF', sub: 'Batches of 1–25 in parallel' },
  { value: '08', label: 'Prod Issues Fixed', sub: 'OCR, vLLM, MySQL & viva' },
];

export const PIPELINE_SAMPLES: PipelineSample[] = [
  {
    id: 'rag-benefits',
    label: 'Handwritten Q1: RAG',
    question: 'Explain why Retrieval-Augmented Generation improves reliability over standalone LLMs.',
    handwrittenInput:
      'RAG fetches verified expert reference answers before generation. This grounds Qwen in rubric facts, lowers hallucination, and lets reviewers trace where each awarded mark came from.',
    ocrConfidence: '96.4%',
    ocrTokens: 31,
    chunks: [
      {
        id: 'key-101',
        source: 'ExpertKey_Unit3.pdf • §2.1',
        score: 0.94,
        excerpt: 'Core concept: retrieves external verified reference context prior to token generation.',
      },
      {
        id: 'key-104',
        source: 'ExpertKey_Unit3.pdf • §2.3',
        score: 0.89,
        excerpt: 'Reliability impact: reduces hallucinations and enables source citation / auditability.',
      },
      {
        id: 'key-109',
        source: 'MarkingScheme_2026.pdf • Q1',
        score: 0.82,
        excerpt: 'Bonus credit for mentioning traceable grading or knowledge updates without retraining.',
      },
    ],
    rubric: [
      {
        criterion: 'Retrieval before generation',
        awarded: 2,
        max: 2,
        note: 'Accurately explains fetching expert answers prior to LLM scoring.',
      },
      {
        criterion: 'Hallucination reduction & grounding',
        awarded: 2,
        max: 2,
        note: 'Directly links grounded context to lower hallucination risk.',
      },
      {
        criterion: 'Traceability / auditability',
        awarded: 1,
        max: 1,
        note: 'Highlights transparent evidence trail for human reviewers.',
      },
    ],
    verdict: '5 / 5 marks — Grounded, accurate, and directly cites retrieval + auditability.',
    latenciesMs: [184, 42, 31, 410],
  },
  {
    id: 'on-prem',
    label: 'Handwritten Q2: On-Prem',
    question: 'Why deploy ScorelyAI on-premises with Docker Compose, MySQL, and Caddy?',
    handwrittenInput:
      'Sensitive exam papers cannot leave campus. Running vLLM and Qwen inside Docker Compose with MySQL and Caddy keeps data private and ensures reproducible deployments.',
    ocrConfidence: '95.1%',
    ocrTokens: 29,
    chunks: [
      {
        id: 'key-202',
        source: 'InfraRubric.pdf • §1.2',
        score: 0.93,
        excerpt: 'Data sovereignty: sensitive student records never leave the private network.',
      },
      {
        id: 'key-207',
        source: 'InfraRubric.pdf • §1.5',
        score: 0.86,
        excerpt: 'Containerization: app, DB, and reverse proxy packaged reproducibly via Docker Compose.',
      },
      {
        id: 'key-211',
        source: 'MarkingScheme_2026.pdf • Q2',
        score: 0.76,
        excerpt: 'Mention operational trade-offs like timeout resilience or hardware sizing for full credit.',
      },
    ],
    rubric: [
      {
        criterion: 'Privacy & zero data egress',
        awarded: 2,
        max: 2,
        note: 'Clearly explains why exam scripts remain on campus.',
      },
      {
        criterion: 'Docker Compose + Caddy stack',
        awarded: 1.5,
        max: 2,
        note: 'Covers packaging & reproducibility; could mention TLS/routing briefly.',
      },
      {
        criterion: 'Operational trade-offs',
        awarded: 0.5,
        max: 1,
        note: 'Hardware/VRAM sizing or timeout handling not explicitly noted.',
      },
    ],
    verdict: '4 / 5 marks — Strong privacy & stack points; add hardware/timeout note for full credit.',
    latenciesMs: [162, 39, 28, 385],
  },
];
