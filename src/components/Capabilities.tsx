import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CAPABILITIES, CERTIFICATIONS, EDUCATION, STATS } from '../data/portfolio';

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Stats bar */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rounded-3xl border border-white/10 bg-surface/65 p-6"
            >
              <div className="font-display text-5xl leading-none text-white tabular-nums md:text-6xl">
                {stat.value}
              </div>
              <div className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-white/85">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-muted">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Technical Skills Bento */}
        <div className="mt-20">
          <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="h-px w-8 accent-gradient" aria-hidden="true" />
            Technical Skills
          </div>
          <h2 className="font-display text-5xl leading-[0.95] text-white md:text-6xl">
            How I build <i>AI systems</i>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`rounded-3xl border border-white/10 bg-surface/55 p-6 transition hover:border-white/22 hover:bg-surface/85 md:p-7 ${
                  idx === CAPABILITIES.length - 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl italic text-white md:text-3xl">
                    {cap.title}
                  </h3>
                  <span className="font-mono-tech text-[11px] text-muted">0{idx + 1}</span>
                </div>
                <p className="mt-2.5 text-sm leading-6 text-muted">{cap.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cap.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-bg/70 px-3 py-1 font-mono-tech text-[11px] text-white/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-surface/55 p-6 md:col-span-7 md:p-8">
            <div className="mb-4 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em]">
              <GraduationCap className="h-4 w-4 accent-icon" aria-hidden="true" />
              <span className="accent-text">Education</span>
            </div>
            {EDUCATION.map((edu) => (
              <div key={edu.institution}>
                <h3 className="font-display text-3xl italic text-white">{edu.degree}</h3>
                <p className="mt-2 text-sm text-white/85">
                  {edu.institution} &bull; {edu.location}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 font-mono-tech text-[11px]">
                  <span className="rounded-full border border-white/12 bg-bg/70 px-3 py-1 text-muted">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-emerald-300">
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-white/10 bg-surface/55 p-6 md:col-span-5 md:p-8">
            <div className="mb-4 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em]">
              <Award className="h-4 w-4 accent-icon" aria-hidden="true" />
              <span className="accent-text">Certifications</span>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col rounded-2xl border border-white/8 bg-bg/55 px-4 py-3"
                >
                  <span className="text-sm font-medium text-white">{cert.title}</span>
                  <span className="mt-0.5 font-mono-tech text-[11px] text-muted">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
