import { CheckCircle2, Mail, MapPin, Phone, RotateCcw, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';

const WEB3FORMS_ACCESS_KEY = '5b3f4498-53ba-44a3-b033-e191015f8e42';

const INQUIRY_TYPES = [
  'Full-Time AI/ML Role',
  'GenAI / RAG Project',
  'Full-Stack Opportunity',
  'Architecture Walkthrough',
  'General Connect',
] as const;

interface ContactFormProps {
  onNotify: (msg: string) => void;
}

export default function ContactForm({ onNotify }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false); // Web3Forms anti-spam honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [lastSent, setLastSent] = useState<{ name: string; topic: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Silently ignore bots that check the hidden honeypot
    if (botcheck) {
      setStatus('success');
      setLastSent({ name: name.trim() || 'Guest', topic });
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanCompany = company.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('error');
      setFeedback('Please fill in your name, email address, and a short message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', `Portfolio Inquiry [${topic}] from ${cleanName}`);
      formData.append('from_name', `${cleanName} (Portfolio)`);
      formData.append('name', cleanName);
      formData.append('email', cleanEmail);
      formData.append('company', cleanCompany || 'Not specified');
      formData.append('inquiry_type', topic);
      formData.append('message', cleanMessage);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not send message right now.');
      }

      setLastSent({ name: cleanName, topic });
      setStatus('success');
      setFeedback('');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      onNotify('Message sent to Bhargava!');
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setStatus('error');
      setFeedback(
        isTimeout
          ? `The request timed out. Please try again or click "Or open in email app" below to reach ${PROFILE.email}.`
          : `Could not send right now. Please try again or click "Or open in email app" below to reach ${PROFILE.email}.`
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setFeedback('');
    setLastSent(null);
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry [${topic}] from ${name || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`
  )}`;

  return (
    <section
      id="connect"
      className="border-b border-stroke bg-bg px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: context */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="h-px w-8 accent-gradient" aria-hidden="true" />
              Connect &amp; Hire
            </div>
            <h2 className="font-display text-5xl leading-[0.95] text-white md:text-6xl">
              Send an <i className="accent-text">interest note</i>
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted md:text-base">
              Hiring for an AI/ML, GenAI, or Full-Stack role—or want a live architecture
              walkthrough of ScorelyAI? Drop your details here and your message goes directly to my
              inbox.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/60 px-4 py-3 text-sm text-white/90 transition hover:border-white/25"
              >
                <Mail className="h-4 w-4 shrink-0 accent-icon" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/60 px-4 py-3 text-sm text-white/90 transition hover:border-white/25"
              >
                <Phone className="h-4 w-4 shrink-0 accent-icon" aria-hidden="true" />
                <span className="tabular-nums">{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/60 px-4 py-3 text-sm text-muted">
                <MapPin className="h-4 w-4 shrink-0 accent-icon" aria-hidden="true" />
                <span>{PROFILE.location} &bull; Open to remote &amp; hybrid</span>
              </div>
            </div>
          </div>

          {/* Right column: form card OR confirmation card */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-emerald-400/25 bg-surface/80 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur-md md:p-12"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-emerald-400/35 bg-emerald-400/12">
                  <CheckCircle2 className="h-7 w-7 text-emerald-400" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-4xl italic text-white">
                  Email sent successfully!
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                  Thanks{lastSent?.name ? `, ${lastSent.name}` : ''}! Your{' '}
                  <strong className="font-medium text-white">
                    {lastSent?.topic ?? 'inquiry'}
                  </strong>{' '}
                  note has been delivered straight to{' '}
                  <span className="text-white">{PROFILE.email}</span>. I&apos;ll get back to you
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/22 bg-surface-elevated px-6 py-2.5 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4 accent-icon" aria-hidden="true" />
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/12 bg-surface/75 p-6 shadow-2xl shadow-black/40 backdrop-blur-md md:p-8"
                noValidate
              >
                {/* Hidden anti-spam honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-muted"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or hiring manager"
                      className="w-full rounded-2xl border border-white/12 bg-bg/80 px-4 py-3 text-sm text-white placeholder:text-muted/70 focus:border-white/35 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-muted"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-2xl border border-white/12 bg-bg/80 px-4 py-3 text-sm text-white placeholder:text-muted/70 focus:border-white/35 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-muted"
                    >
                      Company / Role
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      maxLength={120}
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name & role title"
                      className="w-full rounded-2xl border border-white/12 bg-bg/80 px-4 py-3 text-sm text-white placeholder:text-muted/70 focus:border-white/35 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-muted"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-2xl border border-white/12 bg-bg/80 px-4 py-3 text-sm text-white focus:border-white/35 focus:outline-none"
                    >
                      {INQUIRY_TYPES.map((item) => (
                        <option key={item} value={item} className="bg-surface text-white">
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-muted"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, team focus, or a good time to connect..."
                    className="w-full resize-y rounded-2xl border border-white/12 bg-bg/80 px-4 py-3 text-sm leading-6 text-white placeholder:text-muted/70 focus:border-white/35 focus:outline-none"
                  />
                </div>

                {status === 'error' && feedback && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs leading-5 text-amber-200"
                  >
                    {feedback}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/24 bg-surface-elevated px-7 py-3 text-sm font-medium text-white transition hover:scale-[1.03] hover:border-white/45 hover:bg-white/12 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 accent-icon" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <a
                    href={mailtoFallback}
                    className="text-xs text-muted underline decoration-white/25 underline-offset-4 transition hover:text-white"
                  >
                    Or open in email app
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
