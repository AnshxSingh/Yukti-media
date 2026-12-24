'use client';

import { useLayoutEffect, useRef, useState } from 'react';

const letters = Array.from('YUKTIMEDIA');
const path = 'M-10 96 C170 390 312 330 480 188 S775 20 1010 250';

export default function TrainHeroSection() {
  const rail = useRef<SVGPathElement>(null);
  const [progress, setProgress] = useState(45);
  const [positions, setPositions] = useState<string[]>([]);

  useLayoutEffect(() => {
    const track = rail.current!;
    const length = track.getTotalLength();
    const spacing = 61;
    const distance = (length - (letters.length - 1) * spacing - 128) * progress / 100;
    setPositions(letters.map((_, i) => {
      const offset = distance + i * spacing + 64;
      const a = track.getPointAtLength(offset);
      const b = track.getPointAtLength(offset + 1);
      const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      return `translate(${a.x},${a.y}) rotate(${angle})`;
    }));
  }, [progress]);

  return (
    <div className="train">
      <svg viewBox="0 0 1000 355" aria-hidden="true">
        <path d={path} stroke="currentColor" opacity=".25" strokeWidth="16" strokeDasharray="3 10" fill="none" />
        <path ref={rail} d={path} stroke="currentColor" strokeWidth="3" fill="none" />
        {positions.map((transform, i) => (
          <g key={i} transform={transform}>
            <circle cx="-15" cy="-6" r="6" fill="currentColor" />
            <circle cx="15" cy="-6" r="6" fill="currentColor" />
            <rect x="-28" y="-62" rx="13" width="56" height="53" fill={`hsl(${255 + i * 14} 76% 51%)`} />
            <text textAnchor="middle" y="-24" fontWeight="650" fontSize="32" fill="white">{letters[i]}</text>
          </g>
        ))}
      </svg>
      <label>Move the train
        <input type="range" min="0" max="100" value={progress} onChange={e => setProgress(Number(e.target.value))} />
      </label>
    </div>
  );
}
