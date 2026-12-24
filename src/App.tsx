import { Sparkles } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import Capabilities from './components/Capabilities';
import CaseStudyDialog from './components/CaseStudyDialog';
import CommandPalette from './components/CommandPalette';
import ContactForm from './components/ContactForm';
import Experience from './components/Experience';
import Explorations from './components/Explorations';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Journal from './components/Journal';
import JournalDialog from './components/JournalDialog';
import Navbar from './components/Navbar';
import PipelineSimulator from './components/PipelineSimulator';
import ResumeCopilot from './components/ResumeCopilot';
import SelectedWorks from './components/SelectedWorks';
import Toast from './components/Toast';
import { AccentTheme, JournalEntry, PROFILE, Project } from './data/portfolio';

export default function App() {
  const [accent, setAccent] = useState<AccentTheme>(() => {
    try {
      const saved = localStorage.getItem('portfolio-accent');
      if (saved === 'cyan' || saved === 'emerald' || saved === 'amber') return saved;
    } catch {
      // ignore storage errors
    }
    return 'cyan';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeJournal, setActiveJournal] = useState<JournalEntry | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Apply accent theme token to <html>
  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      localStorage.setItem('portfolio-accent', accent);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  // Global Cmd/Ctrl + K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll progress bar fallback for browsers without native animation-timeline: scroll()
  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? window.scrollY / scrollable : 0;
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }, [showToast]);

  const handleAccentChange = useCallback(
    (next: AccentTheme) => {
      setAccent(next);
      showToast(`Accent switched to ${next}`);
    },
    [showToast]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div id="scroll-progress-bar" className="scroll-progress" aria-hidden="true" />

      <Navbar
        accent={accent}
        onAccentChange={handleAccentChange}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <Hero
          onOpenPalette={() => setPaletteOpen(true)}
          onCopyEmail={handleCopyEmail}
        />
        <Experience />
        <SelectedWorks onSelect={setActiveProject} />
        <PipelineSimulator />
        <Capabilities />
        <Journal onSelect={setActiveJournal} />
        <Explorations />
        <ContactForm onNotify={showToast} />
      </main>

      <Footer onCopyEmail={handleCopyEmail} />

      {/* Floating Ask Resume AI trigger */}
      <button
        type="button"
        onClick={() => setCopilotOpen(true)}
        aria-label="Open Resume AI Assistant"
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/18 bg-surface/90 px-4 py-2.5 text-xs font-medium text-white shadow-2xl shadow-black/60 backdrop-blur-xl transition hover:scale-[1.04] hover:border-white/35 accent-glow"
      >
        <Sparkles className="h-3.5 w-3.5 accent-icon" aria-hidden="true" />
        <span>Ask Resume AI</span>
      </button>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenCopilot={() => setCopilotOpen(true)}
        onSelectProject={setActiveProject}
        onSelectJournal={setActiveJournal}
        onAccentChange={handleAccentChange}
        onCopyEmail={handleCopyEmail}
      />
      <ResumeCopilot open={copilotOpen} onClose={() => setCopilotOpen(false)} />
      <CaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
      <JournalDialog entry={activeJournal} onClose={() => setActiveJournal(null)} />
      <Toast message={toast} />
    </>
  );
}
