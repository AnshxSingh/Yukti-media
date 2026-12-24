'use client';

import { ArrowDownRight, Play } from 'lucide-react';
import { Spark } from './Brand';
import { usePlayReel } from './ReelPlayer';
import MotionMark from './MotionMark';
import Spotlight from './Spotlight';

const disciplines = ['Video editing', 'Web design', 'Social media', 'Graphic design', 'Paid ads'];

export default function HeroSection() {
  const play = usePlayReel();

  return (
    <>
      <section id="home" aria-label="Yukti Media" className="hero">
        <div className="container-x hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><Spark /> Creative media agency</p>
            <h1><Spotlight>We make<br />brands <em>move.</em></Spotlight></h1>
            <p className="hero-intro">We craft videos, websites and social campaigns that bring your brand’s story to life.</p>
            <div className="hero-actions">
              <a href="#work" className="pill primary">Explore work <ArrowDownRight /></a>
              <button type="button" className="play-link" onClick={() => play(0)}>
                <span><Play size={15} fill="currentColor" /></span>Play showreel
              </button>
            </div>
          </div>
          <MotionMark />
        </div>
      </section>
      <div className="discipline-band">
        <div className="container-x discipline-row">
          {disciplines.map((label, i) => (
            <a key={label} href={`#service-${i + 1}`}><Spark />{label}</a>
          ))}
        </div>
      </div>
    </>
  );
}
