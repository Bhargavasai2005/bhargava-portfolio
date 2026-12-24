import { Command } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AccentTheme, PROFILE } from '../data/portfolio';

interface NavbarProps {
  accent: AccentTheme;
  onAccentChange: (theme: AccentTheme) => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Lab', href: '#pipeline' },
  { label: 'Journal', href: '#journal' },
  { label: 'Connect', href: '#connect' },
];

const ACCENT_OPTIONS: { id: AccentTheme; label: string; color: string }[] = [
  { id: 'cyan', label: 'Cyan theme', color: '#38bdf8' },
  { id: 'emerald', label: 'Emerald theme', color: '#34d399' },
  { id: 'amber', label: 'Amber theme', color: '#f59e0b' },
];

export default function Navbar({ accent, onAccentChange, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 md:pt-5">
      <nav
        aria-label="Primary"
        className={`flex items-center gap-1 rounded-full border border-white/12 bg-surface/80 p-1.5 backdrop-blur-xl transition-all duration-300 ${
          scrolled ? 'border-white/18 shadow-2xl shadow-black/50' : ''
        }`}
      >
        <a
          href="#home"
          aria-label="Chinta Bhargava Sai Home"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full p-[1.5px] accent-gradient transition hover:scale-105"
        >
          <span className="grid h-full w-full place-items-center rounded-full bg-bg font-display text-[13px] italic text-white">
            {PROFILE.monogram}
          </span>
        </a>

        <span className="mx-1 hidden h-4 w-px bg-white/12 sm:block" aria-hidden="true" />

        <ul className="flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-[34px] items-center rounded-full px-2.5 text-xs font-medium text-muted transition hover:bg-white/8 hover:text-white sm:px-3.5 sm:text-[13px]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="mx-1 hidden h-4 w-px bg-white/12 md:block" aria-hidden="true" />

        <div className="hidden items-center gap-1 px-1 md:flex" role="group" aria-label="Accent color">
          {ACCENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onAccentChange(opt.id)}
              aria-label={opt.label}
              aria-pressed={accent === opt.id}
              className={`grid h-6 w-6 place-items-center rounded-full transition ${
                accent === opt.id ? 'bg-white/14 scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: opt.color }}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Open command palette"
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-3 text-xs font-medium text-white transition hover:border-white/25 hover:bg-white/12"
        >
          <Command className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline font-mono-tech text-[11px] text-white/80">K</span>
        </button>
      </nav>
    </header>
  );
}
