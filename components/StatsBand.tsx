export default function StatsBand() {
  return (
    <section className="stats-band">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-block">
            <div className="num">280<em>K+</em></div>
            <div className="lbl">Active learners</div>
          </div>
          <div className="stat-block">
            <div className="num">12<em>K+</em></div>
            <div className="lbl">Courses available</div>
          </div>
          <div className="stat-block">
            <div className="num" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              4.<em>8</em>
              <svg fill="currentColor" viewBox="0 0 24 24" width="32" height="32" style={{ color: 'var(--brand-yellow-deep)' }}>
                <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
              </svg>
            </div>
            <div className="lbl">Average rating</div>
          </div>
          <div className="stat-block">
            <div className="num">$<em>2.4</em>M</div>
            <div className="lbl">Paid to instructors</div>
          </div>
        </div>
      </div>
    </section>
  );
}
