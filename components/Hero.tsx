import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">
              <span className="pulse"></span>
              Spring 2026 · 12,000+ courses
            </span>
            <h1>
              Learn anything. <em>Teach</em><br />
              <span className="underline-mark">anywhere.</span> Earn everywhere.
            </h1>
            <p className="lede">
              The modern learning marketplace where you take world-class courses, launch your own classroom,
              and get paid instantly. Backed by Stripe.
            </p>
            <div className="hero-ctas">
              <Link href="/courses" className="cta-orange">
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7"/><path d="m20 20-4.3-4.3"/>
                </svg>
                Browse 12,000+ courses
              </Link>
              <Link href="/instructor" className="cta-ghost">
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Become an instructor
              </Link>
            </div>
            <div className="hero-sub-stats">
              <div className="hero-sub-stat">
                <div className="num">280K+</div>
                <div className="lbl">Learners</div>
              </div>
              <div className="hero-sub-stat">
                <div className="num">12K+</div>
                <div className="lbl">Courses</div>
              </div>
              <div className="hero-sub-stat">
                <div className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  4.8
                  <svg fill="currentColor" viewBox="0 0 24 24" width="18" height="18" style={{ color: 'var(--brand-yellow-deep)' }}>
                    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
                  </svg>
                </div>
                <div className="lbl">Avg rating</div>
              </div>
              <div className="hero-sub-stat">
                <div className="num">85%</div>
                <div className="lbl">Instructor split</div>
              </div>
            </div>
          </div>

          <div className="hero-mosaic">
            <div className="mosaic-floating-pill floating-1">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              New cert earned!
            </div>
            <div className="mosaic-floating-pill floating-2">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              $4,820 paid out
            </div>
            <article className="mosaic-card mosaic-card-1">
              <div className="mosaic-thumb">
                BR
                <span className="mosaic-rating" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <svg fill="currentColor" viewBox="0 0 24 24" width="10" height="10">
                    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
                  </svg>
                  4.8
                </span>
              </div>
              <div className="mosaic-meta">
                <h4>Brand Identity Design — Strategy to Style Guide</h4>
                <div className="by">By Maya Chen · 18.5h</div>
                <div className="price-row">
                  <span className="now">$89</span>
                  <span className="was">$189</span>
                </div>
              </div>
            </article>
            <article className="mosaic-card mosaic-card-2">
              <div className="mosaic-thumb">
                UX
                <span className="mosaic-rating" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <svg fill="currentColor" viewBox="0 0 24 24" width="10" height="10">
                    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
                  </svg>
                  4.9
                </span>
              </div>
              <div className="mosaic-meta">
                <h4>Complete UI/UX Designer Bootcamp</h4>
                <div className="by">By Sarah Reynolds · 42h</div>
                <div className="price-row">
                  <span className="now">$49</span>
                  <span className="was">$129</span>
                </div>
              </div>
            </article>
            <article className="mosaic-card mosaic-card-3">
              <div className="mosaic-thumb">
                RX
                <span className="mosaic-rating" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <svg fill="currentColor" viewBox="0 0 24 24" width="10" height="10">
                    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
                  </svg>
                  4.7
                </span>
              </div>
              <div className="mosaic-meta">
                <h4>React.js — Complete Guide</h4>
                <div className="by">By Julia Lin</div>
                <div className="price-row">
                  <span className="now">$54</span>
                  <span className="was">$139</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
