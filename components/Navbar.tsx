'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import Brand from './Brand';

const links = ['Home', 'Work', 'Websites', 'Services', 'About', 'Reviews'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    const sections = [...links, 'Contact'].map(label => document.getElementById(label.toLowerCase())).reverse();
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 30);
        const section = sections.find(item => item && item.getBoundingClientRect().top <= Math.max(110, window.innerHeight * .28));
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
    <header className={`masthead ${scrolled || open ? 'solid' : ''}`}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onClick={e => { if ((e.target as HTMLElement).closest('a')) setOpen(false); }}>
      <div className="container-x nav-bar">
        <Brand />
        <nav aria-label="Main" id="site-nav" className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} aria-current={active === link.toLowerCase() ? 'location' : undefined}>{link}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="contact-link" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>Contact</a>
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
