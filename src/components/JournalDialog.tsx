import { BookOpen, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { JournalEntry } from '../data/portfolio';

interface JournalDialogProps {
  entry: JournalEntry | null;
  onClose: () => void;
}

export default function JournalDialog({ entry, onClose }: JournalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (entry && !dialog.open) {
      dialog.showModal();
    } else if (!entry && dialog.open) {
      dialog.close();
    }
  }, [entry]);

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
      aria-labelledby="journal-dialog-title"
      onClose={onClose}
      className="m-auto w-[min(94vw,720px)] max-h-[88dvh] overflow-y-auto rounded-3xl border border-white/14 bg-surface p-6 shadow-2xl shadow-black/75 md:p-8"
    >
      {entry && (
        <article>
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em]">
                <BookOpen className="h-3.5 w-3.5 accent-icon" aria-hidden="true" />
                <span className="accent-text">{entry.topic}</span>
                <span className="text-muted">&bull;</span>
                <span className="text-muted">
                  {entry.time} &middot; {entry.date}
                </span>
              </div>
              <h1
                id="journal-dialog-title"
                className="font-display text-3xl italic leading-tight text-white sm:text-4xl"
              >
                {entry.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close note"
              autoFocus
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/14 bg-bg/60 text-white transition hover:bg-white hover:text-bg"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-5 text-base leading-7 text-white/90">{entry.summary}</p>

          <div className="my-6 rounded-2xl border border-white/10 bg-bg/65 p-5">
            <h2 className="mb-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-muted">
              Key Takeaways
            </h2>
            <ul className="space-y-2 text-sm leading-6 text-white/85">
              {entry.keyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full accent-gradient"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 text-sm leading-7 text-muted md:text-[15px]">
            {entry.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </article>
      )}
    </dialog>
  );
}
