'use client';

import { useState, useEffect } from 'react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  function goTo(i: number) {
    setVisible(false);
    setTimeout(() => {
      setCurrent(i);
      setVisible(true);
    }, 200);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [current]);

  const t = testimonials[current];

  return (
    <section className="block" style={{ paddingTop: '80px' }} id="about">
      <div className="container">
        <div className="testi-spotlight">
          <div className="testi-quote-mark">&ldquo;</div>
          <p
            className="testi-quote"
            style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s' }}
          >
            {t.quote}
          </p>
          <div className="testi-author">
            <div className="avatar">{t.initials}</div>
            <div style={{ textAlign: 'left' }}>
              <div className="name">{t.name}</div>
              <div className="role">{t.role}</div>
            </div>
          </div>
          <div className="testi-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testi-dot${i === current ? ' active' : ''}`}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
