'use client';

import { useRef } from 'react';
import { useApp } from '@/context/AppContext';

export default function Newsletter() {
  const { showToast } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inputRef.current?.value) {
      showToast("You're subscribed! Check your inbox.");
      inputRef.current.value = '';
    }
  }

  return (
    <section className="block" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="newsletter-cta">
          <span className="eyebrow">
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="12" height="12">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Weekly drop
          </span>
          <h2>New courses, every Tuesday.</h2>
          <p>Hand-picked drops from top instructors, free lessons, and the occasional discount code — straight to your inbox.</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input ref={inputRef} type="email" placeholder="your@email.com" required />
            <button type="submit">
              Subscribe
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </form>
          <div className="newsletter-trust">No spam. Unsubscribe anytime. We don&apos;t sell your data — ever.</div>
        </div>
      </div>
    </section>
  );
}
