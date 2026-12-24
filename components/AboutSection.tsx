'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Spark } from './Brand';
import DashboardMetrics from './DashboardMetrics';

const Train = dynamic(() => import('./TrainHeroSection'));

const story = [
  ['Studio', 'Yukti Media is an independent creative agency based in India. We work with founders, creators and growing businesses on everything from a single video edit to a complete digital identity.'],
  ['Approach', 'We start by finding the story in your brief. Then we build the edit, design or website around the people you want to reach and the action you want them to take.'],
  ['Process', 'We agree on scope, timing and milestones together. You see the work along the way, give feedback directly and get support after launch.'],
];

export default function AboutSection() {
  const [active, setActive] = useState(0);
  const [showTrain, setShowTrain] = useState(false);
  return (
    <section className="container-x section" id="about">
      <div className="split">
        <div>
          <p className="eyebrow"><Spark /> About us</p>
          <h2>Inside <em>Yukti.</em></h2>
        </div>
        <div>
          <div className="filters" role="group" aria-label="About the agency">
            {story.map(([name], i) => (
              <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>{name}</button>
            ))}
          </div>
          <p className="story" aria-live="polite">{story[active][1]}</p>
          <button className="text-link" aria-expanded={showTrain} onClick={() => setShowTrain(!showTrain)}>
            {showTrain ? <>Close the coaster <ArrowUpRight /></> : <>Ride the Yukti coaster <ArrowDownRight /></>}
          </button>
        </div>
      </div>
      {showTrain && <Train />}
      <DashboardMetrics />
    </section>
  );
}
