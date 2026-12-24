import { motion } from 'framer-motion';
import { ArrowUpRight, Lock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, Project } from '../data/portfolio';

const CATEGORIES = ['All', 'GenAI / RAG', 'Full-Stack', 'Automation', 'ML / NLP'] as const;

export default function SelectedWorks({ onSelect }: { onSelect: (p: Project) => void }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleSpotlight = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="work"
      className="border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="h-px w-8 accent-gradient" aria-hidden="true" />
            Selected Systems
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                Featured <i>projects</i>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-base">
                Click any card to open its full case study, pipeline architecture diagram, and key
                engineering decisions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    filter === cat
                      ? 'border border-white/35 bg-surface-elevated text-white'
                      : 'border border-white/10 bg-bg/50 text-muted hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {visible.map((p, i) => {
            const spanClass =
              filter === 'All'
                ? i % 2 === 0
                  ? 'md:col-span-7'
                  : 'md:col-span-5'
                : 'md:col-span-6';
            return (
              <motion.button
                key={p.id}
                layout
                type="button"
                onClick={() => onSelect(p)}
                onPointerMove={handleSpotlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={`spotlight-card group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-surface p-6 text-left transition duration-300 hover:border-white/28 md:p-8 ${spanClass}`}
              >
                {/* Background image with refined editorial scrim */}
                <img
                  src={p.image}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 transition duration-700 group-hover:scale-105 group-hover:opacity-38"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/45"
                />

                {/* Top row */}
                <div className="relative z-10 flex w-full items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/14 bg-bg/70 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white/85 backdrop-blur-md">
                      {p.category}
                    </span>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono-tech text-[10px] text-emerald-300 backdrop-blur-md">
                      {p.impact}
                    </span>
                    {p.repoVisibility === 'private' && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-bg/75 px-2.5 py-1 font-mono-tech text-[10px] text-white/75 backdrop-blur-md">
                        <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                        Private Repo
                      </span>
                    )}
                    {p.repoVisibility === 'active' && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 font-mono-tech text-[10px] text-sky-200 backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        Active Build
                      </span>
                    )}
                  </div>

                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-bg/70 text-white transition group-hover:border-white group-hover:bg-white group-hover:text-bg">
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom content — always visible for great UX */}
                <div className="relative z-10 mt-20">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
                    {p.tag} &bull; {p.year}
                  </div>
                  <h3 className="mt-2 font-display text-3xl italic leading-[1.02] text-white sm:text-4xl md:text-[2.6rem]">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">{p.description}</p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/14 bg-white/[0.06] px-2.5 py-1 font-mono-tech text-[10px] text-white/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      {p.repoVisibility === 'github' && (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-bg/80 px-3 py-1 font-mono-tech text-[10px] text-white transition hover:border-white hover:bg-white hover:text-bg"
                        >
                          GitHub ↗
                        </a>
                      )}
                      <span className="font-mono-tech text-[11px] accent-text">
                        Case study &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
