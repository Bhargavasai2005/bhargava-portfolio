import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ENTRIES, JournalEntry } from '../data/portfolio';

export default function Journal({ onSelect }: { onSelect: (entry: JournalEntry) => void }) {
  return (
    <section
      id="journal"
      className="border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="h-px w-8 accent-gradient" aria-hidden="true" />
              Engineering Notes
            </div>
            <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
              Recent <i>thoughts</i>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-base">
              Practical lessons from building private GenAI pipelines, OCR evaluation flows, and
              local-first deployments. Click any note to read.
            </p>
          </div>
        </div>

        <ul className="space-y-3">
          {JOURNAL_ENTRIES.map((j, i) => (
            <motion.li
              key={j.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
            >
              <button
                type="button"
                onClick={() => onSelect(j)}
                className="group flex w-full items-center gap-4 rounded-3xl border border-white/10 bg-surface/40 p-3 text-left transition hover:border-white/24 hover:bg-surface/85 sm:gap-6 sm:p-4"
              >
                <img
                  src={j.image}
                  alt=""
                  className="h-16 w-20 shrink-0 rounded-2xl object-cover opacity-80 transition group-hover:opacity-100 sm:h-20 sm:w-28"
                />
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] accent-text">
                    <span>{j.topic}</span>
                    <span className="text-muted">&bull;</span>
                    <span className="text-muted">
                      {j.time} &middot; {j.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl italic text-white sm:text-3xl">
                    {j.title}
                  </h3>
                </div>
                <span className="mr-2 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-muted transition group-hover:border-white group-hover:bg-white group-hover:text-bg">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
