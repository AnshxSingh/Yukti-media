'use client';

import { useReducedMotion, useSpring } from 'framer-motion';
import * as m from 'framer-motion/m';

// A ring of thin fins. Each fin turns about the local tangent as it travels
// around the loop. Animate the whole layer without rebuilding its geometry.
const fins = Array.from({ length: 180 }, (_, i) => {
  const t = i * Math.PI / 90;
  const twist = 3 * t + 0.6;
  const r = 166 + 26 * Math.sin(twist);
  const x = r * Math.cos(t);
  const y = r * 0.94 * Math.sin(t);
  const angle = i * 2 + 53 * Math.sin(twist + 0.5);
  return {
    transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)})`,
    rx: (110 + 14 * Math.cos(twist)).toFixed(2),
    ry: (44 + 22 * Math.sin(twist)).toFixed(2),
  };
});

export default function MotionMark() {
  const reduce = useReducedMotion();
  const turn = useSpring(0, { stiffness: 85, damping: 17 });
  const tilt = useSpring(0, { stiffness: 85, damping: 17 });
  return (
    <div className="art" aria-hidden="true"
      onPointerMove={e => {
        if (reduce || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        turn.set(((e.clientX - rect.left) / rect.width - .5) * 40);
        tilt.set(((e.clientY - rect.top) / rect.height - .5) * -36);
      }}
      onPointerLeave={() => { turn.set(0); tilt.set(0); }}>
      <m.div className="sculpture" style={{ rotateX: tilt, rotateY: turn }}
        initial={false} animate={{ rotate: reduce ? 0 : [0, 18, 0] }}
        transition={{ duration: 3.8, ease: 'easeInOut' }}>
        <svg viewBox="-320 -320 640 640" fill="none">
          <defs>
            <linearGradient id="spectrum" gradientUnits="userSpaceOnUse" x1="-230" y1="170" x2="215" y2="-190">
              <stop stopColor="#3922dc" />
              <stop offset=".28" stopColor="#8642fa" />
              <stop offset=".54" stopColor="#e059e7" />
              <stop offset=".77" stopColor="#ff6177" />
              <stop offset="1" stopColor="#ffac41" />
            </linearGradient>
            <linearGradient id="fin">
              <stop stopColor="#1c005b" />
              <stop offset=".28" stopColor="#3c116b" />
              <stop offset=".68" stopColor="#eeeeee" />
              <stop offset=".95" stopColor="#ffffff" />
              <stop offset="1" stopColor="#5d2590" />
            </linearGradient>
            <clipPath id="join"><rect x="0" y="-320" width="320" height="640" /></clipPath>
            <g id="fins">
              <g id="front">
                {fins.slice(0, 90).map((props, i) => <ellipse key={i} {...props} />)}
              </g>
              {fins.slice(90).map((props, i) => <ellipse key={i} {...props} />)}
            </g>
            <mask id="outline"><use href="#fins" fill="white" /></mask>
          </defs>
          <use href="#fins" fill="url(#fin)" stroke="white" strokeWidth="1.2" />
          <use href="#front" clipPath="url(#join)" fill="url(#fin)" stroke="white" strokeWidth="1.2" />
          <rect x="-320" y="-320" width="640" height="640" mask="url(#outline)" fill="url(#spectrum)" style={{ mixBlendMode: 'multiply' }} />
        </svg>
      </m.div>
    </div>
  );
}
