import { ArrowUpRight, Copy, Download, Mail, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import UniqueBackground from './UniqueBackground';

export default function Footer({ onCopyEmail }: { onCopyEmail: () => void }) {
  const [paused, setPaused] = useState(false);

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg px-6 pb-10 pt-20 md:px-10">
      <UniqueBackground variant="footer" />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Pauseable Marquee (WCAG 2.2.2) */}
        <div className="relative overflow-hidden border-y border-white/10 py-5">
          <div className={`marquee-track ${paused ? 'is-paused' : ''}`} aria-hidden="true">
            <span className="pr-10 font-display text-[10vw] uppercase leading-none text-white/85 lg:text-[7.5rem]">
              PRIVATE GENAI &bull; LOCAL LLMS &bull; RAG SYSTEMS &bull;
            </span>
            <span className="pr-10 font-display text-[10vw] uppercase leading-none text-white/85 lg:text-[7.5rem]">
              PRIVATE GENAI &bull; LOCAL LLMS &bull; RAG SYSTEMS &bull;
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play scrolling banner' : 'Pause scrolling banner'}
            className="absolute right-0 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-bg/85 text-white backdrop-blur-md transition hover:border-white/40"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Contact CTA */}
        <div className="flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
              Have a problem worth solving with AI?
            </div>
            <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[0.92] text-white sm:text-6xl md:text-8xl">
              Let&apos;s build something <i className="accent-text">intelligent.</i>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/24 bg-surface-elevated px-7 py-3.5 text-sm font-medium text-white transition hover:scale-[1.03] hover:border-white/45 hover:bg-white/12"
            >
              <Mail className="h-4 w-4 accent-icon" aria-hidden="true" />
              Email me
              <ArrowUpRight className="h-4 w-4 text-white/80" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/18 bg-surface/80 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/35"
            >
              <Download className="h-4 w-4 accent-icon" aria-hidden="true" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/18 bg-surface/80 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/35"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copy address
            </button>
          </div>
        </div>

        {/* Bottom links */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn ↗
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>
            <a href={`mailto:${PROFILE.email}`} className="transition hover:text-white">
              {PROFILE.email}
            </a>
            <a href={PROFILE.phoneHref} className="transition hover:text-white tabular-nums">
              {PROFILE.phone}
            </a>
          </div>

          <div className="inline-flex items-center gap-2 text-white/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
