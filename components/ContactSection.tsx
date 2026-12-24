'use client';

import { useState } from 'react';
import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { Spark } from './Brand';

const email = 'trailone4011@gmail.com';
const numbers = ['+91 79745 06637', '+91 81098 69400'];
const greeting = encodeURIComponent('Hi Yukti Media, I’d like to discuss a project.');

export default function ContactSection() {
  const [draft, setDraft] = useState(false);
  function prepareEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name')).trim();
    const subject = encodeURIComponent('Project enquiry from ' + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`);
    setDraft(true);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="tint">
      <div className="container-x section split">
        <div>
          <p className="eyebrow"><Spark /> Get in touch</p>
          <h2>Let’s <em>talk.</em></h2>
          <div className="contact-list">
            <a href={`mailto:${email}`}><Mail />{email}</a>
            {numbers.map(number => (
              <a key={number} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${number}`}
                href={`https://wa.me/${number.replace(/\D/g, '')}?text=${greeting}`}><MessageCircle />{number}</a>
            ))}
            <a target="_blank" rel="noreferrer" href="https://www.instagram.com/yuktii.media.in/"><Instagram />@yuktii.media.in</a>
          </div>
        </div>
        <form onSubmit={prepareEmail} onChange={() => setDraft(false)}>
          <label>Name<input required name="name" autoComplete="name" maxLength={80} pattern=".*\S.*" placeholder="Your name" /></label>
          <label>Email<input required name="email" type="email" autoComplete="email" maxLength={160} placeholder="you@company.com" /></label>
          <label>Project brief<textarea required name="message" maxLength={1200} rows={3} placeholder="What are you working on?" /></label>
          <div><button className="pill" type="submit">Create email <ArrowUpRight /></button></div>
          <p role="status">{draft
            ? 'Send the draft in your email app. If it didn’t open, email ' + email + ' directly.'
            : 'This opens your email app so you can review and send the message.'}</p>
        </form>
      </div>
    </section>
  );
}
