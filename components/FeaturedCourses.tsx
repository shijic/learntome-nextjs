'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useApp, type CartItem } from '@/context/AppContext';
import { fetchCourses, absoluteUrl, type ApiCourse } from '@/lib/api';

const StarIcon = () => (
  <svg fill="currentColor" viewBox="0 0 24 24">
    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
  </svg>
);

const formatStudents = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : `${n}`;

const initialsOf = (title: string): string => {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'CR';
  const first = words[0]?.[0] ?? '';
  const second = words[1]?.[0] ?? words[0]?.[1] ?? '';
  return (first + second).toUpperCase() || 'CR';
};

const railThumb = (id: number) => `rt-${(id % 6) + 1}`;

const levelLabel = (level: ApiCourse['level']) =>
  level.charAt(0).toUpperCase() + level.slice(1);

export default function FeaturedCourses() {
  const { cart, addToCart, showToast } = useApp();
  const railRef = useRef<HTMLDivElement>(null);
  const [courses, setCourses] = useState<ApiCourse[]>([]);

  useEffect(() => {
    fetchCourses()
      .then(res => setCourses(res.data ?? []))
      .catch(err => console.error('[FeaturedCourses] Failed to load courses', err));
  }, []);

  function handleAdd(course: ApiCourse) {
    const id = String(course.id);
    if (cart.some(x => x.id === id)) {
      showToast('Already in cart');
      return;
    }
    const item: CartItem = {
      id,
      title: course.title,
      instr: course.instructor.username,
      price: parseFloat(course.price),
      icon: initialsOf(course.title),
      thumbCls: `thumb-${(course.id % 6) + 1}`,
    };
    addToCart(item);
    showToast('Added to cart');
  }

  function scroll(amount: number) {
    railRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  }

  return (
    <section className="block" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head-row">
          <div className="text">
            <span className="eyebrow">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="12" height="12">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
              </svg>
              Hot this week
            </span>
            <h2>Courses learners <em>can&apos;t put down.</em></h2>
            <p>Top-rated, freshly updated, and built around real projects you&apos;ll actually finish.</p>
          </div>
          <div className="head-action">
            <Link href="/courses" className="cta-ghost">
              View all courses
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
          </div>
        </div>

        <div className="scroll-rail-wrap">
          <div className="rail-controls">
            <button className="rail-arrow" aria-label="Scroll left" onClick={() => scroll(-360)}>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button className="rail-arrow" aria-label="Scroll right" onClick={() => scroll(360)}>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>

          <div className="scroll-rail" ref={railRef}>
            {courses.map(course => {
              const thumbSrc = absoluteUrl(course.thumbnail_url);
              const isBestseller = course.rating_avg >= 4.5;
              const isNew = !isBestseller && course.enrollments_count <= 3;
              return (
                <Link
                  key={course.id}
                  href={`/courses/${course.id}`}
                  className="rail-card"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  <div
                    className={`rail-thumb ${railThumb(course.id)}`}
                    style={{ position: 'relative', overflow: 'hidden' }}
                  >
                    {thumbSrc && (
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
                    )}
                    {!thumbSrc && initialsOf(course.title)}
                    {isBestseller && <span className="rail-tag bestseller">BESTSELLER</span>}
                    {isNew && <span className="rail-tag">NEW</span>}
                    <span className="rail-rating"><StarIcon /> {course.rating_avg.toFixed(1)}</span>
                  </div>
                  <div className="rail-body">
                    <div className="rail-cat">{levelLabel(course.level)}</div>
                    <h3>{course.title}</h3>
                    <div className="rail-by">By {course.instructor.username}</div>
                    <div className="rail-meta-row">
                      <span>
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>
                        {levelLabel(course.level)}
                      </span>
                      <span>
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                        {course.reviews_count} reviews
                      </span>
                      <span>
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                        </svg>
                        {formatStudents(course.enrollments_count)} students
                      </span>
                    </div>
                    <div className="rail-foot">
                      <div>
                        <span className="price-now">${parseFloat(course.price).toFixed(2)}</span>
                      </div>
                      <button
                        className="add-btn"
                        aria-label="Add to cart"
                        onClick={e => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleAdd(course);
                        }}
                      >
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
