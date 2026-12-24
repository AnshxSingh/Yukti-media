'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { Spark } from './Brand';

const services = [
  ['Video editing', 'We shape interviews, podcasts and raw footage into short films and reels with clean cuts, captions, sound design and colour grading.'],
  ['Web design', 'We take your website from wireframe to launch, with responsive layouts, custom development and a clear path from first visit to enquiry.'],
  ['Social media', 'We plan content around the questions your audience asks, then develop scripts, publishing calendars and a way to track each post.'],
  ['Graphic design', 'We build a consistent visual identity across logos, thumbnails, campaign graphics and social templates.'],
  ['Paid ads', 'We create and test ad variations, from the first line of copy to the landing page, and track which ones bring you enquiries.'],
];

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const showService = () => {
      const index = services.findIndex((_, i) => location.hash === '#service-' + (i + 1));
      if (index !== -1) setActive(index);
    };
    showService();
    window.addEventListener('hashchange', showService);
    return () => window.removeEventListener('hashchange', showService);
  }, []);

  return (
    <section id="services" className="tint">
      <div className="container-x section split">
        <div>
          <p className="eyebrow"><Spark /> Services</p>
          <h2>What we <em>do.</em></h2>
          <a href="#contact" className="text-link">Discuss a project <ArrowUpRight /></a>
        </div>
        <div>
          {services.map(([name, copy], i) => (
            <div key={name} className="service" id={`service-${i + 1}`}>
              <h3>
                <button aria-expanded={i === active} aria-controls={`info-${i}`} onClick={() => setActive(active === i ? -1 : i)}>
                  <small>0{i + 1}</small>{name}{i === active ? <Minus /> : <Plus />}
                </button>
              </h3>
              <p id={`info-${i}`} hidden={active !== i}>{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
