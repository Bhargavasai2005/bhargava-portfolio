import { ArrowUpRight, Bot, Send, Sparkles, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface KnowledgeChunk {
  id: string;
  source: string;
  keywords: string[];
  answer: string;
  link?: { label: string; href: string };
}

const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: 'scorelyai',
    source: 'Experience • ScorelyAI',
    keywords: [
      'scorely',
      'scorelyai',
      'exam',
      'evaluation',
      'grading',
      'handwritten',
      'nexcen',
      'lead',
      'experience',
      'work',
      'job',
      'current',
      'production',
      'issues',
      'bugs',
      'fixed',
    ],
    answer:
      'At Nexcen IT Services Pvt. Ltd. (Dec 2025 – Present), Bhargava is the Lead Developer on ScorelyAI—an end-to-end on-premises assessment platform handling PDFs up to 12 pages/student in batches of 1–25 with parallel OCR/grading workers. He built the RAG + vLLM scoring engine (Qwen2.5-VL & Qwen3-8B), PaddleOCR + EasyOCR ensemble, live viva module (Faster-Whisper int8 + Socket.IO), browser proctoring (tier rules with 10% penalty / auto-fail), fixed 8 production issues, load-tested up to 200 simulated students, and packaged it with Docker Compose + MySQL + Caddy.',
    link: { label: 'Jump to Experience', href: '#experience' },
  },
  {
    id: 'models-stack',
    source: 'Skills • Models & GenAI',
    keywords: [
      'skill',
      'skills',
      'stack',
      'tech',
      'model',
      'models',
      'qwen',
      'vllm',
      'ollama',
      'rag',
      'ocr',
      'paddleocr',
      'easyocr',
      'whisper',
      'faster-whisper',
      'opencv',
      'fastapi',
      'flask',
      'docker',
      'mysql',
      'python',
      'sql',
      'tools',
      'vlm',
      'llm',
      'embeddings',
      'openai',
    ],
    answer:
      'Core stack: Python, SQL, JavaScript, PHP 8.2. GenAI: LLMs, VLMs, RAG, Embeddings, Prompt Engineering, LLM Evaluation, OpenAI API. Models: Qwen3-8B, Qwen2.5-VL, Whisper (Faster-Whisper int8 CPU). Document AI / CV: PaddleOCR, EasyOCR, OpenCV. Serving & Infra: FastAPI, Flask, vLLM, Ollama, Docker, MySQL, MariaDB, Caddy, Playwright, FFmpeg, HLS, Hugging Face Transformers, Git, Pandas, NumPy.',
    link: { label: 'View Technical Skills', href: '#capabilities' },
  },
  {
    id: 'viva-proctoring',
    source: 'Experience • Viva & Proctoring',
    keywords: [
      'viva',
      'voice',
      'speech',
      'audio',
      'stt',
      'socket',
      'socketio',
      'proctoring',
      'camera',
      'face',
      'tab',
      'cheat',
      'penalty',
      'whisper',
      'spoken',
    ],
    answer:
      'Bhargava built ScorelyAI’s live viva assessment module using RAG-based question generation, CPU int8-quantised Faster-Whisper speech-to-text, spoken-answer evaluation, and live Socket.IO sessions. He also built browser-based proctoring detecting face absence, covered cameras, tab switches, time away, and blocked screenshot/copy shortcuts with rule-based score tiers (clean, warning, flagged with 10% penalty, auto-fail).',
    link: { label: 'See Experience Details', href: '#experience' },
  },
  {
    id: 'projects',
    source: 'Projects • Portfolio',
    keywords: [
      'project',
      'projects',
      'bot',
      'testing',
      'playwright',
      'portal',
      'lms',
      'training',
      'ffmpeg',
      'hls',
      'nlp',
      'query',
      'ambulance',
      'routing',
      'segmentation',
      'customer',
      'github',
      'repo',
      'code',
      'private',
    ],
    answer:
      'Key projects: (1) ScorelyAI Assessment Platform (private production repo), (2) Autonomous Testing Bot (ongoing — Python, Playwright, LLMs for page discovery, scenario generation & screenshot evidence), (3) NexCen AI Training Portal (production LMS — PHP 8.2, MariaDB, FFmpeg, HLS), plus public GitHub repos: NLP Query Engine, AI-Driven Ambulance Routing, and Customer Segmentation.',
    link: { label: 'Explore Featured Projects', href: '#work' },
  },
  {
    id: 'education-certs',
    source: 'Education & Certifications',
    keywords: [
      'education',
      'degree',
      'college',
      'btech',
      'cgpa',
      'gpa',
      'university',
      'marri',
      'mlritm',
      'certification',
      'certifications',
      'certificate',
      'infosys',
      'aicte',
      'google',
      'hackerrank',
      'graduate',
      '2025',
    ],
    answer:
      'B.Tech in Computer Science & Engineering (AI & ML) from Marri Laxman Reddy Institute of Technology and Management, Hyderabad (May 2021 – May 2025, CGPA: 7.4 / 10). Certifications: Generative AI (Infosys Springboard), Google AI/ML Developer Program (AICTE), and Python Certification (HackerRank).',
    link: { label: 'Jump to Education', href: '#capabilities' },
  },
  {
    id: 'contact-hire',
    source: 'Profile • Contact & Hiring',
    keywords: [
      'hire',
      'contact',
      'email',
      'phone',
      'number',
      'call',
      'linkedin',
      'github',
      'location',
      'hyderabad',
      'available',
      'availability',
      'role',
      'roles',
      'why',
      'summary',
    ],
    answer:
      `Bhargava is based in Hyderabad, India, and is open to AI/ML, GenAI, and Full-Stack roles. You can reach him at ${PROFILE.email}, call ${PROFILE.phone}, connect on LinkedIn, or view public code at github.com/Bhargavasai2005. For confidential projects (ScorelyAI, NexCen Portal), he offers live architecture walkthroughs.`,
    link: { label: 'Go to Contact', href: '#contact' },
  },
];

const SUGGESTED_QUESTIONS = [
  'What did he build in ScorelyAI?',
  'What models & OCR tools does he use?',
  'Tell me about his testing bot & LMS',
  'Education, certs & how to contact?',
];

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: string;
  confidence?: number;
  link?: { label: string; href: string };
}

function retrieveAnswer(question: string): {
  text: string;
  source: string;
  confidence: number;
  link?: { label: string; href: string };
} {
  const q = question.toLowerCase();
  const words = q.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean);

  let bestChunk = KNOWLEDGE_BASE[0];
  let bestScore = 0;

  for (const chunk of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? 3 : 2;
      } else if (words.some((w) => w.length > 2 && kw.includes(w))) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestChunk = chunk;
    }
  }

  if (bestScore === 0) {
    return {
      text:
        'I can answer questions about Bhargava’s experience at Nexcen IT Services (ScorelyAI), his AI/ML & GenAI tech stack (Qwen, vLLM, PaddleOCR, Faster-Whisper), projects (Autonomous Testing Bot, NexCen AI Training Portal, public GitHub repos), education, or contact details.',
      source: 'Resume Index • Overview',
      confidence: 62,
      link: { label: 'View Experience', href: '#experience' },
    };
  }

  const confidence = Math.min(98, 72 + bestScore * 5);
  return {
    text: bestChunk.answer,
    source: bestChunk.source,
    confidence,
    link: bestChunk.link,
  };
}

interface ResumeCopilotProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeCopilot({ open, onClose }: ResumeCopilotProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I’m a client-side grounded assistant indexed on Chinta Bhargava Sai’s resume. Ask anything about ScorelyAI, his models & stack, projects, education, or how to reach him.',
      source: 'Resume Index • Ready',
      confidence: 100,
    },
  ]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const ask = (text: string) => {
    const trimmed = text.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 240);
    if (!trimmed) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const res = retrieveAnswer(trimmed);
    const botMsg: ChatMsg = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: res.text,
      source: res.source,
      confidence: res.confidence,
      link: res.link,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="copilot-title"
      onClose={onClose}
      className="m-auto w-[min(94vw,560px)] overflow-hidden rounded-3xl border border-white/14 bg-surface/95 shadow-2xl shadow-black/75 backdrop-blur-2xl"
    >
      <div className="flex h-[min(86dvh,640px)] flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-2xl accent-gradient text-bg">
            <Bot className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h1 id="copilot-title" className="text-sm font-semibold text-white">
              Ask Bhargava&apos;s Resume AI
            </h1>
            <p className="font-mono-tech text-[10px] text-muted">
              Grounded client-side retriever &bull; Zero external API
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume assistant"
          className="grid h-8 w-8 place-items-center rounded-full border border-white/12 text-muted transition hover:border-white/30 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                msg.role === 'user'
                  ? 'border border-white/22 bg-surface-elevated text-white'
                  : 'border border-white/10 bg-bg/80 text-white/90'
              }`}
            >
              <p>{msg.text}</p>
              {msg.source && (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2 font-mono-tech text-[10px]">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3 accent-icon" aria-hidden="true" />
                    <span className="accent-text">{msg.source}</span>
                  </span>
                  {typeof msg.confidence === 'number' && (
                    <span className="text-emerald-300 tabular-nums">
                      {msg.confidence}% match
                    </span>
                  )}
                </div>
              )}
              {msg.link && (
                <a
                  href={msg.link.href}
                  onClick={onClose}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  {msg.link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Suggested prompts */}
      <div className="flex flex-wrap gap-2 border-t border-white/8 px-4 py-3">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => ask(q)}
            className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/85 transition hover:border-white/28 hover:bg-white/10"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 p-4">
        <label htmlFor="copilot-input" className="sr-only">
          Ask a question about Bhargava&apos;s resume
        </label>
        <input
          id="copilot-input"
          ref={inputRef}
          type="text"
          maxLength={240}
          autoComplete="off"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about ScorelyAI, vLLM, projects, or hiring..."
          className="flex-1 rounded-full border border-white/12 bg-bg/80 px-4 py-2.5 text-sm text-white placeholder:text-muted focus:border-white/30 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send question"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/22 bg-surface-elevated text-white transition hover:scale-105 hover:border-white/45 hover:bg-white/12"
        >
          <Send className="h-4 w-4 text-white" aria-hidden="true" />
        </button>
      </form>
      </div>
    </dialog>
  );
}
