'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

function parseRgb(color: string): [number, number, number, number] | null {
  const match = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!match) return null;
  return [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
    match[4] !== undefined ? Number(match[4]) : 1,
  ];
}

function isDarkBackground(el: Element | null): boolean {
  let current: Element | null = el;
  while (current && current !== document.documentElement) {
    const tag = current.tagName.toLowerCase();
    if (tag === 'header' || tag === 'footer') return true;

    const bg = window.getComputedStyle(current).backgroundColor;
    const rgb = parseRgb(bg);
    if (rgb && rgb[3] > 0.15) {
      const luminance = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
      return luminance < 140;
    }
    current = current.parentElement;
  }
  return false;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const smoothPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = useCallback(() => {
    smoothPosRef.current.x = lerp(smoothPosRef.current.x, posRef.current.x, 0.24);
    smoothPosRef.current.y = lerp(smoothPosRef.current.y, posRef.current.y, 0.24);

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
      const under = document.elementFromPoint(e.clientX, e.clientY);
      setIsDark(isDarkBackground(under));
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

  const solidColor = isDark ? '#ffffff' : '#000000';
  const hoverBg = isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.12)';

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
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.25s ease',
      }}
    >
      <div
        style={{
          width: isHovering ? '42px' : '12px',
          height: isHovering ? '42px' : '12px',
          borderRadius: '50%',
          backgroundColor: isHovering ? hoverBg : solidColor,
          border: isHovering ? `1.5px solid ${solidColor}` : 'none',
          transition:
            'width 0.35s cubic-bezier(0.22, 1, 0.36, 1), height 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, border-color 0.2s ease',
        }}
      />
    </div>
  );
}
