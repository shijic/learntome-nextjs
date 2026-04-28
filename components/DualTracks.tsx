import Link from 'next/link';

export default function DualTracks() {
  return (
    <section className="block" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="12" height="12">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            How it works
          </span>
          <h2>Two ways to win. <em>Pick your side.</em></h2>
          <p>Whether you&apos;re here to learn a new skill or to share what you already know — Learntome is built for both.</p>
        </div>
        <div className="dual-tracks">
          <div className="track track-learn">
            <span className="track-eyebrow">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
              Learn
            </span>
            <h3>Skill up <em>at your own pace.</em></h3>
            <p className="lede">Find your course, complete it on any device, earn a certificate when you&apos;re done.</p>
            <div className="track-steps">
              <div className="step-row">
                <div className="step-num">1</div>
                <div className="step-body">
                  <h4>Browse 12,000+ courses</h4>
                  <p>Filter by category, level, duration, language — find what fits you in seconds.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">2</div>
                <div className="step-body">
                  <h4>Learn at your own pace</h4>
                  <p>HD video, project files, mobile + desktop access. Lifetime access on every course.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">3</div>
                <div className="step-body">
                  <h4>Earn verified certificates</h4>
                  <p>Finish the course, claim your certificate, share it on LinkedIn or your portfolio.</p>
                </div>
              </div>
            </div>
            <Link href="/courses" className="track-cta">
              Start learning today
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <div className="track-payout">30-day money-back guarantee · No subscription · Lifetime access on every course</div>
          </div>

          <div className="track track-teach">
            <span className="track-eyebrow">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Teach
            </span>
            <h3>Turn what you know <em>into income.</em></h3>
            <p className="lede">Build your course, set your price, get paid instantly via Stripe — and keep 85%.</p>
            <div className="track-steps">
              <div className="step-row">
                <div className="step-num">1</div>
                <div className="step-body">
                  <h4>Build with our studio</h4>
                  <p>Drag-drop curriculum, AI lesson drafts, auto-captioned video, free course thumbnails.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">2</div>
                <div className="step-body">
                  <h4>Publish to 280K+ learners</h4>
                  <p>We surface your course in catalog search, recommendations, and weekly emails.</p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">3</div>
                <div className="step-body">
                  <h4>Get paid instantly</h4>
                  <p>Stripe Connect deposits to your bank account daily. No invoicing, no chasing.</p>
                </div>
              </div>
            </div>
            <Link href="/instructor" className="track-cta">
              Become an instructor
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <div className="track-payout">
              You keep <strong>85%</strong> of every sale · Daily payouts via <span className="stripe-tag">Stripe</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
