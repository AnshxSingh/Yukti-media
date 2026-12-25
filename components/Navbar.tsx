'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Gift, Menu, Moon, Sun, X } from 'lucide-react';
import * as m from 'framer-motion/m';
import Brand from './Brand';

const links = ['home', 'work', 'websites', 'services', 'about', 'reviews', 'template'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [hovered, setHovered] = useState<string>();
  const [glow, setGlow] = useState<number>();
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Measure on link changes and resizes, never on every pointer movement.
  useEffect(() => {
    const bar = nav.current!;
    const link = bar.querySelector<HTMLAnchorElement>(`a[href="#${hovered ?? active}"]`);
    const position = () => setGlow(link?.offsetWidth ? link.offsetLeft + link.offsetWidth / 2 : undefined);
    position();
    const observer = new ResizeObserver(position);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [active, hovered]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia('(min-width: 941px)');
    const close = () => setOpen(false);
    document.addEventListener('pointerdown', outside);
    wide.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    const sections = [...links, 'contact'].map(id => document.getElementById(id)).reverse();
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 30);
        const section = sections.find(item => item && item.getBoundingClientRect().top <= Math.max(110, window.innerHeight * .22));
        setActive(section?.id || 'home');
      });
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && toggle.current?.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.current.focus();
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', escape);
    };
  }, []);

  function changeTheme() {
    document.documentElement.classList.toggle('dark', !dark);
    setDark(!dark);
    try { localStorage.setItem('yukti_theme', dark ? 'light' : 'dark'); } catch {}
  }

  return (
    <header ref={header} className={`masthead ${scrolled || open ? 'solid' : ''}`}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onClick={e => { if ((e.target as HTMLElement).closest('a')) setOpen(false); }}>
      <div className="container-x nav-bar">
        <Brand />
        <nav ref={nav} aria-label="Main" id="site-nav" className={open ? 'nav-links open' : 'nav-links'}
          onPointerLeave={() => setHovered(undefined)} onBlur={() => setHovered(undefined)}>
          <m.span aria-hidden="true" className="nav-glow" initial={false}
            animate={{ x: glow ?? 0, opacity: glow === undefined ? 0 : 1 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }} />
          {links.map(id => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
              onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setHovered(id); }}
              onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(id); }}>
              {id === 'template' ? <><Gift size={16} aria-hidden="true" />Free template</> : id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="contact-link" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>
            Contact <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button className="icon-button theme-toggle" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={changeTheme}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button ref={toggle} className="icon-button menu-toggle" aria-controls="site-nav" aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={event => {
              if (!open && event.detail === 0) requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>('#site-nav a')?.focus());
              setOpen(!open);
            }}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
