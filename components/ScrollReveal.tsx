'use client';

import { useRef, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

type Direction = 'up' | 'left' | 'right' | 'down';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

function getInitial(direction: Direction) {
  switch (direction) {
    case 'up':    return { opacity: 0, y: 48, x: 0 };
    case 'down':  return { opacity: 0, y: -48, x: 0 };
    case 'left':  return { opacity: 0, x: 56, y: 0 };
    case 'right': return { opacity: 0, x: -56, y: 0 };
  }
}

const visible = { opacity: 1, x: 0, y: 0 };

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className,
  once = false,
  amount = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount });

  return (
    <motion.div
      ref={ref}
      initial={getInitial(direction)}
      animate={inView ? visible : getInitial(direction)}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
