import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PROFILE, WHAT_I_DO } from '../data/portfolio';

export function WhatIDo() {
  const [expandedId, setExpandedId] = useState<string>(WHAT_I_DO[0].id);

  return (
    <>
      {/* About Statement matching reference */}
      <section id="about" className="border-b border-[#26222e] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
                About Me
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-balance font-display text-2xl font-medium leading-[1.35] text-[#eae5ec] sm:text-3xl lg:text-[2.2rem]">
                {PROFILE.aboutLead}
              </h2>
              <p className="mt-6 max-w-[66ch] text-base leading-[1.75] text-[#a7a0ae]">
                {PROFILE.aboutBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do — Expandable Corner-Bracket Dashed Cards */}
      <section className="border-b border-[#26222e] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
                What I Do
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#eae5ec] lg:text-5xl">
                Services &amp; Craft
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#a7a0ae]">
              Click a discipline below to inspect the exact tools and workflows I bring to each project.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {WHAT_I_DO.map((card, idx) => {
              const isOpen = expandedId === card.id;
              return (
                <article
                  key={card.id}
                  className={`bracket-card rounded-sm bg-[#121016]/85 p-7 transition-colors lg:p-9 ${
                    isOpen ? 'border-[#5eead4]/40 bg-[#15121b]' : 'hover:bg-[#14111a]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : card.id)}
                    className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4] rounded-sm"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#766f7d] tabular-nums">
                        0{idx + 1} · {card.subtitle}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-semibold text-[#eae5ec] sm:text-4xl">
                        {card.title}
                      </h3>
                    </div>
                    <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2c2736] text-[#5eead4]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <p className="mt-5 text-sm leading-relaxed text-[#a7a0ae]">
                    {card.description}
                  </p>

                  {isOpen && (
                    <div className="mt-6 border-t border-dashed border-[#2f2a3a] pt-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#5eead4]">
                        Skillset &amp; Tools
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#eae5ec]">
                        {card.tags.join('  ·  ')}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
