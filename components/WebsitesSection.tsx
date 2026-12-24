'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import * as m from 'framer-motion/m';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { Spark } from './Brand';

const projects = [
  {
    title: 'Vegan Prophecy', type: 'Education', image: 'site1.jpg',
    brief: 'An online community and course platform with a course catalogue, student accounts and Razorpay checkout.',
    tech: 'React · Tailwind CSS · Razorpay · Clerk',
    url: 'https://www.instagram.com/veganprophecy2030/', action: 'Client Instagram',
  },
  {
    title: 'Yash Collection', type: 'Commerce', image: 'site2.png',
    brief: 'A wholesale portal where retailers can explore kidswear collections and place bulk orders at any time.',
    tech: 'Next.js · TypeScript · Tailwind CSS · PostgreSQL',
    url: 'https://yashcollection.app', action: 'Visit website',
  },
  {
    title: 'StayNest', type: 'Travel', image: 'site3.png',
    brief: 'A vacation rental marketplace for browsing homes, exploring listings and finding available dates.',
    tech: 'React · Node.js · MongoDB · Cloudinary',
    url: '#contact', action: 'Discuss a similar project',
  },
];

export default function WebsitesSection() {
  const [category, setCategory] = useState('All');
  const [project, setProject] = useState<(typeof projects)[number]>();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section id="websites" className="container-x section">
      <div className="section-head">
        <div>
          <p className="eyebrow"><Spark /> Design &amp; development</p>
          <h2>Selected <em>websites.</em></h2>
        </div>
        <div className="filters" role="group" aria-label="Filter websites">
          {['All', ...projects.map(item => item.type)].map(label => (
            <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="project-grid sites" aria-live="polite">
        {projects.filter(item => category === 'All' || item.type === category).map(item => (
          <m.button className="site" key={item.title} initial={{ opacity: .8, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} onClick={() => {
            setProject(item);
            dialog.current?.showModal();
          }} aria-label={`View ${item.title} project`}>
            <span className={`site-frame ${item.type}`}>
              <Image src={`/assets/images/websites/${item.image}`} alt="" width={800} height={460}
                sizes="(max-width: 700px) 81vw, 28vw" />
              <Maximize2 />
            </span>
            <span className="site-title">{item.title}<ArrowUpRight /></span>
            <span className="muted">{item.type}</span>
          </m.button>
        ))}
      </div>
      <dialog className="modal project-modal" ref={dialog} aria-label={project?.title}
        onClose={() => setProject(undefined)} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        {project && (
          <article>
            <button aria-label="Close project" className="icon-button close" onClick={() => dialog.current?.close()}><X /></button>
            <Image src={`/assets/images/websites/${project.image}`} width={1260} height={720}
              alt={`${project.title} homepage`} sizes="(max-width: 960px) 94vw, 880px" />
            <div>
              <h3>{project.title}</h3>
              <p>{project.brief}</p>
              <p className="muted">{project.tech}</p>
              <a className="text-link" href={project.url} target={project.url.startsWith('https') ? '_blank' : undefined}
                rel="noreferrer" onClick={() => dialog.current?.close()}>{project.action} <ArrowUpRight /></a>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
