import { useEffect, useState } from 'react';
import { ArrowDown, ChevronDown, ChevronUp, RotateCcw, Orbit } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { DeveloperScene3D } from './DeveloperScene3D';

export function LandingHero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [controlsOpen, setControlsOpen] = useState(true);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        setControlsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-64px)] flex-col justify-between overflow-hidden border-b border-[#26222e] bg-[#0b080c]"
    >
      {/* Radial ambient stage glow */}
      <div aria-hidden="true" className="hero-radial-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 items-center gap-6 px-6 pt-8 pb-20 lg:grid-cols-12 lg:px-10">
        {/* Left intro column */}
        <div className="z-10 flex flex-col items-start lg:col-span-3">
          <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
            Hello, I&apos;m
          </p>
          <h1
            className="mt-2 font-display font-bold leading-[0.98] text-[#eae5ec] tracking-tight"
            style={{ fontSize: 'clamp(3rem, 5.2vw, 4.75rem)' }}
          >
            {PROFILE.name}
          </h1>
          <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-[#a7a0ae]">
            {PROFILE.location}
            <span aria-hidden="true" className="mx-2 text-[#524b60]">·</span>
            From {PROFILE.origin}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-10 items-center rounded-lg bg-[#5eead4] px-4 text-xs font-semibold text-[#0b080c] whitespace-nowrap transition-colors hover:bg-[#99f6e4]"
            >
              View Work
            </a>
            <a
              href="#reels"
              className="inline-flex h-10 items-center rounded-lg border border-[#2c2736] bg-[#121016] px-4 text-xs font-medium text-[#eae5ec] whitespace-nowrap transition-colors hover:border-[#5eead4]/60 hover:text-[#5eead4]"
            >
              Watch Reels
            </a>
          </div>
        </div>

        {/* Center 3D Interactive Workstation Stage */}
        <div className="relative order-first h-[360px] w-full sm:h-[460px] lg:order-none lg:col-span-6 lg:h-[580px]">
          <DeveloperScene3D autoRotate={autoRotate} resetTrigger={resetTrigger} />
        </div>

        {/* Right rotating role column */}
        <div className="z-10 flex flex-col items-start lg:col-span-3 lg:items-end lg:text-right">
          <p className="font-mono text-xs tracking-widest uppercase text-[#766f7d]">
            A Creative
          </p>
          <div className="mt-2 min-h-[4.6rem] overflow-hidden">
            <p
              key={PROFILE.rotatingRoles[roleIdx]}
              className="role-swap font-display text-3xl font-semibold leading-tight text-[#5eead4] sm:text-4xl"
            >
              {PROFILE.rotatingRoles[roleIdx]}
            </p>
          </div>
          <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-[#a7a0ae]">
            Responsive websites for businesses and engaging vertical video edits built to stand out.
          </p>
        </div>
      </div>

      {/* Collapsible Bottom 3D Dock (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center md:flex">
        <button
          type="button"
          onClick={() => setControlsOpen((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1 rounded-t-lg border border-b-0 border-[#26222e] bg-[#121016] px-3 py-1 font-mono text-[10px] tracking-wider uppercase text-[#a7a0ae] transition-colors hover:text-[#5eead4]"
        >
          {controlsOpen ? (
            <>
              <ChevronDown className="h-3 w-3" />
              Hide 3D Controls
            </>
          ) : (
            <>
              <ChevronUp className="h-3 w-3" />
              3D Controls
            </>
          )}
        </button>

        {controlsOpen && (
          <div className="pointer-events-auto flex items-center gap-2 rounded-xl rounded-t-none border border-[#26222e] bg-[#121016] px-3 py-2">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              aria-pressed={autoRotate}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                autoRotate
                  ? 'bg-[#5eead4] text-[#0b080c]'
                  : 'text-[#d4ced9] hover:bg-[#1e1a26]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              Auto Orbit
            </button>
            <span aria-hidden="true" className="h-4 w-px bg-[#26222e]" />
            <button
              type="button"
              onClick={() => {
                setAutoRotate(false);
                setResetTrigger((prev) => prev + 1);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#d4ced9] whitespace-nowrap transition-colors hover:bg-[#1e1a26] hover:text-[#5eead4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset View
            </button>
            <span aria-hidden="true" className="h-4 w-px bg-[#26222e]" />
            <a
              href="#about"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#a7a0ae] whitespace-nowrap transition-colors hover:text-[#eae5ec]"
            >
              Scroll
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Simple bottom-right scroll cue for mobile */}
      <a
        href="#about"
        className="absolute right-6 bottom-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#766f7d] transition-colors hover:text-[#5eead4] md:hidden"
      >
        Scroll
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
