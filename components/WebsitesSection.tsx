'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import * as m from 'framer-motion/m';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { Spark } from './Brand';
import WebsiteConcept, { concepts } from './WebsiteConcepts';
import { useProjectReference } from './ProjectReference';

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
  ...concepts,
];

type Project = (typeof projects)[number];
const categories = ['All', 'Concepts', 'Education', 'Commerce', 'Travel'];

export default function WebsitesSection() {
  const [category, setCategory] = useState('All');
  const [project, setProject] = useState<Project>();
  const reference = useProjectReference();
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = projects.filter(item => category === 'All' || item.type === category);
  const position = project ? visible.indexOf(project) : -1;

  function browse(direction: number) {
    setProject(visible[(position + direction + visible.length) % visible.length]);
    dialog.current?.scrollTo({ top: 0, behavior: 'instant' });
  }

  return (
    <section id="websites" className="container-x section">
      <div className="section-head">
        <div>
          <p className="eyebrow"><Spark /> Design &amp; development</p>
          <h2>Selected <em>websites.</em></h2>
        </div>
        <div className="filters" role="group" aria-label="Filter websites">
          {categories.map(label => (
            <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="project-grid sites" aria-live="polite">
        {visible.map(item => (
          <m.button className="site" key={item.title} initial={{ opacity: .8, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} onClick={() => {
            setProject(item);
            dialog.current?.showModal();
          }} aria-label={`View ${item.title} ${'kind' in item ? 'interactive concept' : 'project'}`}>
            <span className={`site-frame ${'kind' in item ? item.kind : item.type}`}>
              {'kind' in item ? <WebsiteConcept item={item} /> : (
                <Image src={`/assets/images/websites/${item.image}`} alt="" width={800} height={460}
                  sizes="(max-width: 700px) 81vw, 28vw" />
              )}
              <Maximize2 aria-hidden="true" />
            </span>
            <span className="site-title">{item.title}<ArrowUpRight /></span>
            <span className="muted">{'kind' in item ? `${item.industry} · Interactive concept` : item.type}</span>
          </m.button>
        ))}
      </div>
      <dialog className="modal project-modal" ref={dialog} aria-label={project?.title ?? 'Website preview'}
        onKeyDown={e => {
          if (visible.length < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === 'ArrowLeft') browse(-1);
          if (e.key === 'ArrowRight') browse(1);
        }}
        onClose={() => setProject(undefined)} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        {project && (
          <>
            <div className="project-toolbar">
              <span aria-live="polite">
                {'kind' in project ? 'Concept' : 'Project'} {position + 1} / {visible.length}
                <span className="sr-only"> {project.title}</span>
              </span>
              {visible.length > 1 && (
                <>
                  <button aria-label="Previous website" className="icon-button" onClick={() => browse(-1)}><ArrowLeft /></button>
                  <button aria-label="Next website" className="icon-button" onClick={() => browse(1)}><ArrowRight /></button>
                </>
              )}
              <button aria-label="Close project" className="icon-button close" onClick={() => dialog.current?.close()}><X /></button>
            </div>
            <article key={project.title}>
              {'kind' in project ? <WebsiteConcept item={project} live /> : (
                <Image src={`/assets/images/websites/${project.image}`} width={1260} height={720}
                  alt={`${project.title} homepage`} sizes="(max-width: 960px) 94vw, 880px" />
              )}
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.brief}</p>
                {'tech' in project && <p className="muted">{project.tech}</p>}
                {'url' in project && project.url.startsWith('https') ? (
                  <a className="text-link" href={project.url} target="_blank" rel="noreferrer"
                    onClick={() => dialog.current?.close()}>{project.action} <ArrowUpRight /></a>
                ) : (
                  <a className="text-link" href="#contact" onClick={() => {
                    reference.select(project.title);
                    dialog.current?.close();
                  }}>{'kind' in project ? 'Discuss this style' : project.action} <ArrowUpRight /></a>
                )}
              </div>
            </article>
          </>
        )}
      </dialog>
    </section>
  );
}
