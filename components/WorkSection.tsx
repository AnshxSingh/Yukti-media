'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import * as m from 'framer-motion/m';
import { reels, ReelVideo, usePlayReel } from './ReelPlayer';
import { Spark } from './Brand';

function ReelCard({ index, slot }: { index: number; slot: number }) {
  const card = useRef<HTMLButtonElement>(null);
  const nearby = useInView(card, { once: true, margin: '90px 0px' });
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const play = usePlayReel();
  const reel = reels[index];

  function stopPreview() {
    const video = card.current?.querySelector('video');
    if (video) {
      video.loop = false;
      video.pause();
    }
  }

  return (
    <m.button className="reel" ref={card} aria-label={`Play ${reel.name}`}
      initial={{ y: 14 }} whileInView={{ y: 0 }} viewport={{ once: true }}
      transition={{ duration: .42, delay: slot * .06 }}
      onClick={() => { stopPreview(); play(index); }}
      onPointerEnter={e => {
        const video = e.currentTarget.querySelector('video');
        if (!video || e.pointerType !== 'mouse' || reduced) return;
        video.loop = true;
        void video.play().catch(() => {});
      }}
      onPointerLeave={stopPreview}>
      <span className={`reel-cover cover-${index} ${ready ? 'loaded' : ''}`} aria-hidden="true">
        <Spark />
      </span>
      {nearby && (
        <ReelVideo file={reel.file} preview muted playsInline preload="auto" aria-hidden="true"
          autoPlay={slot === 0 && !reduced}
          onLoadedData={() => setReady(true)}
          onPlaying={() => setReady(true)}
          onEnded={e => { e.currentTarget.currentTime = 0; }}
          onError={() => setReady(false)} />
      )}
      <span className="duration">{reel.duration}</span>
      <span className="reel-text">{reel.name} <span className="icon-button"><Play fill="currentColor" /></span></span>
    </m.button>
  );
}

export default function WorkSection() {
  const [first, setFirst] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);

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
          return <ReelCard key={reels[index].file} index={index} slot={slot} />;
        })}
      </div>
    </section>
  );
}
