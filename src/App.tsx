/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Career } from './components/Career';
import { CodePreviewerSection } from './components/CodePreviewerSection';
import { ContactFooter } from './components/ContactFooter';
import { CustomCursor } from './components/CustomCursor';
import { LandingHero } from './components/LandingHero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ReelsSection } from './components/ReelsSection';
import { SocialIcons } from './components/SocialIcons';
import { TechStack3D } from './components/TechStack3D';
import { WhatIDo } from './components/WhatIDo';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'Full-Stack Developer',
  'Video Editor',
  '3D Portfolio',
  'Instagram Reels',
  'Chandigarh, India',
  'Uttarakhand Roots',
  'CapCut & Alight Motion',
  'React & Tailwind CSS',
];

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-section-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0b080c] text-[#eae5ec]">
      <CustomCursor />
      <Navbar />
      <SocialIcons />

      <main>
        <LandingHero />

        {/* Subtle editorial marquee ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[#26222e] bg-[#0e0b12] py-3.5"
        >
          <div className="marquee-track font-mono text-xs text-[#766f7d]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="mx-6 whitespace-nowrap">
                {item}
                <span className="ml-6 text-[#5eead4]">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="gsap-section-reveal">
          <WhatIDo />
        </div>
        <div className="gsap-section-reveal">
          <Career />
        </div>
        <div className="gsap-section-reveal">
          <ProjectsSection />
        </div>
        <div className="gsap-section-reveal">
          <ReelsSection />
        </div>
        <div className="gsap-section-reveal">
          <CodePreviewerSection />
        </div>
        <div className="gsap-section-reveal">
          <TechStack3D />
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}
