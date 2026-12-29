import { useState } from 'react';
import {
  ArrowUpRight,
  Globe,
  Monitor,
  RefreshCw,
  Smartphone,
  Tablet,
  Image as ImageIcon,
} from 'lucide-react';
import { WEB_PROJECTS } from '../data/portfolio';

type PreviewMode = 'snapshot' | 'live';
type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: 'w-full',
  tablet: 'mx-auto w-full max-w-[768px]',
  mobile: 'mx-auto w-full max-w-[390px]',
};

export function ProjectsSection() {
  const [selectedId, setSelectedId] = useState(WEB_PROJECTS[0].id);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('snapshot');
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [iframeKey, setIframeKey] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeProject =
    WEB_PROJECTS.find((p) => p.id === selectedId) ?? WEB_PROJECTS[0];

  const handleSelectProject = (id: string) => {
    setSelectedId(id);
    if (previewMode === 'live') {
      setIframeLoading(true);
      setIframeKey((k) => k + 1);
    }
  };

  const handleSwitchMode = (mode: PreviewMode) => {
    setPreviewMode(mode);
    if (mode === 'live') {
      setIframeLoading(true);
      setIframeKey((k) => k + 1);
    }
  };

  const handleReload = () => {
    setIframeLoading(true);
    setIframeKey((k) => k + 1);
  };

  return (
    <section id="projects" className="border-b border-[#26222e] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
              My Work
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-semibold text-[#eae5ec] lg:text-5xl">
              Selected <span className="text-[#5eead4]">Websites</span>
            </h2>
            <p className="mt-3 text-base text-[#a7a0ae]">
              Inspect each live business website in visual preview mode or launch the deployed Vercel site inside the responsive browser frame.
            </p>
          </div>
          <a
            href={activeProject.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 self-start rounded-lg border border-[#2c2736] bg-[#121016] px-4 text-sm font-medium text-[#eae5ec] whitespace-nowrap shrink-0 transition-colors hover:border-[#5eead4]/70 hover:text-[#5eead4] md:self-auto"
          >
            Open Live Site
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Numbered 01 / 02 / 03 horizontal project strip matching reference Work.tsx */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {WEB_PROJECTS.map((project) => {
            const isActive = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleSelectProject(project.id)}
                aria-pressed={isActive}
                className={`group flex flex-col rounded-xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4] ${
                  isActive
                    ? 'border-[#5eead4]/70 bg-[#16131d]'
                    : 'border-[#26222e] bg-[#121016] hover:border-[#3b3448] hover:bg-[#15121b]'
                }`}
              >
                <div className="flex w-full items-baseline justify-between gap-2">
                  <span className="font-display text-3xl font-bold tabular-nums text-[#5eead4]">
                    {project.index}
                  </span>
                  <span className="text-xs text-[#766f7d]">{project.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#eae5ec] transition-colors group-hover:text-[#5eead4]">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#a7a0ae]">
                  {project.summary}
                </p>
                <p className="mt-4 truncate font-mono text-xs text-[#766f7d]">
                  {project.displayHost}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Browser Frame */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#26222e] bg-[#121016]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#26222e] bg-[#0e0b12] px-4 py-3 sm:px-5">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#322d3d]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#322d3d]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#322d3d]" />
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-[#26222e] bg-[#15121b] px-3 py-1.5 text-xs text-[#a7a0ae]">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#5eead4]" />
                <span className="truncate font-mono">{activeProject.url}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                role="tablist"
                aria-label="Website preview mode"
                className="flex items-center gap-1 rounded-lg border border-[#26222e] bg-[#15121b] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'snapshot'}
                  onClick={() => handleSwitchMode('snapshot')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    previewMode === 'snapshot'
                      ? 'bg-[#5eead4] text-[#0b080c]'
                      : 'text-[#a7a0ae] hover:text-[#eae5ec]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Visual Preview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'live'}
                  onClick={() => handleSwitchMode('live')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    previewMode === 'live'
                      ? 'bg-[#5eead4] text-[#0b080c]'
                      : 'text-[#a7a0ae] hover:text-[#eae5ec]'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  Live Embed
                </button>
              </div>

              <div
                aria-label="Viewport size"
                className="hidden sm:flex items-center gap-0.5 rounded-lg border border-[#26222e] bg-[#15121b] p-1"
              >
                {(
                  [
                    { id: 'desktop', icon: Monitor, label: 'Desktop width' },
                    { id: 'tablet', icon: Tablet, label: 'Tablet width' },
                    { id: 'mobile', icon: Smartphone, label: 'Mobile width' },
                  ] as const
                ).map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    aria-pressed={viewport === id}
                    onClick={() => setViewport(id)}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                      viewport === id
                        ? 'bg-[#2a2535] text-[#eae5ec]'
                        : 'text-[#766f7d] hover:text-[#eae5ec]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>

              {previewMode === 'live' && (
                <button
                  type="button"
                  aria-label="Reload live website preview"
                  onClick={handleReload}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26222e] bg-[#15121b] text-[#a7a0ae] transition-colors hover:text-[#5eead4]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${iframeLoading ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
          </div>

          <div className="bg-[#09070b] p-4 sm:p-6">
            <div
              className={`overflow-hidden rounded-xl border border-[#26222e] bg-[#121016] ${VIEWPORT_WIDTHS[viewport]}`}
            >
              {previewMode === 'snapshot' ? (
                <div className="relative aspect-[16/9] min-h-[300px] w-full overflow-hidden">
                  {!failedImages[activeProject.id] ? (
                    <img
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [activeProject.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191620] to-[#0b080c] p-8 text-center">
                      <Globe className="h-8 w-8 text-[#5eead4]" />
                      <p className="mt-3 font-display text-2xl font-semibold text-[#eae5ec]">
                        {activeProject.title}
                      </p>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b080c]/92 via-[#0b080c]/35 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-8">
                    <div className="max-w-xl">
                      <p className="text-xs text-[#d4ced9]">
                        {activeProject.category} · {activeProject.stack.join(' · ')}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#eae5ec] sm:text-3xl">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2 hidden text-sm leading-relaxed text-[#d4ced9] sm:block">
                        {activeProject.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSwitchMode('live')}
                        className="inline-flex h-10 items-center rounded-lg bg-[#5eead4] px-4 text-xs font-semibold text-[#0b080c] whitespace-nowrap transition-colors hover:bg-[#99f6e4]"
                      >
                        Load Live Site
                      </button>
                      <a
                        href={activeProject.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/25 bg-black/55 px-4 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-black/80"
                      >
                        Visit
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative h-[480px] w-full bg-[#0e0b12] sm:h-[560px]">
                  {iframeLoading && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0e0b12]/90 px-6 text-center">
                      <RefreshCw className="h-5 w-5 animate-spin text-[#5eead4]" />
                      <p className="mt-3 text-sm text-[#d4ced9]">
                        Loading {activeProject.title} from Vercel...
                      </p>
                    </div>
                  )}
                  <iframe
                    key={`${activeProject.id}-${iframeKey}`}
                    src={activeProject.url}
                    title={`Live preview of ${activeProject.title}`}
                    onLoad={() => setIframeLoading(false)}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    className="h-full w-full border-0 bg-white"
                  />
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#26222e] pt-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-xs text-[#766f7d]">Overview</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d4ced9]">
                  {activeProject.summary}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-xs text-[#766f7d]">Key Highlights</p>
                <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm leading-snug text-[#a7a0ae]">
                      <span className="mr-2 text-[#5eead4]" aria-hidden="true">—</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {previewMode === 'live' && (
              <p className="mt-4 text-xs text-[#766f7d]">
                If an embedded preview appears blank due to browser framing rules, use{' '}
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5eead4] underline underline-offset-4 hover:text-[#99f6e4]"
                >
                  Open Live Site
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
