'use client';

import { useState } from 'react';
import Image from 'next/image';
import * as m from 'framer-motion/m';
import { ArrowLeft, ArrowRight, Heart, Star } from 'lucide-react';
import { Spark } from './Brand';

const reviews = [
  {
    id: 1,
    name: 'Altab Hossain',
    date: 'July 10, 2025',
    avatar: '/assets/images/clients/Altab Hossain.jpg',
    instagram: 'https://www.instagram.com/veganprophecy2030/',
    review:
      'The video quality was absolutely top-notch, and everyone who watched appreciated the clean editing and professional finish. The editor clearly understands the craft and delivered exactly what I envisioned. Highly recommended!',
    likes: 12,
  },
  {
    id: 2,
    name: 'Akanksha Mishra',
    date: 'July 6, 2025',
    avatar: '/assets/images/clients/Akanksha Mishra.jpg',
    instagram: 'https://www.instagram.com/akanksha_roshni/',
    review:
      'I loved working with this team! They delivered the project on time and took care of every detail. The visual storytelling and color grading gave my content the exact aesthetic boost I was looking for.',
    likes: 8,
  },
  {
    id: 3,
    name: 'Sumiran Jha',
    date: 'July 5, 2025',
    avatar: '',
    instagram: 'https://www.instagram.com/thesocial_scientist_/',
    review:
      'The video editing was sharp, engaging, and perfectly aligned with my brand vision. The pacing kept viewers hooked from the first second. Truly exceptional work!',
    likes: 15,
  },
];

export default function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const review = reviews[index];
  return (
    <section id="reviews" className="container-x section">
      <div className="section-head">
        <h2>Client <em>reviews.</em></h2>
        <div className="arrows">
          <button className="icon-button" aria-label="Previous review" onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}><ArrowLeft /></button>
          <button className="icon-button" aria-label="Next review" onClick={() => setIndex((index + 1) % reviews.length)}><ArrowRight /></button>
        </div>
      </div>
      <m.figure key={index} className="review" aria-live="polite"
        initial={{ opacity: .85, x: 12 }} animate={{ opacity: 1, x: 0 }}>
        <div className="stars" aria-label="5 out of 5 stars">
          {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={18} />)}
        </div>
        <blockquote>“{review.review}”</blockquote>
        <figcaption>
          <a href={review.instagram} target="_blank" rel="noreferrer">
            {review.avatar ? <Image alt="" width={48} height={48} src={review.avatar} /> : <Spark />}
            <span>{review.name}<small>{review.date}</small></span>
          </a>
          <button aria-label="Like this review" aria-pressed={!!liked[index]} onClick={() => setLiked({ ...liked, [index]: !liked[index] })}>
            <Heart size={19} fill={liked[index] ? 'currentColor' : 'none'} /> {review.likes + (liked[index] ? 1 : 0)}
          </button>
        </figcaption>
      </m.figure>
    </section>
  );
}
