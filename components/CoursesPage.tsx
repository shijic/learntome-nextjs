'use client';

import { useState, useMemo, useEffect, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useApp, CartItem } from '@/context/AppContext';
import {
  fetchCategories,
  fetchCourses,
  fetchCoursesByCategory,
  absoluteUrl,
  type Category,
  type ApiCourse,
} from '@/lib/api';

type Level = 'beginner' | 'intermediate' | 'advanced';
type Duration = '0-3' | '3-10' | '10-30' | '30+';
type Price = 'free' | '0-50' | '50-100';
type CategoryId = string;

interface Course {
  id: string;
  slug?: string;
  icon: string;
  thumbCls: string;
  thumbnailUrl?: string;
  title: string;
  instructor: string;
  catLine: string;
  category?: string;
  level: Level;
  duration?: Duration;
  durationLabel?: string;
  lessons?: number | string;
  studentsLabel: string;
  price: number;
  oldPrice?: number;
  priceRange: Price;
  rating: number;
  ratingMin: number;
  tag?: 'BESTSELLER' | 'NEW' | 'FREE' | 'STAR_BESTSELLER';
  featured?: boolean;
  summary?: string;
  levelLabel?: string;
  reviewsCount?: number;
}

const initialsOf = (title: string): string => {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'CR';
  const first = words[0]?.[0] ?? '';
  const second = words[1]?.[0] ?? words[0]?.[1] ?? '';
  return (first + second).toUpperCase() || 'CR';
};

const formatStudents = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : `${n}`;

const priceRangeOf = (price: number): Price => {
  if (price === 0) return 'free';
  if (price < 50) return '0-50';
  return '50-100';
};

function mapApiCourse(api: ApiCourse): Course {
  const price = parseFloat(api.price);
  const enrollments = api.enrollments_count;
  const levelTitle = api.level.charAt(0).toUpperCase() + api.level.slice(1);
  const isBestseller = api.rating_avg >= 4.5;
  const isNew = !isBestseller && enrollments <= 3;
  return {
    id: String(api.id),
    slug: api.slug,
    icon: initialsOf(api.title),
    thumbCls: `thumb-${(api.id % 9) + 1}`,
    thumbnailUrl: absoluteUrl(api.thumbnail_url),
    title: api.title,
    instructor: api.instructor.username,
    catLine: levelTitle,
    level: api.level,
    studentsLabel: `${formatStudents(enrollments)} students`,
    price: isNaN(price) ? 0 : price,
    priceRange: priceRangeOf(price),
    rating: api.rating_avg,
    ratingMin: api.rating_avg,
    tag: isBestseller ? 'BESTSELLER' : isNew ? 'NEW' : undefined,
    levelLabel: levelTitle,
    reviewsCount: api.reviews_count,
  };
}


interface CategoryDef {
  id: CategoryId;
  label: string;
  count: string;
  icon?: ReactNode;
}

const CategoryIcon: Record<string, ReactNode> = {
  design: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125 0-.937.722-1.688 1.668-1.688h1.996c3.087 0 5.563-2.475 5.563-5.562C22 6.5 17.5 2 12 2z" />
    </svg>
  ),
  development: (
    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  'web-development': (
    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  frontend: (
    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  backend: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v6c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 11v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6" />
    </svg>
  ),
  business: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  marketing: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </svg>
  ),
  photography: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  'data-science': (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  ),
  music: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  lifestyle: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  ),
  languages: (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
};

const FallbackCategoryIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const formatCount = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : n.toLocaleString();

const StarIcon = (
  <svg fill="currentColor" viewBox="0 0 24 24">
    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
  </svg>
);

const ClockIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const PlayIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const StudentsIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

const LevelIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M3 3h18v18H3z" />
    <line x1="3" y1="9" x2="21" y2="9" />
  </svg>
);

const HeartIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
  </svg>
);

const PlusIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const CheckIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function CoursesPage() {
  const { addToCart, cart, showToast } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState<CategoryId>(
    () => searchParams?.get('cat') ?? 'all'
  );

  // URL → state (back/forward navigation, external links)
  useEffect(() => {
    const fromUrl = searchParams?.get('cat') ?? 'all';
    setCategory(prev => (fromUrl !== prev ? fromUrl : prev));
  }, [searchParams]);

  // state → URL (pill click / programmatic setCategory)
  useEffect(() => {
    const current = searchParams?.get('cat') ?? 'all';
    if (current === category) return;
    const params = new URLSearchParams(searchParams?.toString() ?? '');
    if (category === 'all') params.delete('cat');
    else params.set('cat', category);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [category, searchParams, pathname, router]);

  const [levels, setLevels] = useState<Level[]>([]);
  const [durations, setDurations] = useState<Duration[]>([]);
  const [prices, setPrices] = useState<Price[]>([]);
  const [ratings, setRatings] = useState<string[]>([]);
  const [sort, setSort] = useState('popular');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false); // desktop inline column
  const [mobileDrawer, setMobileDrawer] = useState(false); // mobile slide-in
  const [search, setSearch] = useState('');
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [apiCategories, setApiCategories] = useState<Category[]>([]);
  const [apiCourses, setApiCourses] = useState<ApiCourse[]>([]);
  const [totalCourses, setTotalCourses] = useState<number | null>(null);

  useEffect(() => {
    fetchCategories()
      .then(setApiCategories)
      .catch(err => console.error('[CoursesPage] Failed to load categories', err));
  }, []);

  useEffect(() => {
    let cancelled = false;
    const handle = (res: { data?: ApiCourse[]; meta?: { total?: number } }) => {
      if (cancelled) return;
      setApiCourses(res.data ?? []);
      setTotalCourses(res.meta?.total ?? res.data?.length ?? 0);
    };
    const fail = (err: unknown) =>
      !cancelled && console.error('[CoursesPage] Failed to load courses', err);

    if (category === 'all') {
      fetchCourses().then(handle).catch(fail);
    } else {
      const cat = apiCategories.find(c => c.slug === category);
      if (!cat) {
        // Categories haven't loaded yet — this effect will re-run once they do.
        return;
      }
      fetchCoursesByCategory(cat.id).then(handle).catch(fail);
    }

    return () => {
      cancelled = true;
    };
  }, [category, apiCategories]);

  const COURSES: Course[] = useMemo(
    () => apiCourses.map(mapApiCourse),
    [apiCourses]
  );

  const CATEGORIES: CategoryDef[] = useMemo(() => {
    const top = apiCategories
      .filter(c => c.parent_id === null)
      .sort((a, b) => b.published_course_count - a.published_course_count);
    const totalCount = top.reduce((sum, c) => sum + c.published_course_count, 0);
    return [
      { id: 'all', label: 'All', count: totalCount > 0 ? formatCount(totalCount) : 'All' },
      ...top.map<CategoryDef>(c => ({
        id: c.slug,
        label: c.name,
        count: formatCount(c.published_course_count),
        icon: CategoryIcon[c.slug] ?? FallbackCategoryIcon,
      })),
    ];
  }, [apiCategories]);

  const CATEGORY_LABEL: Record<string, string> = useMemo(
    () => CATEGORIES.reduce<Record<string, string>>((acc, c) => {
      acc[c.id] = c.label;
      return acc;
    }, {}),
    [CATEGORIES]
  );

  const cartIds = useMemo(() => new Set(cart.map(c => c.id)), [cart]);

  const filtered = useMemo(() => {
    return COURSES.filter(c => {
      if (category !== 'all' && c.category && c.category !== category) return false;
      if (levels.length && !levels.includes(c.level)) return false;
      if (durations.length && c.duration && !durations.includes(c.duration)) return false;
      if (prices.length && !prices.includes(c.priceRange)) return false;
      if (ratings.length) {
        const ok = ratings.some(r => c.rating >= parseFloat(r));
        if (!ok) return false;
      }
      return true;
    });
  }, [COURSES, category, levels, durations, prices, ratings]);

  const activeFilterCount =
    levels.length + durations.length + prices.length + ratings.length;

  function toggle<T extends string>(arr: T[], setter: (v: T[]) => void, value: T) {
    setter(arr.includes(value) ? arr.filter(x => x !== value) : [...arr, value]);
  }

  function clearAll() {
    setLevels([]);
    setDurations([]);
    setPrices([]);
    setRatings([]);
  }

  function handleAdd(c: Course) {
    if (cartIds.has(c.id)) {
      showToast('Already in cart');
      return;
    }
    const item: CartItem = {
      id: c.id,
      title: c.title,
      instr: c.instructor.split(' · ')[0].replace(/^By\s+/, ''),
      price: c.price,
      oldPrice: c.oldPrice,
      thumbCls: c.thumbCls,
      icon: c.icon,
    };
    addToCart(item);
    showToast('Added to cart');
  }

  function toggleWishlist(id: string) {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast('Removed from wishlist');
      } else {
        next.add(id);
        showToast('Added to wishlist');
      }
      return next;
    });
  }

  function handleSearch() {
    if (!search.trim()) return;
    showToast(`Searching: "${search.trim()}"`);
  }

  function handleSortChange(value: string) {
    setSort(value);
    const label = SORT_LABELS[value] ?? value;
    showToast('Sorting by: ' + label);
  }

  function openFilters() {
    if (typeof window !== 'undefined' && window.innerWidth <= 850) {
      setMobileDrawer(true);
    } else {
      setSidebarOpen(o => !o);
    }
  }

  // Lock body scroll when mobile drawer open
  useEffect(() => {
    if (mobileDrawer) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileDrawer]);

  function priceLabel(value: Price): string {
    if (value === 'free') return 'Free';
    if (value === '0-50') return 'Under $50';
    return '$50–$100';
  }

  function durationLabel(value: Duration): string {
    if (value === '0-3') return '0–3h';
    if (value === '3-10') return '3–10h';
    if (value === '10-30') return '10–30h';
    return '30+ hrs';
  }

  function tagBadge(tag?: Course['tag']) {
    if (!tag) return null;
    if (tag === 'BESTSELLER') return <span className="course-tag bestseller">BESTSELLER</span>;
    if (tag === 'STAR_BESTSELLER')
      return (
        <span className="course-tag bestseller">
          <span className="tag-icon">{StarIcon}</span> BESTSELLER
        </span>
      );
    if (tag === 'NEW') return <span className="course-tag new">NEW</span>;
    if (tag === 'FREE')
      return <span className="course-tag" style={{ background: 'var(--success)', boxShadow: '0 2px 0 #047857' }}>FREE</span>;
    return null;
  }

  return (
    <>
      {/* HERO */}
      <section className="courses-hero">
        <div className="container">
          <nav className="crumb">
            <Link href="/">Home</Link>
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span className="here">Courses</span>
          </nav>
          <div className="hero-grid">
            <div>
              <span className="hero-eyebrow">
                <span className="pulse" />
                12,453 courses · 280K+ learners
              </span>
              <h1>
                Find your <em>next favorite</em> course.
              </h1>
              <p className="lede">
                Browse 12,000+ courses across design, development, business, marketing, photography, and more — all from working creators teaching the craft they earn from every day.
              </p>
              <div className="hero-search">
                <svg className="hero-search-icon" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  placeholder="Search courses, instructors, skills…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                />
                <button onClick={handleSearch}>
                  <span>Search</span>
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
              <div className="hero-popular">
                <strong>Popular:</strong>
                {['Brand Identity', 'React', 'UX Research', 'Python', 'Logo Design'].map(p => (
                  <a
                    key={p}
                    href="#"
                    className="popular-link"
                    onClick={e => {
                      e.preventDefault();
                      setSearch(p);
                      showToast(`Searching: "${p}"`);
                    }}
                  >
                    {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-stats-grid">
              <div className="hero-stat-tile t-1">
                <span className="icon">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </span>
                <div className="num">12K+</div>
                <div className="lbl">Total courses</div>
              </div>
              <div className="hero-stat-tile t-2">
                <span className="icon">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
                  </svg>
                </span>
                <div className="num">4.8</div>
                <div className="lbl">Avg rating</div>
              </div>
              <div className="hero-stat-tile t-3">
                <span className="icon">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div className="num">96%</div>
                <div className="lbl">Completion rate</div>
              </div>
              <div className="hero-stat-tile t-4">
                <span className="icon">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="6" />
                    <polyline points="9 14 9 22 12 19 15 22 15 14" />
                  </svg>
                </span>
                <div className="num">218K</div>
                <div className="lbl">Certificates issued</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY PILLS */}
      <div className="cat-rail-wrap">
        <div className="container">
          <div className="cat-rail">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`cat-pill${category === cat.id ? ' active' : ''}`}
                onClick={() => setCategory(cat.id)}
                type="button"
              >
                {cat.icon && <span className="pill-icon">{cat.icon}</span>}
                <span>{cat.label}</span>
                <span className="pill-count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="toolbar-wrap">
        <div className="container">
          <div className="toolbar">
            <div className="toolbar-results">
              Showing <strong>{filtered.length}</strong> <span className="total">of {totalCourses ?? COURSES.length} courses</span>
            </div>
            <div className="toolbar-spacer" />
            <button
              className={`filter-toggle-btn${sidebarOpen || mobileDrawer ? ' active' : ''}`}
              type="button"
              onClick={openFilters}
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="14" y2="12" />
                <line x1="4" y1="18" x2="10" y2="18" />
              </svg>
              <span>Filters</span>
              {activeFilterCount > 0 && <span className="badge">{activeFilterCount}</span>}
            </button>
            <select
              className="sort-select"
              aria-label="Sort courses"
              value={sort}
              onChange={e => handleSortChange(e.target.value)}
            >
              <option value="popular">Most popular</option>
              <option value="newest">Newest</option>
              <option value="rating">Highest rated</option>
              <option value="price-low">Price: low → high</option>
              <option value="price-high">Price: high → low</option>
            </select>
            <div className="view-toggle">
              <button
                className={`view-btn${view === 'grid' ? ' active' : ''}`}
                aria-label="Grid view"
                onClick={() => setView('grid')}
                type="button"
              >
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </button>
              <button
                className={`view-btn${view === 'list' ? ' active' : ''}`}
                aria-label="List view"
                onClick={() => setView('list')}
                type="button"
              >
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <main className="catalog">
        <div className="container">
          <div className={`courses-layout${sidebarOpen ? ' with-sidebar' : ''}`}>
            <aside
              className={`filter-sidebar${mobileDrawer ? ' mobile-open' : ''}`}
              aria-label="Filters"
            >
              <div className="sidebar-head">
                <h3>Filters</h3>
                <button className="reset-link" type="button" onClick={clearAll}>Clear all</button>
              </div>

              <div className="filter-group">
                <div className="filter-label">Level</div>
                {(['beginner', 'intermediate', 'advanced'] as Level[]).map(lv => (
                  <label key={lv} className="filter-option">
                    <input
                      type="checkbox"
                      checked={levels.includes(lv)}
                      onChange={() => toggle(levels, setLevels, lv)}
                    />
                    {lv[0].toUpperCase() + lv.slice(1)}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <div className="filter-label">Duration</div>
                {(['0-3', '3-10', '10-30', '30+'] as Duration[]).map(d => (
                  <label key={d} className="filter-option">
                    <input
                      type="checkbox"
                      checked={durations.includes(d)}
                      onChange={() => toggle(durations, setDurations, d)}
                    />
                    {d === '30+' ? '30+ hours' : d.replace('-', '–') + ' hours'}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <div className="filter-label">Price</div>
                {(['free', '0-50', '50-100'] as Price[]).map(p => (
                  <label key={p} className="filter-option">
                    <input
                      type="checkbox"
                      checked={prices.includes(p)}
                      onChange={() => toggle(prices, setPrices, p)}
                    />
                    {priceLabel(p)}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <div className="filter-label">Rating</div>
                {['4.5', '4.0'].map(r => (
                  <label key={r} className="filter-option">
                    <input
                      type="checkbox"
                      checked={ratings.includes(r)}
                      onChange={() => toggle(ratings, setRatings, r)}
                    />
                    <span className="filter-stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} fill="currentColor" viewBox="0 0 24 24" width="11" height="11">
                          <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
                        </svg>
                      ))}
                    </span>
                    {r} &amp; up
                  </label>
                ))}
              </div>
            </aside>

            <div>
              {(category !== 'all' || activeFilterCount > 0) && (
                <div className="active-filters">
                  {category !== 'all' && (
                    <span className="active-filter">
                      {CATEGORY_LABEL[category]}
                      <button
                        aria-label={`Remove ${CATEGORY_LABEL[category]}`}
                        onClick={() => setCategory('all')}
                      >
                        <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  )}
                  {levels.map(lv => (
                    <span key={lv} className="active-filter">
                      {lv[0].toUpperCase() + lv.slice(1)}
                      <button aria-label={`Remove ${lv}`} onClick={() => toggle(levels, setLevels, lv)}>
                        <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  ))}
                  {durations.map(d => (
                    <span key={d} className="active-filter">
                      {durationLabel(d)}
                      <button aria-label={`Remove ${d}`} onClick={() => toggle(durations, setDurations, d)}>
                        <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  ))}
                  {prices.map(p => (
                    <span key={p} className="active-filter">
                      {priceLabel(p)}
                      <button aria-label={`Remove ${p}`} onClick={() => toggle(prices, setPrices, p)}>
                        <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  ))}
                  {ratings.map(r => (
                    <span key={r} className="active-filter">
                      {r}+
                      <button aria-label={`Remove rating ${r}`} onClick={() => toggle(ratings, setRatings, r)}>
                        <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className={`course-grid${view === 'list' ? ' list-view' : ''}`}>
                {filtered.map(c => {
                  const inCart = cartIds.has(c.id);
                  return (
                    <Link
                      key={c.id}
                      href={`/courses/${c.id}`}
                      className={`course-card${c.featured ? ' featured' : ''}`}
                    >
                      <div
                        className={`course-thumb ${c.thumbCls}`}
                        style={{ position: 'relative', overflow: 'hidden' }}
                      >
                        {c.thumbnailUrl ? (
                          <img
                            src={c.thumbnailUrl}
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
                          c.icon
                        )}
                        {tagBadge(c.tag)}
                        <span className="course-rating">
                          {StarIcon}
                          {c.rating}
                        </span>
                        <button
                          className={`course-wishlist${wishlist.has(c.id) ? ' active' : ''}`}
                          aria-label="Add to wishlist"
                          onClick={e => { e.preventDefault(); e.stopPropagation(); toggleWishlist(c.id); }}
                          type="button"
                        >
                          {HeartIcon}
                        </button>
                      </div>
                      <div className="course-body">
                        <div className="course-cat-line">{c.catLine}</div>
                        <h3>{c.title}</h3>
                        <div className="course-by">By {c.instructor}</div>
                        {c.summary && <p className="course-summary">{c.summary}</p>}
                        <div className="course-meta-row">
                          {c.durationLabel && <span>{ClockIcon} {c.durationLabel}</span>}
                          {c.lessons !== undefined && (
                            <span>{PlayIcon} {c.featured ? `${c.lessons} lessons` : c.lessons}</span>
                          )}
                          {c.reviewsCount !== undefined && (
                            <span>{PlayIcon} {c.reviewsCount} reviews</span>
                          )}
                          <span>{StudentsIcon} {c.studentsLabel}</span>
                          {c.featured && c.levelLabel && (
                            <span>{LevelIcon} {c.levelLabel}</span>
                          )}
                        </div>
                        <div className="course-foot">
                          <div>
                            <span className="price-now">{c.price === 0 ? 'Free' : `$${c.price}`}</span>
                            {c.oldPrice && <span className="price-was">${c.oldPrice}</span>}
                          </div>
                          <button
                            className="add-btn"
                            aria-label="Add to cart"
                            onClick={e => { e.preventDefault(); e.stopPropagation(); handleAdd(c); }}
                            disabled={inCart}
                          >
                            {inCart ? CheckIcon : PlusIcon}
                          </button>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Pagination */}
              <div className="pagination">
                <button className="page-btn" disabled>
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  Previous
                </button>
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn">3</button>
                <button className="page-btn">4</button>
                <span className="page-ellipsis">…</span>
                <button className="page-btn">42</button>
                <button className="page-btn">
                  Next
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile drawer backdrop */}
      <div
        className={`drawer-backdrop${mobileDrawer ? ' open' : ''}`}
        onClick={() => setMobileDrawer(false)}
      />

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-row">
            <div className="trust-item">
              <span className="icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4" />
                  <path d="M21 12c0 4.97-4.03 9-9 9-4.97 0-9-4.03-9-9 0-4.97 4.03-9 9-9 1.5 0 2.91.37 4.15 1.02" />
                </svg>
              </span>
              <div>
                <strong>30-day refund</strong>No questions asked
              </div>
            </div>
            <div className="trust-item">
              <span className="icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="6" />
                  <polyline points="9 14 9 22 12 19 15 22 15 14" />
                </svg>
              </span>
              <div>
                <strong>Verified certificates</strong>Shareable on LinkedIn
              </div>
            </div>
            <div className="trust-item">
              <span className="icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
                </svg>
              </span>
              <div>
                <strong>Lifetime access</strong>Watch on any device
              </div>
            </div>
            <div className="trust-item">
              <span className="icon">
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <div>
                <strong>Secured by Stripe</strong>SSL encrypted checkout
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <div className="container">
        <div className="cta-banner">
          <div className="cta-banner-text">
            <span className="cta-banner-eyebrow">
              <span className="eyebrow-icon">{StarIcon}</span> For instructors
            </span>
            <h3>
              Got something <em>worth teaching?</em>
            </h3>
            <p>
              Join 4,200+ instructors earning on Learntome. Build your course in our studio, set your price, keep 85% — paid daily via Stripe.
            </p>
          </div>
          <Link href="/instructor" className="cta-banner-btn">
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            Become an instructor
          </Link>
        </div>
      </div>
    </>
  );
}

const SORT_LABELS: Record<string, string> = {
  popular: 'Most popular',
  newest: 'Newest',
  rating: 'Highest rated',
  'price-low': 'Price: low → high',
  'price-high': 'Price: high → low',
};
