import { ArrowDownRight, ArrowUpRight, Command, Download, Mail, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE, ROLES } from '../data/portfolio';
import UniqueBackground from './UniqueBackground';

interface HeroProps {
  onOpenPalette: () => void;
  onCopyEmail: () => void;
}

export default function Hero({ onOpenPalette, onCopyEmail }: HeroProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [istTime, setIstTime] = useState('');
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateTime();
    const t = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const interval = window.setInterval(() => {
      setRoleIdx((v) => (v + 1) % ROLES.length);
    }, 2400);

    if (prefersReduced) {
      return () => window.clearInterval(interval);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.12, ease: 'power3.out' }
      );
    }, heroRef);

    return () => {
      window.clearInterval(interval);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden border-b border-stroke pt-24 pb-16"
    >
      <UniqueBackground variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 md:px-10">
        {/* Top telemetry row */}
        <div className="hero-reveal mb-8 flex flex-wrap items-center justify-center gap-3 md:justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-surface/75 px-3.5 py-1.5 font-mono-tech text-[11px] text-white/85 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>AI/ML Developer @ Nexcen IT Services</span>
          </div>

          <div className="inline-flex items-center gap-4 rounded-full border border-white/10 bg-bg/60 px-4 py-1.5 font-mono-tech text-[11px] text-muted backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-white/60" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span className="h-3 w-px bg-white/12" aria-hidden="true" />
            <span className="tabular-nums text-white/80">{istTime}</span>
          </div>
        </div>

        {/* Main headline */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="hero-reveal mb-5 font-mono-tech text-xs uppercase tracking-[0.3em] text-muted">
            Portfolio &bull; Systems Edition &apos;26
          </p>

          <h1
            id="main-content"
            tabIndex={-1}
            className="hero-reveal font-display text-[clamp(3.6rem,9vw,8.4rem)] italic leading-[0.9] tracking-tight text-white outline-none"
          >
            {PROFILE.name}
          </h1>

          <p className="hero-reveal mt-6 text-lg text-white/85 md:text-2xl">
            <span
              key={roleIdx}
              className="font-display text-2xl italic accent-text animate-role-fade-in md:text-3xl"
            >
              {ROLES[roleIdx]}
            </span>{' '}
            <span className="text-muted">shipping private, production-ready AI.</span>
          </p>

          <p className="hero-reveal mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted md:text-base">
            {PROFILE.summary}
          </p>

          {/* Primary actions */}
          <div className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#experience"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/24 bg-surface-elevated px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.03] hover:border-white/45 hover:bg-white/12 active:scale-[0.99]"
            >
              View Experience
              <ArrowDownRight className="h-4 w-4 accent-icon" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/16 bg-surface/75 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/35 hover:bg-surface-elevated"
            >
              <Download className="h-4 w-4 accent-icon" aria-hidden="true" />
              Resume PDF
            </a>

            <a
              href="#pipeline"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-stroke bg-bg/60 px-5 py-3 text-sm font-medium text-white/90 transition hover:border-white/30 hover:text-white"
            >
              Try RAG Lab
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-stroke bg-bg/60 px-5 py-3 text-sm font-medium text-white/90 transition hover:border-white/30 hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-stroke bg-bg/60 px-5 py-3 text-sm font-medium text-muted transition hover:border-white/25 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Copy Email
            </button>
          </div>

          <div className="hero-reveal mt-7 flex items-center justify-center">
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-[11px] text-muted transition hover:border-white/25 hover:text-white"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span>Press Ctrl/Cmd + K for quick navigation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll affordance */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-muted sm:flex"
      >
        <span>Scroll</span>
        <span className="relative h-9 w-px overflow-hidden bg-stroke">
          <span className="absolute inset-x-0 h-1/2 bg-white/80 animate-scroll-down" />
        </span>
      </div>
    </section>
  );
}
