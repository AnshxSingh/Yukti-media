'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import * as m from 'framer-motion/m';
import { reels, usePlayReel } from './ReelPlayer';
import { Spark } from './Brand';

export default function WorkSection() {
  const [first, setFirst] = useState(0);
  const play = usePlayReel();
  const grid = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);

  useEffect(() => {
    // Observe each card separately. The mobile layout hides two of the three.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        const video = target as HTMLVideoElement;
        if (isIntersecting && !video.hasAttribute('src')) video.src = video.dataset.src!;
        if (!isIntersecting) video.pause();
      });
    }, { rootMargin: '100px 0px' });
    grid.current?.querySelectorAll('video').forEach(video => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  const move = (delta: number) => {
    grid.current?.querySelectorAll('video').forEach(video => video.pause());
    setFirst(current => (current + delta + reels.length) % reels.length);
  };

  return (
    <section className="container-x section" id="work">
      <div className="section-head">
        <div>
          <p className="eyebrow"><Spark /> Selected work</p>
          <h2>Featured <em>reels.</em></h2>
        </div>
        <div className="arrows">
          <button className="icon-button" aria-label="Previous reel" onClick={() => move(-1)}><ArrowLeft /></button>
          <button className="icon-button" aria-label="Next reel" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
      <div className="project-grid reel-grid" aria-live="polite" ref={grid}
        onTouchStart={e => { start.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (start.current === null) return;
          const delta = start.current - e.changedTouches[0].clientX;
          if (Math.abs(delta) > 50) move(Math.sign(delta));
          start.current = null;
        }}>
        {reels.map((_, slot) => {
          const index = (first + slot) % reels.length;
          const reel = reels[index];
          return (
            <m.button className="reel" key={reel.file}
              animate={{ x: slot === 0 ? [12, 0] : [6, 0], opacity: [0.85, 1] }}
              onClick={e => {
                e.currentTarget.querySelector('video')?.pause();
                play(index);
              }}
              aria-label={`Play ${reel.name}`}
              onPointerEnter={e => {
                if (e.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  e.currentTarget.querySelector('video')?.play().catch(() => {});
                }
              }}
              onPointerLeave={e => e.currentTarget.querySelector('video')?.pause()}>
              <video data-src={`/assets/videos/${reel.file}.mp4#t=1.8`} muted loop playsInline preload="metadata" aria-hidden="true" />
              <span className="duration">{reel.duration}</span>
              <span className="reel-text">{reel.name} <span className="icon-button"><Play fill="currentColor" /></span></span>
            </m.button>
          );
        })}
      </div>
    </section>
  );
}
