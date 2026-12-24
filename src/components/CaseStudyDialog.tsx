import { ArrowRight, ArrowUpRight, CheckCircle2, Lock, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PROFILE, Project } from '../data/portfolio';

interface CaseStudyDialogProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyDialog({ project, onClose }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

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

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="case-study-title"
      onClose={onClose}
      className="m-auto w-[min(94vw,860px)] max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/14 bg-surface shadow-2xl shadow-black/75"
    >
      {project && (
        <div>
          {/* Hero banner */}
          <div className="relative h-56 overflow-hidden border-b border-white/10 sm:h-64">
            <img
              src={project.image}
              alt=""
              className="h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/65 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              autoFocus
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/18 bg-bg/75 text-white backdrop-blur-md transition hover:bg-white hover:text-bg"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <div className="mb-2 flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/75">
                <span>{project.tag}</span>
                <span>&bull;</span>
                <span>{project.year}</span>
              </div>
              <h1
                id="case-study-title"
                className="font-display text-4xl italic leading-none text-white sm:text-5xl"
              >
                {project.title}
              </h1>
            </div>
          </div>

          <div className="space-y-8 p-6 md:p-8">
            {/* Quick metadata */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-bg/60 p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-muted">
                  Status
                </div>
                <div className="mt-1 text-sm font-medium text-white">{project.status}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-bg/60 p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-muted">
                  Primary Focus
                </div>
                <div className="mt-1 text-sm font-medium text-white">{project.impact}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-bg/60 p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-muted">
                  Domain
                </div>
                <div className="mt-1 text-sm font-medium text-white">{project.category}</div>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted">
                  The Challenge
                </h2>
                <p className="mt-2.5 text-sm leading-7 text-white/85">{project.problem}</p>
              </div>
              <div>
                <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted">
                  The Architecture
                </h2>
                <p className="mt-2.5 text-sm leading-7 text-white/85">{project.solution}</p>
              </div>
            </div>

            {/* System Flow Diagram */}
            <div>
              <h2 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted">
                Pipeline Flow
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                {project.architecture.map((node, i) => (
                  <div
                    key={node.label}
                    className="relative flex flex-col justify-between rounded-2xl border border-white/12 bg-bg/75 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] accent-text">
                        0{i + 1}
                      </span>
                      {i < project.architecture.length - 1 && (
                        <ArrowRight
                          className="hidden h-3.5 w-3.5 text-muted sm:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="mt-3">
                      <div className="text-sm font-semibold text-white">{node.label}</div>
                      <div className="mt-0.5 text-xs text-muted">{node.sublabel}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Engineering Decisions */}
            <div>
              <h2 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted">
                Key Engineering Decisions
              </h2>
              <ul className="space-y-2.5">
                {project.decisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 rounded-2xl border border-white/8 bg-bg/45 px-4 py-3 text-sm leading-6 text-white/85"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Confidential notice for private/active builds */}
            {project.repoVisibility !== 'github' && (
              <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-bg/70 px-4 py-3 text-xs leading-5 text-muted">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/75" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-white">Confidentiality notice:</strong>{' '}
                  Proprietary source code, internal prompts, and user data are omitted. High-level
                  architecture and verified engineering decisions can be walked through live on
                  request.
                </span>
              </div>
            )}

            {/* Stack & CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-white/85"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.repoVisibility === 'github' ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-bg/70 px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/40"
                  >
                    View GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono-tech text-[11px] text-white/75">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.repoNote}
                  </span>
                )}

                <a
                  href={
                    project.repoVisibility === 'github'
                      ? '#contact'
                      : `mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          `Architecture walkthrough: ${project.title}`
                        )}`
                  }
                  onClick={project.repoVisibility === 'github' ? onClose : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-white/24 bg-surface-elevated px-5 py-2.5 text-sm font-medium text-white transition hover:scale-[1.03] hover:border-white/45 hover:bg-white/12"
                >
                  {project.repoVisibility === 'github'
                    ? 'Discuss this system'
                    : 'Request architecture walkthrough'}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
