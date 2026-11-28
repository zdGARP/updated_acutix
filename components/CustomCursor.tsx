'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const smoothPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = useCallback(() => {
    smoothPosRef.current.x = lerp(smoothPosRef.current.x, posRef.current.x, 0.22);
    smoothPosRef.current.y = lerp(smoothPosRef.current.y, posRef.current.y, 0.22);

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${smoothPosRef.current.x}px, ${smoothPosRef.current.y}px, 0) translate(-50%, -50%)`;
    }
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
    };

    const onMouseLeaveWindow = () => setIsVisible(false);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="button"], input, textarea, select, label');
      setIsHovering(Boolean(interactive));
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.addEventListener('mouseover', onOver);

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseover', onOver);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 99999,
        mixBlendMode: isHovering ? 'normal' : 'difference',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.25s ease',
      }}
    >
      <div
        style={{
          width: isHovering ? '44px' : '14px',
          height: isHovering ? '44px' : '14px',
          borderRadius: '50%',
          backgroundColor: isHovering ? 'rgba(255, 255, 255, 0.24)' : '#ffffff',
          border: isHovering ? '1.5px solid rgba(255, 255, 255, 0.92)' : 'none',
          boxShadow: isHovering ? '0 0 0 1px rgba(10, 18, 48, 0.14)' : 'none',
          transition:
            'width 0.35s cubic-bezier(0.22, 1, 0.36, 1), height 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease',
        }}
      />
    </div>
  );
}
