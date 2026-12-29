import { JOURNEY_MILESTONES } from '../data/portfolio';

export function Career() {
  return (
    <section id="journey" className="border-b border-[#26222e] py-20 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="text-center">
          <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
            My Journey
          </p>
          <h2 className="mt-2 text-balance font-display text-4xl font-semibold text-[#eae5ec] lg:text-5xl">
            Growth &amp; <span className="text-[#5eead4]">Experience</span>
          </h2>
        </div>

        {/* Glowing Center-Axis Timeline matching reference */}
        <div className="relative mt-16">
          {/* Vertical glowing line */}
          <div
            aria-hidden="true"
            className="timeline-line-glow absolute top-0 bottom-0 left-4 w-[2px] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 gap-4 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Node marker on timeline */}
                  <span
                    aria-hidden="true"
                    className="absolute top-2 left-[11px] h-3 w-3 rounded-full border-2 border-[#0b080c] bg-[#5eead4] md:left-1/2 md:-translate-x-1/2"
                  />

                  <div
                    className={`${
                      isLeft
                        ? 'md:pr-10 md:text-right'
                        : 'md:col-start-2 md:pl-10 md:text-left'
                    }`}
                  >
                    <p className="font-mono text-xs tracking-wider uppercase text-[#5eead4] tabular-nums">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#eae5ec]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm text-[#766f7d]">{item.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#a7a0ae]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
