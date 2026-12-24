import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cpu,
  Download,
  Mail,
  Palette,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AccentTheme,
  JOURNAL_ENTRIES,
  JournalEntry,
  PROFILE,
  PROJECTS,
  Project,
} from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenCopilot: () => void;
  onSelectProject: (p: Project) => void;
  onSelectJournal: (j: JournalEntry) => void;
  onAccentChange: (theme: AccentTheme) => void;
  onCopyEmail: () => void;
}

interface ActionItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpenCopilot,
  onSelectProject,
  onSelectJournal,
  onAccentChange,
  onCopyEmail,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery('');
      dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without closedby="any" (e.g., Safari)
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

  const jumpTo = (hash: string) => {
    onClose();
    const target = document.querySelector(hash);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = useMemo<ActionItem[]>(
    () => [
      {
        id: 'ask-ai',
        group: 'Navigate',
        label: "Ask Bhargava's Resume AI",
        hint: 'Assistant',
        icon: <Sparkles className="h-4 w-4 accent-icon" aria-hidden="true" />,
        run: () => {
          onClose();
          onOpenCopilot();
        },
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Jump to Experience & Active Builds',
        hint: '#experience',
        icon: <Briefcase className="h-4 w-4" aria-hidden="true" />,
        run: () => jumpTo('#experience'),
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Jump to Featured Projects',
        hint: '#work',
        icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
        run: () => jumpTo('#work'),
      },
      {
        id: 'nav-lab',
        group: 'Navigate',
        label: 'Jump to Live RAG Pipeline Lab',
        hint: '#pipeline',
        icon: <Cpu className="h-4 w-4" aria-hidden="true" />,
        run: () => jumpTo('#pipeline'),
      },
      {
        id: 'nav-github',
        group: 'Contact',
        label: `Open GitHub (${PROFILE.githubHandle})`,
        hint: 'github.com',
        icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onClose();
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'nav-journal',
        group: 'Navigate',
        label: 'Jump to Technical Journal',
        hint: '#journal',
        icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
        run: () => jumpTo('#journal'),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies',
        label: p.title,
        hint: p.category,
        icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onClose();
          onSelectProject(p);
        },
      })),
      ...JOURNAL_ENTRIES.map((j) => ({
        id: `journal-${j.id}`,
        group: 'Journal Notes',
        label: j.title,
        hint: j.time,
        icon: <BookOpen className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onClose();
          onSelectJournal(j);
        },
      })),
      {
        id: 'theme-cyan',
        group: 'Theme Accent',
        label: 'Switch accent to Obsidian Cyan',
        icon: <Palette className="h-4 w-4 text-sky-400" aria-hidden="true" />,
        run: () => {
          onAccentChange('cyan');
          onClose();
        },
      },
      {
        id: 'theme-emerald',
        group: 'Theme Accent',
        label: 'Switch accent to Emerald Signal',
        icon: <Palette className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
        run: () => {
          onAccentChange('emerald');
          onClose();
        },
      },
      {
        id: 'theme-amber',
        group: 'Theme Accent',
        label: 'Switch accent to Warm Amber',
        icon: <Palette className="h-4 w-4 text-amber-400" aria-hidden="true" />,
        run: () => {
          onAccentChange('amber');
          onClose();
        },
      },
      {
        id: 'download-resume',
        group: 'Contact',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: <Download className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onClose();
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = PROFILE.resumeFileName;
          a.click();
        },
      },
      {
        id: 'act-email',
        group: 'Contact',
        label: `Copy email (${PROFILE.email})`,
        icon: <Mail className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
    ],
    [onAccentChange, onClose, onCopyEmail, onOpenCopilot, onSelectJournal, onSelectProject]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint ?? '').toLowerCase().includes(q)
    );
  }, [actions, query]);

  const groups = useMemo(() => {
    const map = new Map<string, ActionItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="command-palette-title"
      onClose={onClose}
      className="m-auto w-[min(92vw,620px)] overflow-hidden rounded-3xl border border-white/14 bg-surface/95 shadow-2xl shadow-black/70 backdrop-blur-2xl"
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
        <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
        <label htmlFor="command-search" id="command-palette-title" className="sr-only">
          Command palette search
        </label>
        <input
          id="command-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, notes, sections, or themes..."
          className="w-full bg-transparent text-sm text-white placeholder:text-muted focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close command palette"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-muted transition hover:border-white/25 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[60dvh] overflow-y-auto p-3">
        {groups.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-muted">
            No matches for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          groups.map(([groupName, items]) => (
            <div key={groupName} className="mb-3 last:mb-0">
              <div className="px-3 pb-1.5 pt-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-muted">
                {groupName}
              </div>
              <ul className="space-y-0.5">
                {items.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left text-sm text-white/90 transition hover:bg-white/8 hover:text-white"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="text-muted">{item.icon}</span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.hint && (
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] text-muted">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 font-mono-tech text-[10px] text-muted">
        <span>ESC to close</span>
        <span>Ctrl / Cmd + K</span>
      </div>
    </dialog>
  );
}
