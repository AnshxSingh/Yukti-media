'use client';

import { useRef } from 'react';
import { useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import * as m from 'framer-motion/m';

const spring = { stiffness: 285, damping: 30, mass: 0.5 };

export default function Spotlight({ children }: { children: React.ReactNode }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const opacity = useMotionValue(0);
  const strength = useSpring(opacity, { stiffness: 130, damping: 22 });
  const mask = useMotionTemplate`radial-gradient(circle var(--radius) at ${x}px ${y}px, black 5%, transparent 100%)`;
  const reduce = useReducedMotion();
  const inside = useRef(false);

  function move(event: React.PointerEvent<HTMLSpanElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const left = event.clientX - rect.left;
    const top = event.clientY - rect.top;
    if (reduce || !inside.current) {
      x.jump(left);
      y.jump(top);
    } else {
      x.set(left);
      y.set(top);
    }
    inside.current = true;
    opacity.set(1);
  }

  function leave() {
    inside.current = false;
    opacity.set(0);
  }

  return (
    <span className="spotlight" onPointerEnter={move} onPointerMove={move}
      onPointerLeave={leave} onPointerCancel={leave}
      onPointerUp={event => { if (event.pointerType === 'touch') leave(); }}>
      {children}
      <m.span className="ink-reveal" aria-hidden="true"
        style={{ maskImage: mask, WebkitMaskImage: mask, opacity: reduce ? opacity : strength }}>
        <span>{children}</span>
        <span className="ink-blur">{children}</span>
      </m.span>
    </span>
  );
}
