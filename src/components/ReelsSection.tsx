import { ArrowUpRight } from 'lucide-react';
import { PROFILE, VIDEO_REELS } from '../data/portfolio';

export function ReelsSection() {
  return (
    <section id="reels" className="border-b border-[#26222e] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
              Video Editing
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-semibold text-[#eae5ec] lg:text-5xl">
              Instagram <span className="text-[#5eead4]">Reels</span>
            </h2>
          </div>

          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 self-start rounded-lg border border-[#2c2736] bg-[#121016] px-4 text-sm font-medium text-[#eae5ec] whitespace-nowrap shrink-0 transition-colors hover:border-[#5eead4]/70 hover:text-[#5eead4] md:self-auto"
          >
            @{PROFILE.instagramHandle}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Simple 4-reel playable grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_REELS.map((reel) => (
            <div key={reel.id} className="flex flex-col">
              <div className="aspect-[9/16] w-full overflow-hidden rounded-2xl border border-[#26222e] bg-[#121016]">
                <iframe
                  src={reel.embedUrl}
                  title={`Instagram Reel ${reel.index}`}
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0 bg-white"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <span className="font-mono text-xs tabular-nums text-[#a7a0ae]">
                  Reel {reel.index}
                </span>
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#5eead4] whitespace-nowrap transition-colors hover:text-[#99f6e4]"
                >
                  Open on Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
