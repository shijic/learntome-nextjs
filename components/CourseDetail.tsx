'use client';

import { useState, useEffect, useRef, useMemo, ReactNode } from 'react';
import Link from 'next/link';
import { useApp, type CartItem } from '@/context/AppContext';
import { fetchCourse, absoluteUrl, type ApiCourseDetail } from '@/lib/api';

const StarFill = (
  <svg fill="currentColor" viewBox="0 0 24 24">
    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
  </svg>
);

const CheckIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const PlayIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const TextIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="14" y2="18" />
  </svg>
);

const fmtLessonTime = (seconds: number): string => {
  if (!seconds || seconds <= 0) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const fmtTotalLength = (seconds: number): string => {
  if (!seconds || seconds <= 0) return '0m';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

const formatStudents = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : `${n}`;

const initialsOf = (text: string): string => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '??';
  const first = words[0]?.[0] ?? '';
  const second = words[1]?.[0] ?? words[0]?.[1] ?? '';
  return (first + second).toUpperCase() || '??';
};

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ja: 'Japanese',
  zh: 'Chinese',
  ar: 'Arabic',
  hi: 'Hindi',
};

interface Tab {
  id: 'overview' | 'curriculum' | 'instructor';
  label: string;
  icon: ReactNode;
  count?: string;
}

interface Props {
  id: number;
}

export default function CourseDetail({ id }: Props) {
  const { addToCart, cart, showToast } = useApp();
  const [course, setCourse] = useState<ApiCourseDetail | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<Tab['id']>('overview');
  const [openSections, setOpenSections] = useState<Set<number>>(new Set());
  const [wishlisted, setWishlisted] = useState(false);
  const [showMiniBar, setShowMiniBar] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) {
      setLoadError('Invalid course id');
      return;
    }
    let cancelled = false;
    setCourse(null);
    setLoadError(null);
    fetchCourse(id)
      .then(data => {
        if (cancelled) return;
        setCourse(data);
        setOpenSections(new Set(data.sections.length > 0 ? [data.sections[0].id] : []));
      })
      .catch(err => {
        if (cancelled) return;
        console.error('[CourseDetail] Failed to load course', err);
        setLoadError('Course not found');
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Mini buy bar shows once hero scrolls past
  useEffect(() => {
    function onScroll() {
      if (!heroRef.current) return;
      setShowMiniBar(heroRef.current.getBoundingClientRect().bottom < 0);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cartItem: CartItem | null = useMemo(() => {
    if (!course) return null;
    return {
      id: String(course.id),
      title: course.title,
      instr: course.instructor.username,
      price: parseFloat(course.price),
      icon: initialsOf(course.title),
      thumbCls: `thumb-${(course.id % 6) + 1}`,
    };
  }, [course]);

  const inCart = useMemo(
    () => (cartItem ? cart.some(c => c.id === cartItem.id) : false),
    [cart, cartItem]
  );

  if (loadError) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: 32, marginBottom: 16 }}>Course not found</h1>
        <p style={{ marginBottom: 24, color: 'var(--ink-soft, #555)' }}>
          We couldn&rsquo;t find the course you&rsquo;re looking for.
        </p>
        <Link href="/courses" className="cta-orange" style={{ display: 'inline-flex' }}>
          Browse all courses
        </Link>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container" style={{ padding: '120px 0', textAlign: 'center' }}>
        <p>Loading course…</p>
      </div>
    );
  }

  const totalLessons = course.sections.reduce((sum, s) => sum + s.lessons.length, 0);
  const totalSeconds = course.sections.reduce(
    (sum, s) => sum + s.lessons.reduce((ls, l) => ls + (l.duration_seconds || 0), 0),
    0
  );

  const primaryCategory =
    course.categories.find(c => c.is_primary) ?? course.categories[0];

  const TABS: Tab[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: (
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
    },
    {
      id: 'curriculum',
      label: 'Curriculum',
      count: String(totalLessons),
      icon: (
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
    {
      id: 'instructor',
      label: 'Instructor',
      icon: (
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ];

  function handleAdd() {
    if (!cartItem) return;
    if (inCart) {
      showToast('Already in cart');
      return;
    }
    addToCart(cartItem);
    showToast('Added to cart');
  }

  function selectTab(tabId: Tab['id']) {
    setActiveTab(tabId);
  }

  function toggleSection(sectionId: number) {
    setOpenSections(prev => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  }

  const sections = course.sections;
  const allSectionsOpen = openSections.size === sections.length;
  function toggleAllSections() {
    if (allSectionsOpen) setOpenSections(new Set());
    else setOpenSections(new Set(sections.map(s => s.id)));
  }

  const priceNum = parseFloat(course.price);
  const priceDisplay = isNaN(priceNum) ? course.price : `$${priceNum.toFixed(2)}`;
  const thumbSrc = absoluteUrl(course.thumbnail_url);
  const langName = LANG_NAMES[course.language] ?? course.language.toUpperCase();
  const instrInitials = initialsOf(course.instructor.username);

  return (
    <>
      <div className="container">
        <nav className="crumb-row">
          <Link href="/">Home</Link>
          <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <Link href="/courses">Courses</Link>
          {primaryCategory && (
            <>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6" />
              </svg>
              <Link href={`/courses?cat=${primaryCategory.slug}`}>{primaryCategory.name}</Link>
            </>
          )}
          <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="here">{course.title}</span>
        </nav>
      </div>

      {/* HERO */}
      <div className="container" ref={heroRef}>
        <article className="hero-card">
          <div className="hero-card-inner">
            <div className="hero-text">
              {course.rating_avg >= 4.5 && (
                <span className="hero-tag">
                  {StarFill}
                  Bestseller
                </span>
              )}
              <h1>{course.title}</h1>
              <p className="lede">
                {course.description.split(/\n\n+/)[0]}
              </p>
              <div className="hero-pill-row">
                <span className="hero-pill rating">{StarFill} {course.rating_avg.toFixed(1)}</span>
                <span className="hero-pill">{course.reviews_count} reviews</span>
                <span className="hero-pill">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  {formatStudents(course.enrollments_count)} students
                </span>
                <span className="hero-pill">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                  </svg>
                  {titleCase(course.level)}
                </span>
              </div>
              <div className="hero-instr-row">
                <div className="hero-instr-avatar">{instrInitials}</div>
                <div className="info">
                  <div className="label">Created by</div>
                  <div className="name">{course.instructor.username}</div>
                  <div className="role">{titleCase(course.level)} · Instructor</div>
                </div>
              </div>
              <div className="hero-price-block">
                <span className="price-now">{priceDisplay}</span>
              </div>
              <div className="hero-cta-row">
                <button className="cta-orange" onClick={handleAdd} disabled={inCart}>
                  {inCart ? (
                    <>{CheckIcon} Added to cart</>
                  ) : (
                    <>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
                      </svg>
                      Add to Cart
                    </>
                  )}
                </button>
                <Link href="/checkout" className="cta-yellow">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="5 12 19 12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                  Buy Now — {priceDisplay}
                </Link>
                <button
                  className={`cta-ghost-icon${wishlisted ? ' active' : ''}`}
                  aria-label="Add to wishlist"
                  onClick={() => {
                    setWishlisted(w => !w);
                    showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
                  }}
                >
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
                  </svg>
                </button>
                <button
                  className="cta-ghost-icon"
                  aria-label="Share"
                  onClick={() => showToast('Course link copied')}
                >
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                </button>
              </div>
              <div className="hero-meta-line">
                {CheckIcon}
                30-day money-back guarantee · Lifetime access · Powered by{' '}
                <span className="stripe-tag">Stripe</span>
              </div>
            </div>
            <div
              className="hero-preview"
              onClick={() => showToast('Video preview would open here')}
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              {thumbSrc ? (
                <img
                  src={thumbSrc}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div className="preview-bg-icon">{initialsOf(course.title)}</div>
              )}
              <div className="preview-overlay">
                <div className="play-btn">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              <div className="preview-tag">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Watch preview
              </div>
              <div className="preview-corner-stats">
                <div className="preview-stat">
                  <div className="num">{fmtTotalLength(totalSeconds)}</div>
                  <div className="lbl">Length</div>
                </div>
                <div className="preview-stat">
                  <div className="num">{totalLessons}</div>
                  <div className="lbl">Lessons</div>
                </div>
                <div className="preview-stat">
                  <div className="num">{course.sections.length}</div>
                  <div className="lbl">Sections</div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* STATS BAND */}
      <div className="container">
        <div className="stats-band">
          <div className="stats-band-item">
            <div className="stats-band-icon">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <div className="stats-band-text">
              <div className="num">{totalLessons} lessons</div>
              <div className="lbl">{course.sections.length} sections</div>
            </div>
          </div>
          <div className="stats-band-item">
            <div className="stats-band-icon green">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="stats-band-text">
              <div className="num">{fmtTotalLength(totalSeconds)}</div>
              <div className="lbl">On-demand video</div>
            </div>
          </div>
          <div className="stats-band-item">
            <div className="stats-band-icon yellow">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="6" />
                <polyline points="9 14 9 22 12 19 15 22 15 14" />
              </svg>
            </div>
            <div className="stats-band-text">
              <div className="num">Certificate</div>
              <div className="lbl">On completion</div>
            </div>
          </div>
          <div className="stats-band-item">
            <div className="stats-band-icon purple">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <div className="stats-band-text">
              <div className="num">{langName}</div>
              <div className="lbl">Language</div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="tab-strip-wrap">
        <div className="container">
          <div className="tab-strip" role="tablist">
            {TABS.map(t => (
              <button
                key={t.id}
                className={`tab-btn${activeTab === t.id ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTab === t.id}
                onClick={() => selectTab(t.id)}
              >
                {t.icon}
                {t.label}
                {t.count && <span className="count">{t.count}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="tab-panel active" role="tabpanel">
          <div className="container">
            <section className="block">
              <div className="block-head">
                <h2>About this <em>course.</em></h2>
              </div>
              <div className="lead">
                {course.description.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>
          </div>

          {course.tags.length > 0 && (
            <div className="container">
              <section className="block">
                <div className="block-head">
                  <h2>Skills you&rsquo;ll <em>gain.</em></h2>
                  <div className="sub">Topics covered in this course.</div>
                </div>
                <div className="skill-chips">
                  {course.tags.map(t => (
                    <span key={t.id} className="skill-chip">{t.name}</span>
                  ))}
                </div>
              </section>
            </div>
          )}

          {course.categories.length > 0 && (
            <div className="container">
              <section className="block">
                <div className="block-head">
                  <h2>Categories.</h2>
                </div>
                <div className="skill-chips">
                  {course.categories.map(c => (
                    <Link
                      key={c.id}
                      href={`/courses?cat=${c.slug}`}
                      className="skill-chip"
                    >
                      {c.name}{c.is_primary ? ' (primary)' : ''}
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      {/* TAB: CURRICULUM */}
      {activeTab === 'curriculum' && (
        <div className="tab-panel active" role="tabpanel">
          <div className="container">
            <section className="block">
              <div className="block-head">
                <h2>Course <em>content.</em></h2>
                <div className="sub">{course.sections.length} sections, {totalLessons} lessons.</div>
              </div>
              <div className="curriculum-meta">
                <span><strong>{course.sections.length} sections</strong></span>
                <span>·</span>
                <span><strong>{totalLessons} lessons</strong></span>
                <span>·</span>
                <span><strong>{fmtTotalLength(totalSeconds)}</strong> total length</span>
                {course.sections.length > 0 && (
                  <button className="expand-link" onClick={toggleAllSections}>
                    {allSectionsOpen ? 'Collapse all sections' : 'Expand all sections'}
                  </button>
                )}
              </div>
              {course.sections.length === 0 && (
                <p style={{ color: 'var(--ink-soft, #666)', marginTop: 16 }}>
                  No curriculum is available yet for this course.
                </p>
              )}
              {course.sections.map((sec, idx) => {
                const isOpen = openSections.has(sec.id);
                const sectionSeconds = sec.lessons.reduce(
                  (sum, l) => sum + (l.duration_seconds || 0),
                  0
                );
                return (
                  <div key={sec.id} className={`curr-section${isOpen ? ' open' : ''}`}>
                    <div className="curr-head" onClick={() => toggleSection(sec.id)}>
                      <svg className="curr-arrow" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      <div className="curr-num">{idx + 1}</div>
                      <div className="curr-title">{sec.title}</div>
                      <div className="curr-stats">
                        {sec.lessons.length} lesson{sec.lessons.length === 1 ? '' : 's'}
                        {sectionSeconds > 0 && ` · ${fmtTotalLength(sectionSeconds)}`}
                      </div>
                    </div>
                    <div className="curr-body">
                      {sec.lessons.map(l => (
                        <div key={l.id} className="curr-lesson">
                          {l.type === 'video' ? PlayIcon : TextIcon}
                          <span className="curr-lesson-title">{l.title}</span>
                          {l.is_preview && <span className="preview-pill">Preview</span>}
                          <span className="curr-lesson-time">{fmtLessonTime(l.duration_seconds)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        </div>
      )}

      {/* TAB: INSTRUCTOR */}
      {activeTab === 'instructor' && (
        <div className="tab-panel active" role="tabpanel">
          <div className="container">
            <section className="instr-card">
              <div className="instr-inner">
                <div className="instr-photo-wrap">
                  <div className="instr-photo">{instrInitials}</div>
                </div>
                <div className="instr-info">
                  <h3>{course.instructor.username}</h3>
                  <div className="role">Instructor</div>
                  <div className="instr-stats-grid">
                    <div className="instr-stat">
                      <div className="num">{formatStudents(course.enrollments_count)}</div>
                      <div className="lbl">Students</div>
                    </div>
                    <div className="instr-stat">
                      <div className="num">{course.reviews_count}</div>
                      <div className="lbl">Reviews</div>
                    </div>
                    <div className="instr-stat">
                      <div className="num">{course.rating_avg.toFixed(1)}</div>
                      <div className="lbl">Avg rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* MINI BUY BAR */}
      <div className={`mini-buy-bar${showMiniBar ? ' show' : ''}`}>
        <div className="mini-buy-thumb">{initialsOf(course.title)}</div>
        <div className="mini-buy-info">
          <div className="title">{course.title}</div>
          <div className="price">
            <strong>{priceDisplay}</strong>
          </div>
        </div>
        <button className="mini-buy-cta" onClick={handleAdd} disabled={inCart}>
          {inCart ? (
            <>{CheckIcon} In cart</>
          ) : (
            <>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </>
  );
}
