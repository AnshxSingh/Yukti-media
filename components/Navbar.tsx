'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import * as m from 'framer-motion/m';
import Brand from './Brand';

const links = ['home', 'work', 'websites', 'services', 'about', 'reviews'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [active, setActive] = useState('home');
  const [hovered, setHovered] = useState<string>();
  const [glow, setGlow] = useState<number>();
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function applyTheme(isDark: boolean) {
    document.documentElement.classList.toggle('dark', isDark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#100e14' : '#fcfbf9');
    setDark(isDark);
  }

  function changeTheme() {
    const isDark = !document.documentElement.classList.contains('dark');
    applyTheme(isDark);
    try { localStorage.setItem('yukti_theme', isDark ? 'dark' : 'light'); } catch {}
  }

  useEffect(() => {
    const restore = () => {
      try { applyTheme(localStorage.getItem('yukti_theme') === 'dark'); }
      catch { applyTheme(document.documentElement.classList.contains('dark')); }
    };
    const sync = (e: StorageEvent) => {
      if (e.key === 'yukti_theme' || e.key === null) restore();
    };
    restore();
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', restore);
    };
  }, []);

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
    const sections = [...links, 'contact'].map(id => document.getElementById(id)).reverse();
    let frame = 0;
    let anchor = window.scrollY;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = Math.max(0, window.scrollY);
        setScrolled(y > 12);
        // Ignore tiny touch movements and keep keyboard navigation in view.
        if (y < 105 || y < anchor - 4 || y > anchor + 14) {
          const pinned = toggle.current?.getAttribute('aria-expanded') === 'true'
            || header.current?.querySelector(':focus-visible');
          setAway(y >= 105 && y > anchor && !pinned);
          anchor = y;
        }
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

  return (
    <header ref={header} className={`masthead ${scrolled || open ? 'solid' : ''} ${away && !open ? 'away' : ''}`}
      onFocusCapture={() => setAway(false)}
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
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="contact-link" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>
            Contact <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button className="icon-button theme-toggle" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={changeTheme}>
            <Sun className="sun" aria-hidden="true" /><Moon className="moon" aria-hidden="true" />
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
