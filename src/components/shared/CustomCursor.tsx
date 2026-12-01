import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const CustomCursor: React.FC = () => {
  const { reducedMotion } = usePortfolio();
  const [enabled, setEnabled] = useState(false);
  const [cursorKind, setCursorKind] = useState<'default' | 'button' | 'link'>('default');
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0;
    if (!finePointer || (coarsePointer && hasTouch)) {
      setEnabled(false);
      return;
    }
    setEnabled(true);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      setVisible(true);

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const interactive = el?.closest('button, a, [role="button"], input, textarea');
      if (interactive?.tagName === 'A') {
        setCursorKind('link');
      } else if (interactive) {
        setCursorKind('button');
      } else {
        setCursorKind('default');
      }
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    const loop = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.22;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetRef.current.x}px, ${targetRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const ringSize =
    cursorKind === 'button'
      ? 'h-11 w-11 border-[#00F0FF] bg-[#00C8FF]/10'
      : cursorKind === 'link'
        ? 'h-9 w-9 border-[#008CFF] bg-[#008CFF]/10'
        : 'h-7 w-7 border-[#00C8FF]/60';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-150 ${ringSize} ${
          clicking ? 'scale-75' : 'scale-100'
        }`}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]"
      />
    </div>
  );
};
