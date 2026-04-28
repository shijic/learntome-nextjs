import Link from 'next/link';
import { fetchCategories, type Category } from '@/lib/api';
import type { ReactElement } from 'react';

const ArrowIcon = () => (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
  </svg>
);

const DesignIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/>
    <circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);

const DevIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
);

const BusinessIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <line x1="12" y1="20" x2="12" y2="10"/>
    <line x1="18" y1="20" x2="18" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="16"/>
  </svg>
);

const MarketingIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>
  </svg>
);

const PhotoIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

const DataIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5v6c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
    <path d="M3 11v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6"/>
  </svg>
);

const FolderIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
);

const ICON_BY_SLUG: Record<string, ReactElement> = {
  design: DesignIcon,
  'web-development': DevIcon,
  development: DevIcon,
  frontend: DevIcon,
  backend: DevIcon,
  business: BusinessIcon,
  marketing: MarketingIcon,
  photography: PhotoIcon,
  'photo-video': PhotoIcon,
  'data-science': DataIcon,
};

const iconFor = (slug: string) => ICON_BY_SLUG[slug] ?? FolderIcon;

const TILE_CLS = ['cat-tile-1', 'cat-tile-2', 'cat-tile-3', 'cat-tile-4', 'cat-tile-1'];

const formatCount = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : n.toLocaleString();

export default async function Categories() {
  let categories: Category[] = [];
  try {
    categories = await fetchCategories();
  } catch (err) {
    console.error('[Categories] Failed to load categories', err);
  }

  // Top-level only (parent_id === null), sorted by published count desc
  const topLevel = categories
    .filter(c => c.parent_id === null)
    .sort((a, b) => b.published_course_count - a.published_course_count);

  const featured = topLevel[0];
  const rest = topLevel.slice(1, 6);

  return (
    <section className="block">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="12" height="12">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            Categories
          </span>
          <h2>Pick a path. Or wander a few <em>before you do.</em></h2>
          <p>From design fundamentals to data engineering — every category has top-rated instructors and real projects.</p>
        </div>
        <div className="cat-mosaic">
          {featured && (
            <Link className="cat-tile cat-tile-featured" href={`/courses?cat=${featured.slug}`}>
              <span className="cat-tile-featured-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <svg fill="currentColor" viewBox="0 0 24 24" width="10" height="10">
                  <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/>
                </svg>
                MOST POPULAR
              </span>
              <div className="cat-tile-overlay"></div>
              <div className="cat-tile-arrow"><ArrowIcon /></div>
              <div className="cat-tile-content">
                <span className="cat-tile-icon">{iconFor(featured.slug)}</span>
                <h3>{featured.name}</h3>
                <div className="meta">{formatCount(featured.published_course_count)} courses</div>
              </div>
            </Link>
          )}

          {rest.map((cat, i) => (
            <Link
              key={cat.id}
              className={`cat-tile ${TILE_CLS[i] ?? 'cat-tile-1'}`}
              href={`/courses?cat=${cat.slug}`}
            >
              <div className="cat-tile-overlay"></div>
              <div className="cat-tile-arrow"><ArrowIcon /></div>
              <div className="cat-tile-content">
                <span className="cat-tile-icon">{iconFor(cat.slug)}</span>
                <h3>{cat.name}</h3>
                <div className="meta">{formatCount(cat.published_course_count)} courses</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
