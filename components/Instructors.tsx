import Link from 'next/link';
import { fetchInstructors, type Instructor } from '@/lib/api';

const initialsOf = (username: string): string => {
  const cleaned = username.replace(/[^a-zA-Z]+/g, ' ').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return username.slice(0, 2).toUpperCase() || '??';
  }
  const first = words[0]?.[0] ?? '';
  const second = words[1]?.[0] ?? words[0]?.[1] ?? '';
  return (first + second).toUpperCase() || username.slice(0, 2).toUpperCase();
};

const formatNumber = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : `${n}`;

export default async function Instructors() {
  let instructors: Instructor[] = [];
  try {
    instructors = await fetchInstructors();
  } catch (err) {
    console.error('[Instructors] Failed to load instructors', err);
  }

  return (
    <section className="block" style={{ paddingTop: 0 }} id="instructors">
      <div className="container">
        <div className="section-head-row">
          <div className="text">
            <span className="eyebrow">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="12" height="12">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              Meet the makers
            </span>
            <h2>Instructors who <em>actually do the work.</em></h2>
            <p>Working designers, engineers, marketers and creators teaching the craft they earn from every day.</p>
          </div>
          <div className="head-action">
            <Link href="#" className="cta-ghost">
              Become an instructor
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
          </div>
        </div>
        <div className="instr-rail">
          {instructors.map((i, idx) => (
            <article key={i.id} className="instr-card">
              <div className={`instr-avatar ia-${(idx % 6) + 1}`}>{initialsOf(i.username)}</div>
              <h4>{i.username}</h4>
              <div className="role">Instructor</div>
              <div className="stats-mini">
                <div className="stats-mini-item">
                  <div className="num">{formatNumber(i.total_students_enrolled)}</div>
                  <div className="lbl">Students</div>
                </div>
                <div className="stats-mini-item">
                  <div className="num">{i.total_courses_published}</div>
                  <div className="lbl">Courses</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
