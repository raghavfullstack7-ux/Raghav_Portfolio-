import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PROJECT_TYPES = ['Website Build', 'Video Editing', 'Web + Video'];

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a short project note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${service} Inquiry from ${name.trim() || 'Client'}`
  )}&body=${encodeURIComponent(
    `Hi Raghav,\n\nMy name is ${name.trim()} (${email.trim()}).\nInterested in: ${service}\n\n${message.trim()}`
  )}`;

  return (
    <footer id="contact" className="bg-[#08060a] pt-20 pb-10 lg:pt-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Oversized reference Contact heading */}
        <h2
          className="font-display font-bold uppercase tracking-tight text-[#eae5ec]"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)' }}
        >
          Contact
        </h2>

        {/* 3-Column Reference Info Strip */}
        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#26222e] pt-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#766f7d]">
              Email
            </p>
            <div className="mt-2 flex items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-base font-medium text-[#eae5ec] transition-colors hover:text-[#5eead4]"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#26222e] px-2.5 text-[11px] font-medium text-[#a7a0ae] transition-colors hover:border-[#5eead4]/70 hover:text-[#5eead4]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-[#5eead4]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-[#766f7d]">
              Location
            </p>
            <p className="mt-2 text-base text-[#eae5ec]">{PROFILE.location}</p>
            <p className="mt-0.5 text-xs text-[#a7a0ae]">Originally from {PROFILE.origin}</p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#766f7d]">
              Social
            </p>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-[#26222e] py-2.5 text-base font-medium text-[#eae5ec] transition-colors hover:border-[#5eead4] hover:text-[#5eead4]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-[#26222e] py-2.5 text-base font-medium text-[#eae5ec] transition-colors hover:border-[#5eead4] hover:text-[#5eead4]"
            >
              <span>Instagram (@{PROFILE.instagramHandle})</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#766f7d]">
              Let&apos;s Work Together
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#a7a0ae]">
              Have a website idea, need a crisp video edit, or looking to grow your business online? I&apos;m open to freelance projects, collaborations, and creative opportunities.
            </p>
            <p className="mt-6 text-xs text-[#766f7d]">
              Developed by <span className="text-[#eae5ec]">{PROFILE.name}</span>
            </p>
          </div>
        </div>

        {/* Clean Project Inquiry Brief Form */}
        <div className="bracket-card mt-14 bg-[#121016] p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl font-semibold text-[#eae5ec]">
                  Send a project brief
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a7a0ae]">
                  Pick a service and write a short note to prepare an email ready to send straight to {PROFILE.email}.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setService(type)}
                      aria-pressed={service === type}
                      className={`h-9 rounded-lg border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                        service === type
                          ? 'border-[#5eead4] bg-[#5eead4] text-[#0b080c]'
                          : 'border-[#2c2736] bg-[#0d0a10] text-[#d4ced9] hover:border-[#3f384e]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#a7a0ae]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amit Sharma"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#2c2736] bg-[#0b080c] px-3.5 text-sm text-[#eae5ec] placeholder:text-[#524b60] focus:border-[#5eead4] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#a7a0ae]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#2c2736] bg-[#0b080c] px-3.5 text-sm text-[#eae5ec] placeholder:text-[#524b60] focus:border-[#5eead4] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#a7a0ae]">
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your website, reel edit, timeline, or goals..."
                    className="mt-1.5 w-full rounded-lg border border-[#2c2736] bg-[#0b080c] px-3.5 py-3 text-sm text-[#eae5ec] placeholder:text-[#524b60] focus:border-[#5eead4] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#5eead4] px-5 text-sm font-semibold text-[#0b080c] transition-colors hover:bg-[#99f6e4]"
                >
                  <Send className="h-4 w-4" />
                  Prepare Email Brief
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col items-start justify-between gap-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#eae5ec]">
                  Your brief is ready to send
                </h3>
                <p className="mt-1.5 text-sm text-[#a7a0ae]">
                  Thanks, {name}. Launch your email client to send your {service.toLowerCase()} note to{' '}
                  <span className="text-[#5eead4]">{PROFILE.email}</span>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={mailtoHref}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#5eead4] px-5 text-sm font-semibold text-[#0b080c] transition-colors hover:bg-[#99f6e4]"
                >
                  <Mail className="h-4 w-4" />
                  Open Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex h-11 items-center rounded-lg border border-[#2c2736] px-5 text-sm font-medium text-[#d4ced9] transition-colors hover:border-[#5eead4]/70 hover:text-[#5eead4]"
                >
                  Write Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#26222e] pt-6 text-xs text-[#766f7d] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#5eead4]">About</a>
            <a href="#projects" className="hover:text-[#5eead4]">Work</a>
            <a href="#reels" className="hover:text-[#5eead4]">Reels</a>
            <a href="#code" className="hover:text-[#5eead4]">Code</a>
            <a href="#skills" className="hover:text-[#5eead4]">Techstack</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
