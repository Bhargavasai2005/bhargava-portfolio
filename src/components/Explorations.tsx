import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { EXPLORATIONS, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Explorations() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.parallax-odd', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to('.parallax-even', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="h-px w-8 accent-gradient" aria-hidden="true" />
              Visual Lab
            </div>
            <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
              System <i>explorations</i>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-base">
              Ongoing experiments across retrieval geometry, document vision, evaluation harnesses,
              and human-in-the-loop AI interfaces.
            </p>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/14 bg-surface/60 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-surface-elevated"
          >
            GitHub Profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORATIONS.map((item, idx) => (
            <div
              key={item.id}
              className={`group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-surface ${
                idx % 2 === 0 ? 'parallax-odd' : 'parallax-even'
              }`}
            >
              <img
                src={item.image}
                alt={`${item.title}: ${item.detail}`}
                className="h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-75"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] accent-text">
                  {item.tag}
                </span>
                <h3 className="mt-1 font-display text-2xl italic text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-5 text-white/70">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
