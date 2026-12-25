import { useState } from 'react';
import styles from './WebsiteConcepts.module.css';

export const concepts = [
  {
    title: 'Mitti Coffee', type: 'Concepts', kind: 'cafe', industry: 'Café',
    brief: 'Switch drinks to explore the menu, tasting notes and prices.',
    choices: ['Latte', 'Espresso', 'Matcha'], control: 'Choose a drink',
  },
  {
    title: 'Signal', type: 'Concepts', kind: 'analytics', industry: 'Analytics',
    brief: 'Compare visits across three date ranges using sample traffic data.',
    choices: ['7 days', '30 days', '90 days'], control: 'Traffic period',
  },
  {
    title: 'Form Club', type: 'Concepts', kind: 'studio', industry: 'Fitness',
    brief: 'Pick a day to see the class, start time and session length.',
    choices: ['Mon', 'Wed', 'Fri'], control: 'Choose a class day',
  },
] as const;

const menu = [
  ['House latte', 'Brown sugar & vanilla', '₹220'],
  ['Espresso', 'Dark chocolate & fig', '₹140'],
  ['Matcha', 'Oat milk & honey', '₹260'],
];

const reports = [
  { total: '12,480', change: '+18.4%', line: '0,86 17,61 33,71 50,34 67,49 83,14 100,6' },
  { total: '46,120', change: '+9.2%', line: '0,92 10,79 20,86 30,64 40,48 50,65 60,40 70,28 80,54 90,35 100,12' },
  { total: '138,540', change: '+24.7%', line: '0,83 10,55 20,69 30,37 40,59 50,44 60,62 70,37 80,32 90,10 100,18' },
];

const classes = [
  ['Power', 'Pilates', '07:00 AM', '45 min'],
  ['Core', 'Strength', '06:30 PM', '50 min'],
  ['Flow', 'Yoga', '08:00 AM', '60 min'],
];

type Concept = (typeof concepts)[number];

function Content({ kind, index }: { kind: Concept['kind']; index: number }) {
  if (kind === 'cafe') {
    const [name, notes, price] = menu[index];
    return (
      <>
        <span className={styles.saucer} aria-hidden="true">
          <span className={styles.cup}>
            <svg viewBox="0 0 100 100" fill="currentColor" className={styles.foam}>
              <path d="M50 38C43 31 32 27 36 19Q42 11 50 22Q58 11 64 19C68 27 57 31 50 38" />
              {[0, 1, 2, 3].map(i => (
                <path key={i} transform={`translate(50 ${27 + i * 10}) scale(${.6 + i * .13} 1)`}
                  d="M-3 21C-14 15-31 18-30-4C-24 4-6 4-3 21M3 21C14 15 31 18 30-4C24 4 6 4 3 21" />
              ))}
              <path d="M50 33Q44 66 51 89Q53 88 54 86Q49 72 50 33" />
            </svg>
          </span>
        </span>
        <span className={styles.copy}>
          <strong>{name}</strong>
          <span>{notes}</span>
          <b>{price}</b>
        </span>
      </>
    );
  }
  if (kind === 'analytics') {
    const { total, change, line } = reports[index];
    return (
      <>
        <span className={styles.copy}>
          <span>Website visits</span>
          <strong>{total}</strong>
          <b>{change} <small>vs prior period</small></b>
        </span>
        <svg className={styles.chart} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points={`0,100 ${line} 100,100`} fill="currentColor" opacity=".14" />
          <polyline points={line} vectorEffect="non-scaling-stroke" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </>
    );
  }
  const [first, second, time, length] = classes[index];
  return (
    <>
      <span className={styles.rings} aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ transform: `rotate(${i * 12}deg)` }} />)}
      </span>
      <span className={styles.copy}>
        <strong>{first}<br />{second}</strong>
        <span>{time} · {length}</span>
      </span>
    </>
  );
}

// Use the same view in a non-interactive gallery card and the live dialog.
export default function WebsiteConcept({ item, live = false }: { item: Concept; live?: boolean }) {
  const [index, setIndex] = useState(0);
  return (
    <span className={`${styles.frame} ${styles[item.kind]} ${live ? styles.live : ''}`}
      data-choice={index} aria-hidden={live ? undefined : true}>
      <span className={styles.top}>
        <b>{item.title}</b>
        <span>{item.kind === 'cafe' ? 'Drinks menu' : item.kind === 'studio' ? 'Weekly classes' : 'Overview'}</span>
      </span>
      <span className={styles.scene} aria-live={live ? 'polite' : undefined} aria-atomic="true">
        <Content key={index} kind={item.kind} index={index} />
      </span>
      <span className={styles.options} role={live ? 'group' : undefined} aria-label={live ? item.control : undefined}>
        {item.choices.map((choice, i) => live ? (
          <button key={choice} aria-pressed={i === index} onClick={() => setIndex(i)}>{choice}</button>
        ) : (
          <span key={choice}>{choice}</span>
        ))}
      </span>
    </span>
  );
}
