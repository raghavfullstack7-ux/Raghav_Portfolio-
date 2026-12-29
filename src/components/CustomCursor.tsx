import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let hovering = false;
    let frameId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      hovering = Boolean(target?.closest('a, button, input, textarea, [role="tab"]'));
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      if (dotRef.current) {
        const scale = hovering ? 1.85 : 1;
        dotRef.current.style.transform = `translate3d(${curX - 18}px, ${curY - 18}px, 0) scale(${scale})`;
        dotRef.current.style.borderColor = hovering
          ? 'rgba(94, 234, 212, 0.9)'
          : 'rgba(94, 234, 212, 0.45)';
        dotRef.current.style.backgroundColor = hovering
          ? 'rgba(94, 234, 212, 0.12)'
          : 'transparent';
      }
      frameId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[99] hidden h-9 w-9 rounded-full border transition-[border-color,background-color] duration-150 lg:block"
      style={{ willChange: 'transform' }}
    />
  );
}
