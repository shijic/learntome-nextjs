import Link from 'next/link';

export default function StripeCallout() {
  return (
    <section className="block" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="stripe-callout">
          <div className="stripe-callout-text">
            <span className="eyebrow-stripe">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Powered by <strong>Stripe</strong>
            </span>
            <h3>Instant payouts. <em>Zero invoicing.</em></h3>
            <p>
              Every sale is processed by Stripe Connect with automatic 85/15 splits.
              Money lands in your bank daily — no spreadsheets, no chasing, no gotchas.
            </p>
            <Link href="/instructor" className="cta-orange" style={{ padding: '14px 24px', fontSize: '14px' }}>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              Start earning today
            </Link>
          </div>
          <div className="split-card">
            <div className="split-label">Per $100 in sales</div>
            <div className="split-num">$<em>85</em></div>
            <div className="split-sub">to instructors · paid daily via Stripe</div>
            <div className="split-bar">
              <div className="split-fill"></div>
            </div>
            <div className="split-legend">
              <span>You keep <strong>85%</strong></span>
              <span className="lt">Platform 15%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
