import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  FileScan,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PIPELINE_SAMPLES } from '../data/portfolio';

const STAGES = [
  {
    id: 0,
    code: '01',
    title: 'OCR Ensemble',
    subtitle: 'PaddleOCR + EasyOCR',
    icon: FileScan,
  },
  {
    id: 1,
    code: '02',
    title: 'Chunk & Embed',
    subtitle: 'Question segments',
    icon: Layers,
  },
  {
    id: 2,
    code: '03',
    title: 'RAG Retrieval',
    subtitle: 'Expert ref answers',
    icon: Database,
  },
  {
    id: 3,
    code: '04',
    title: 'vLLM Grading',
    subtitle: 'Qwen2.5-VL / Qwen3-8B',
    icon: Sparkles,
  },
];

export default function PipelineSimulator() {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [activeStage, setActiveStage] = useState(3);
  const [isRunning, setIsRunning] = useState(false);

  const sample = PIPELINE_SAMPLES[sampleIdx];

  useEffect(() => {
    if (!isRunning) return;
    if (activeStage >= 3) {
      setIsRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveStage((s) => s + 1);
    }, 680);
    return () => window.clearTimeout(timer);
  }, [activeStage, isRunning]);

  const handleRun = () => {
    setActiveStage(0);
    setIsRunning(true);
  };

  const handleSelectSample = (idx: number) => {
    setSampleIdx(idx);
    setActiveStage(0);
    setIsRunning(true);
  };

  const totalLatency = sample.latenciesMs
    .slice(0, activeStage + 1)
    .reduce((acc, v) => acc + v, 0);

  return (
    <section
      id="pipeline"
      className="relative overflow-hidden border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dot-grid opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="h-px w-8 accent-gradient" aria-hidden="true" />
              Interactive Architecture Demo
            </div>
            <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
              Inside the <i className="accent-text">RAG pipeline</i>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
              A live walkthrough modeled after <strong className="font-medium text-white">ScorelyAI</strong>{' '}
              at Nexcen IT Services (up to 12 pages/student, 1–25 batch workers, 200-student load
              test lab). Step through PaddleOCR + EasyOCR, RAG retrieval, and Qwen2.5-VL / Qwen3-8B
              scoring via vLLM.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/8 px-3.5 py-2 font-mono-tech text-[11px] text-emerald-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulated Local-Only Execution</span>
          </div>
        </motion.div>

        {/* Main interactive console */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-white/12 bg-surface/85 backdrop-blur-xl shadow-2xl shadow-black/40">
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sample answer selector">
              {PIPELINE_SAMPLES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectSample(idx)}
                  aria-pressed={sampleIdx === idx}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    sampleIdx === idx
                      ? 'border border-white/35 bg-surface-elevated text-white'
                      : 'border border-white/10 bg-bg/50 text-muted hover:border-white/25 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[11px] text-muted tabular-nums">
                Elapsed: <strong className="text-white">{totalLatency}ms</strong>
              </span>
              <button
                type="button"
                onClick={handleRun}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/18"
              >
                {isRunning ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Replay Trace
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4-Stage Pipeline Stepper */}
          <div className="grid grid-cols-2 border-b border-white/10 lg:grid-cols-4">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isDone = idx <= activeStage;
              const isCurrent = idx === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setActiveStage(idx);
                  }}
                  aria-pressed={isCurrent}
                  className={`group relative flex items-center gap-3 border-b border-r border-white/8 px-5 py-4 text-left transition last:border-r-0 lg:border-b-0 ${
                    isCurrent
                      ? 'bg-white/[0.07]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] accent-gradient"
                    />
                  )}
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl border transition ${
                      isDone
                        ? 'border-white/25 bg-white/10 text-white'
                        : 'border-white/10 bg-bg/50 text-muted'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[10px] text-muted">{stage.code}</span>
                      <span className="truncate text-sm font-medium text-white">{stage.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span className="truncate">{stage.subtitle}</span>
                      {isDone && (
                        <span className="font-mono-tech text-[10px] text-white/70 tabular-nums">
                          {sample.latenciesMs[idx]}ms
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Inspector body */}
          <div className="grid grid-cols-1 gap-6 p-6 md:p-8 lg:grid-cols-12">
            {/* Left column: Input & Question */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-bg/70 p-5">
                <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>Exam Prompt</span>
                  <span>Question Scoped</span>
                </div>
                <p className="text-sm font-medium leading-6 text-white">{sample.question}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-bg/70 p-5">
                <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>Extracted Script</span>
                  <span className="text-emerald-300 tabular-nums">
                    OCR {sample.ocrConfidence}
                  </span>
                </div>
                <p className="font-mono-tech text-xs leading-6 text-white/80">
                  &ldquo;{sample.handwrittenInput}&rdquo;
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-muted">
                    {sample.ocrTokens} tokens parsed
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-muted">
                    Docker • Air-gapped
                  </span>
                </div>
              </div>
            </div>

            {/* Right column: Stage Output */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-white/10 bg-bg/75 p-5 md:p-6">
                {activeStage === 0 && (
                  <motion.div
                    key="stage-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-4"
                  >
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] accent-text">
                      Stage 01 &bull; OCR + Vision Extraction
                    </div>
                    <p className="text-sm leading-6 text-white/85">
                      Layout parser isolates question regions, strips margin noise, and normalizes
                      handwritten lines while preserving reading order before embedding.
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Confidence', val: sample.ocrConfidence },
                        { label: 'Tokens', val: String(sample.ocrTokens) },
                        { label: 'Route', val: 'Auto-Approved' },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-white/10 bg-surface/80 p-3.5"
                        >
                          <div className="font-mono-tech text-[10px] uppercase text-muted">
                            {stat.label}
                          </div>
                          <div className="mt-1 font-mono-tech text-lg font-medium text-white tabular-nums">
                            {stat.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStage === 1 && (
                  <motion.div
                    key="stage-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-4"
                  >
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] accent-text">
                      Stage 02 &bull; Semantic Chunking &amp; Embedding
                    </div>
                    <p className="text-sm leading-6 text-white/85">
                      The extracted answer is converted into a normalized dense vector inside the
                      local embedding worker so similarity matches meaning rather than exact wording.
                    </p>
                    <div className="rounded-xl border border-white/10 bg-surface/90 p-4 font-mono-tech text-xs text-white/75">
                      <div className="mb-2 text-[10px] uppercase tracking-wider text-muted">
                        Normalized Vector Preview (truncated)
                      </div>
                      <div className="break-all leading-6 text-white/80">
                        [ 0.0412, -0.1844, 0.2931, 0.0087, -0.1120, 0.4408, -0.0623, 0.1955, ... ]
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeStage === 2 && (
                  <motion.div
                    key="stage-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-4"
                  >
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] accent-text">
                      Stage 03 &bull; Qdrant Vector Retrieval (Top-3)
                    </div>
                    <div className="space-y-3">
                      {sample.chunks.map((chunk) => (
                        <div
                          key={chunk.id}
                          className="rounded-xl border border-white/10 bg-surface/80 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-tech text-[11px] text-white/85">
                              {chunk.source}
                            </span>
                            <span className="font-mono-tech text-[11px] text-emerald-300 tabular-nums">
                              cos {chunk.score.toFixed(2)}
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                            <div
                              className="h-full rounded-full accent-gradient"
                              style={{ width: `${Math.round(chunk.score * 100)}%` }}
                            />
                          </div>
                          <p className="mt-2 text-xs leading-5 text-muted">{chunk.excerpt}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStage === 3 && (
                  <motion.div
                    key="stage-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] accent-text">
                        Stage 04 &bull; Local Qwen Rubric Verdict
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Auditable Output
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {sample.rubric.map((item) => (
                        <div
                          key={item.criterion}
                          className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-white/10 bg-surface/80 p-3.5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium text-white">{item.criterion}</div>
                            <p className="mt-0.5 text-xs text-muted">{item.note}</p>
                          </div>
                          <span className="shrink-0 rounded-full border border-white/14 bg-white/8 px-3 py-1 font-mono-tech text-xs text-white tabular-nums">
                            {item.awarded} / {item.max}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-white/14 bg-white/[0.05] px-4 py-3 text-sm font-medium text-white">
                      {sample.verdict}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
