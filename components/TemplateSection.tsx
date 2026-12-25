'use client';

import { useState } from 'react';
import * as m from 'framer-motion/m';
import { ArrowUpRight, Download, Monitor, Smartphone } from 'lucide-react';
import { Spark } from './Brand';

const template = '/templates/orbit.html';

export default function TemplateSection() {
  const [mobile, setMobile] = useState(false);

  return (
    <section id="template" className="container-x section template-section" aria-labelledby="template-heading">
      <div className="template-copy">
        <p className="eyebrow"><Spark /> Free website template</p>
        <h2 id="template-heading">Orbit <em>Studio.</em></h2>
        <p className="story">A one-page portfolio for creators and small studios. Add your projects, change the colors and make it yours.</p>
        <div className="template-actions">
          <a href={template} download="orbit.html" className="pill template-download">
            Download HTML <Download aria-hidden="true" />
          </a>
          <a href={template} target="_blank" rel="noopener" className="text-link">Live preview <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <p className="muted">One editable file. No sign-up or setup required.</p>
      </div>
      <m.div className="template-demo" initial={{ y: 14 }} whileInView={{ y: 0 }} viewport={{ once: true }}>
        <div className="demo-controls" role="group" aria-label="Template preview size">
          <button aria-pressed={!mobile} onClick={() => setMobile(false)}><Monitor aria-hidden="true" />Desktop</button>
          <button aria-pressed={mobile} onClick={() => setMobile(true)}><Smartphone aria-hidden="true" />Phone</button>
        </div>
        <div className="demo-stage">
          <div className={mobile ? 'demo-screen phone' : 'demo-screen'}>
            <iframe src={template} title="Orbit Studio homepage" sandbox="" loading="lazy" tabIndex={-1} aria-hidden="true" />
            <a href={template} target="_blank" rel="noopener" aria-label="Open Orbit Studio in a new tab" />
          </div>
        </div>
      </m.div>
    </section>
  );
}
