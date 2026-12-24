import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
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
              Professional Experience
            </div>
            <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
              Where I&apos;ve <i className="accent-text">shipped</i>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
              End-to-end ownership of production Generative AI systems, OCR/VLM evaluation
              pipelines, live speech-to-text viva sessions, and full-stack deployment.
            </p>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/14 bg-surface/70 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-surface-elevated"
          >
            GitHub {PROFILE.githubHandle}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        <div className="mt-12 space-y-6">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-3xl border border-white/14 bg-surface/65 p-6 backdrop-blur-sm md:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-white/85">{item.period}</span>
                    <span className="text-white/25">&bull;</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] text-emerald-300">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Current Role
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/75">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Private Repo
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-4xl italic leading-tight text-white md:text-5xl">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-base font-medium accent-text">{item.role}</p>
                </div>

                <span className="rounded-full border border-white/12 bg-bg/65 px-4 py-1.5 font-mono-tech text-[11px] text-muted">
                  {item.type}
                </span>
              </div>

              <p className="mt-6 max-w-4xl text-sm leading-7 text-white/85 md:text-base">
                {item.summary}
              </p>

              {/* 4 Engineering Modules Grid */}
              <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                {item.modules.map((mod) => (
                  <div
                    key={mod.title}
                    className="rounded-2xl border border-white/10 bg-bg/60 p-5 transition hover:border-white/20"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-white">{mod.title}</h4>
                      <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] accent-text">
                        {mod.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-6 text-muted">{mod.detail}</p>
                  </div>
                ))}
              </div>

              {/* Production Stability & Ownership Highlights */}
              <ul className="mt-6 space-y-2.5">
                {item.highlights.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 rounded-2xl border border-white/8 bg-bg/40 px-4 py-3 text-sm leading-6 text-white/85"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-5">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono-tech text-[10px] text-white/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
