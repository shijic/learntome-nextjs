'use client';

import { useState, useEffect, useRef, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

type TabId = 'courses' | 'invoices' | 'certificates' | 'points' | 'settings';
type CourseStatus = 'in-progress' | 'completed' | 'not-started';
type CourseFilter = 'all' | CourseStatus;

interface MyCourse {
  id: string;
  title: string;
  by: string;
  thumbCls: string;
  icon: string;
  hours: string;
  lessons: number;
  completedLessons: number;
  pct: number;
  status: CourseStatus;
}

const MY_COURSES: MyCourse[] = [
  { id: 'mcBR', title: 'Brand Identity Design: From Strategy to Style Guide', by: 'Maya Chen', thumbCls: 'thumb-2', icon: 'BR', hours: '18.5h', lessons: 64, completedLessons: 40, pct: 62, status: 'in-progress' },
  { id: 'mcRX', title: 'React.js — The Complete Guide', by: 'Julia Lin', thumbCls: 'thumb-3', icon: 'RX', hours: '32h', lessons: 142, completedLessons: 40, pct: 28, status: 'in-progress' },
  { id: 'mcUX', title: 'Complete UI/UX Designer Bootcamp', by: 'Sarah Reynolds', thumbCls: 'thumb-1', icon: 'UX', hours: '42h', lessons: 156, completedLessons: 156, pct: 100, status: 'completed' },
  { id: 'mcPY', title: 'Python for Data Science Masterclass', by: 'Marcus Webb', thumbCls: 'thumb-4', icon: 'PY', hours: '28h', lessons: 98, completedLessons: 98, pct: 100, status: 'completed' },
  { id: 'mcLG', title: 'Logo Design Masterclass: Sketch to Vector', by: 'James Park', thumbCls: 'thumb-5', icon: 'LG', hours: '14h', lessons: 52, completedLessons: 52, pct: 100, status: 'completed' },
  { id: 'mcTY', title: 'Typography for Designers: Pairing & Hierarchy', by: 'Elena Rodriguez', thumbCls: 'thumb-6', icon: 'TY', hours: '12h', lessons: 48, completedLessons: 0, pct: 0, status: 'not-started' },
];

interface Invoice {
  id: string;
  date: string;
  description: string;
  method: string;
  status: 'paid' | 'refunded' | 'failed';
  amount: string;
}

const INVOICES: Invoice[] = [
  { id: 'INV-2026-1042', date: 'Apr 21, 2026', description: 'Brand Identity Design (Maya Chen)', method: 'Visa •••• 4242', status: 'paid', amount: '$96.12' },
  { id: 'INV-2026-0987', date: 'Mar 14, 2026', description: 'React.js — Complete Guide (Julia Lin)', method: 'Visa •••• 4242', status: 'paid', amount: '$58.32' },
  { id: 'INV-2026-0721', date: 'Feb 02, 2026', description: 'Typography for Designers (Elena Rodriguez)', method: 'Mastercard •••• 8881', status: 'paid', amount: '$63.72' },
  { id: 'INV-2025-9802', date: 'Dec 18, 2025', description: 'Logo Design Masterclass (James Park)', method: 'Visa •••• 4242', status: 'paid', amount: '$79.92' },
  { id: 'INV-2025-8814', date: 'Oct 27, 2025', description: 'Python for Data Science (Marcus Webb)', method: 'PayPal', status: 'paid', amount: '$108.00' },
  { id: 'INV-2025-7556', date: 'Sep 11, 2025', description: 'UI/UX Designer Bootcamp (Sarah Reynolds)', method: 'Visa •••• 4242', status: 'refunded', amount: '$129.60' },
];

interface Cert {
  title: string;
  issuedDate: string;
  certId: string;
}

const CERTS: Cert[] = [
  { title: 'Complete UI/UX Designer Bootcamp', issuedDate: 'Sept 14, 2025', certId: 'CERT-UX-2025-3812' },
  { title: 'Python for Data Science Masterclass', issuedDate: 'Nov 02, 2025', certId: 'CERT-PY-2025-4127' },
  { title: 'Logo Design Masterclass: Sketch to Vector', issuedDate: 'Jan 06, 2026', certId: 'CERT-LG-2026-0489' },
];

interface PointsEvent {
  iconCls: 'cert' | 'streak' | 'review' | '';
  icon: ReactNode;
  title: string;
  when: string;
  amount: string;
}

const CertSvg = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <circle cx="12" cy="8" r="6" />
    <polyline points="9 14 9 22 12 19 15 22 15 14" />
  </svg>
);

const PlaySvg = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const StarSvg = (
  <svg fill="currentColor" viewBox="0 0 24 24">
    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
  </svg>
);

const ClockSvg = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CheckSvg = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const DownloadSvg = (
  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const POINTS_EVENTS: PointsEvent[] = [
  { iconCls: 'cert', icon: CertSvg, title: 'Earned certificate — Logo Design Masterclass', when: 'Jan 06, 2026 · 2 days ago', amount: '+500' },
  {
    iconCls: 'streak',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
    title: '14-day learning streak bonus',
    when: 'Jan 04, 2026',
    amount: '+140',
  },
  { iconCls: '', icon: PlaySvg, title: 'Completed 10 lessons — Brand Identity Design', when: 'Dec 22, 2025', amount: '+200' },
  { iconCls: 'review', icon: StarSvg, title: 'Wrote a course review — Python Masterclass', when: 'Nov 18, 2025', amount: '+50' },
  { iconCls: 'cert', icon: CertSvg, title: 'Earned certificate — Python for Data Science', when: 'Nov 02, 2025', amount: '+500' },
  {
    iconCls: '',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'Welcome bonus — first course enrolled',
    when: 'Sep 11, 2025',
    amount: '+100',
  },
];

const TAB_LABELS: Record<TabId, string> = {
  courses: 'My Courses',
  invoices: 'Invoices',
  certificates: 'Certificates',
  points: 'Points & Rewards',
  settings: 'Settings',
};

interface SideNavItem {
  id: TabId;
  label: string;
  badge?: string;
  icon: ReactNode;
}

const SIDE_NAV: SideNavItem[] = [
  {
    id: 'courses',
    label: 'My Courses',
    badge: '5',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    id: 'invoices',
    label: 'Invoices',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    id: 'certificates',
    label: 'Certificates',
    badge: '3',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="6" />
        <polyline points="9 14 9 22 12 19 15 22 15 14" />
      </svg>
    ),
  },
  {
    id: 'points',
    label: 'Points & Rewards',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export default function MyAccount() {
  const router = useRouter();
  const { user, signOut, showToast } = useApp();

  const displayName = user?.name ?? 'Jane Doe';
  const displayEmail = user?.email ?? 'jane.doe@example.com';
  const firstName = displayName.split(' ')[0];
  const initials = displayName.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const [tab, setTab] = useState<TabId>('courses');
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [firstNameInput, setFirstNameInput] = useState('Jane');
  const [lastNameInput, setLastNameInput] = useState('Doe');
  const [emailInput, setEmailInput] = useState('jane.doe@example.com');

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const main = document.querySelector('.account-main') as HTMLElement | null;
    if (main) window.scrollTo({ top: main.offsetTop - 80, behavior: 'smooth' });
  }, [tab]);

  // Lock body scroll when mobile drawer open
  useEffect(() => {
    if (drawerOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  function selectTab(id: TabId) {
    setTab(id);
    setDrawerOpen(false);
  }

  function handleSignOut() {
    signOut();
    showToast('Signed out');
    setTimeout(() => router.push('/'), 600);
  }

  const filteredCourses = MY_COURSES.filter(c => courseFilter === 'all' || c.status === courseFilter);

  return (
    <>
      {/* HERO */}
      <section className="account-hero">
        <div className="container hero-inner">
          <div className="hero-avatar">{initials}</div>
          <div className="hero-text">
            <span className="hero-greeting">
              {StarSvg}
              Welcome back
            </span>
            <h1>
              Hi <em>{firstName}</em> — keep going.
            </h1>
            <p>
              You&rsquo;ve completed <strong>3 courses</strong> and you&rsquo;re <strong>62%</strong> through Brand Identity Design. Two more lessons until your next certificate.
            </p>
          </div>
          <Link href="/courses" className="hero-cta">
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Browse new courses
          </Link>
        </div>
      </section>

      {/* MAIN */}
      <main className="account-main">
        <div className="container">
          {/* Mobile section trigger */}
          <button className="mobile-section-bar" onClick={() => setDrawerOpen(true)}>
            <span>{TAB_LABELS[tab]}</span>
            <span className="open-icon">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </span>
          </button>

          <div className="layout">
            {/* SIDEBAR */}
            <aside className={`sidebar${drawerOpen ? ' open' : ''}`}>
              <div className="side-head">
                <h3>{displayName}</h3>
                <div className="email-line">{displayEmail}</div>
              </div>
              <nav className="side-nav">
                {SIDE_NAV.map(item => (
                  <button
                    key={item.id}
                    className={`side-nav-item${tab === item.id ? ' active' : ''}`}
                    onClick={() => selectTab(item.id)}
                  >
                    <span className="side-icon">{item.icon}</span>
                    <span className="label">{item.label}</span>
                    {item.badge && <span className="badge">{item.badge}</span>}
                  </button>
                ))}
              </nav>
              <div className="side-foot">
                <button onClick={handleSignOut}>
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                  </svg>
                  Sign Out
                </button>
              </div>
            </aside>

            <div
              className={`drawer-backdrop${drawerOpen ? ' open' : ''}`}
              onClick={() => setDrawerOpen(false)}
            />

            {/* CONTENT */}
            <div className="content">
              {/* Stats row */}
              <div className="stats-row">
                <div className="stat-card stat-1">
                  <div className="stat-icon">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  </div>
                  <div className="stat-value">5</div>
                  <div className="stat-label">Total courses</div>
                  <div className="stat-trend">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="17 11 12 6 7 11" />
                      <polyline points="17 18 12 13 7 18" />
                    </svg>
                    2 added this month
                  </div>
                </div>
                <div className="stat-card stat-2">
                  <div className="stat-icon">{CheckSvg}</div>
                  <div className="stat-value">3</div>
                  <div className="stat-label">Completed</div>
                  <div className="stat-trend">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="17 11 12 6 7 11" />
                      <polyline points="17 18 12 13 7 18" />
                    </svg>
                    1 last week
                  </div>
                </div>
                <div className="stat-card stat-3">
                  <div className="stat-icon">{CertSvg}</div>
                  <div className="stat-value">3</div>
                  <div className="stat-label">Certificates</div>
                  <div className="stat-trend flat">Same as last month</div>
                </div>
                <div className="stat-card stat-4">
                  <div className="stat-icon">{StarSvg}</div>
                  <div className="stat-value">2,840</div>
                  <div className="stat-label">Points earned</div>
                  <div className="stat-trend">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="17 11 12 6 7 11" />
                      <polyline points="17 18 12 13 7 18" />
                    </svg>
                    +320 this month
                  </div>
                </div>
              </div>

              {/* TAB: COURSES */}
              {tab === 'courses' && (
                <div className="tab-content active">
                  <div className="panel">
                    <div className="panel-head">
                      <h2>
                        My Courses <span className="count-pill">5 enrolled</span>
                      </h2>
                      <div className="panel-actions">
                        {(['all', 'in-progress', 'completed', 'not-started'] as CourseFilter[]).map(f => (
                          <button
                            key={f}
                            className={`filter-chip${courseFilter === f ? ' active' : ''}`}
                            onClick={() => setCourseFilter(f)}
                          >
                            {f === 'all' ? 'All' : f === 'in-progress' ? 'In progress' : f === 'completed' ? 'Completed' : 'Not started'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="panel-body">
                      {filteredCourses.map(c => (
                        <div key={c.id} className="course-row">
                          <div className={`course-thumb ${c.thumbCls}`}>{c.icon}</div>
                          <div className="course-info">
                            <h4>{c.title}</h4>
                            <div className="by">By {c.by}</div>
                            <div className="course-meta-row">
                              <span>{ClockSvg} {c.hours}</span>
                              <span>{PlaySvg} {c.lessons} lessons</span>
                              <span className={`course-status ${c.status}`}>
                                <span className="status-dot" />
                                {c.status === 'in-progress' ? 'In progress' : c.status === 'completed' ? 'Completed' : 'Not started'}
                              </span>
                            </div>
                          </div>
                          <div className="progress-block">
                            <div className="progress-bar">
                              <div className={`progress-fill${c.status === 'completed' ? ' complete' : ''}`} style={{ width: `${c.pct}%` }} />
                            </div>
                            <div className="progress-meta">
                              <span>
                                {c.status === 'completed'
                                  ? `${c.lessons} of ${c.lessons}`
                                  : c.status === 'not-started'
                                    ? `0 of ${c.lessons}`
                                    : `Lesson ${c.completedLessons} of ${c.lessons}`}
                              </span>
                              <span className="pct">{c.pct}%</span>
                            </div>
                          </div>
                          {c.status === 'completed' ? (
                            <a
                              href="#"
                              className="row-action-btn outline"
                              onClick={e => { e.preventDefault(); showToast('Certificate ready to download'); }}
                            >
                              {CertSvg}
                              Certificate
                            </a>
                          ) : (
                            <Link href="/courses/brand-identity" className="row-action-btn">
                              {PlaySvg}
                              {c.status === 'not-started' ? 'Start' : 'Continue'}
                            </Link>
                          )}
                        </div>
                      ))}
                      {filteredCourses.length === 0 && (
                        <div className="empty-state">
                          <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                          </svg>
                          <h4>No courses match this filter</h4>
                          <p>Try a different status or browse new courses.</p>
                          <Link href="/courses" className="row-action-btn">Browse courses</Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: INVOICES */}
              {tab === 'invoices' && (
                <div className="tab-content active">
                  <div className="panel">
                    <div className="panel-head">
                      <h2>
                        Invoices &amp; Receipts <span className="count-pill">{INVOICES.length} records</span>
                      </h2>
                      <div className="panel-actions">
                        <span className="invoice-stripe-line">
                          Powered by <strong>Stripe</strong>
                        </span>
                      </div>
                    </div>
                    <div className="panel-body" style={{ padding: 0, overflowX: 'auto' }}>
                      <table className="invoice-table">
                        <thead>
                          <tr>
                            <th>Invoice</th>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Method</th>
                            <th>Status</th>
                            <th>Amount</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {INVOICES.map(inv => (
                            <tr key={inv.id}>
                              <td><span className="invoice-id">{inv.id}</span></td>
                              <td>{inv.date}</td>
                              <td>{inv.description}</td>
                              <td>{inv.method}</td>
                              <td>
                                <span className={`pay-status ${inv.status}`}>
                                  {inv.status === 'paid' && (
                                    <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                      <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                  )}
                                  {inv.status === 'paid' ? 'Paid' : inv.status === 'refunded' ? 'Refunded' : 'Failed'}
                                </span>
                              </td>
                              <td className="invoice-amount">{inv.amount}</td>
                              <td className="invoice-actions">
                                <a
                                  href="#"
                                  className="invoice-action"
                                  onClick={e => { e.preventDefault(); showToast(`Downloading ${inv.id}.pdf`); }}
                                >
                                  {DownloadSvg} PDF
                                </a>
                                <a
                                  href="#"
                                  className="invoice-action"
                                  onClick={e => { e.preventDefault(); showToast('Viewing invoice'); }}
                                >
                                  View
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: CERTIFICATES */}
              {tab === 'certificates' && (
                <div className="tab-content active">
                  <div className="panel">
                    <div className="panel-head">
                      <h2>
                        Certificates <span className="count-pill">{CERTS.length} earned</span>
                      </h2>
                      <div className="panel-actions">
                        <button className="filter-chip active">All</button>
                      </div>
                    </div>
                    <div className="panel-body">
                      <div className="cert-grid">
                        {CERTS.map(cert => (
                          <div key={cert.certId} className="cert-card">
                            <span className="cert-ribbon">
                              {StarSvg}
                              Verified
                            </span>
                            <h3>{cert.title}</h3>
                            <div className="cert-meta">
                              Issued <strong>{cert.issuedDate}</strong> · Cert ID <strong>{cert.certId}</strong>
                            </div>
                            <div className="cert-actions">
                              <a
                                href="#"
                                className="row-action-btn"
                                onClick={e => { e.preventDefault(); showToast(`Downloading ${cert.certId}.pdf`); }}
                              >
                                {DownloadSvg}
                                Download PDF
                              </a>
                              <a
                                href="#"
                                className="row-action-btn outline"
                                onClick={e => { e.preventDefault(); showToast('Opening LinkedIn share'); }}
                              >
                                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                                  <rect x="2" y="9" width="4" height="12" />
                                  <circle cx="4" cy="4" r="2" />
                                </svg>
                                Share to LinkedIn
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: POINTS */}
              {tab === 'points' && (
                <div className="tab-content active">
                  <div className="points-card">
                    <div className="label">Total Points Balance</div>
                    <div className="points-value">
                      2,840 <span className="unit">pts</span>
                    </div>
                    <span className="points-tier">
                      {StarSvg}
                      Silver Learner
                    </span>
                    <div className="points-progress-track">
                      <div className="points-progress-fill" />
                    </div>
                    <div className="points-progress-meta">
                      <span><strong>1,160 pts</strong> to Gold</span>
                      <span>4,000 pts</span>
                    </div>
                  </div>

                  <div className="panel">
                    <div className="panel-head">
                      <h2>
                        Points History <span className="count-pill">{POINTS_EVENTS.length} events</span>
                      </h2>
                      <div className="panel-actions">
                        <button className="filter-chip active">All</button>
                        <button className="filter-chip">Earned</button>
                        <button className="filter-chip">Redeemed</button>
                      </div>
                    </div>
                    <div className="panel-body">
                      <div className="points-history">
                        {POINTS_EVENTS.map((e, i) => (
                          <div key={i} className="points-event">
                            <div className={`points-event-icon ${e.iconCls}`}>{e.icon}</div>
                            <div className="points-event-info">
                              <h5>{e.title}</h5>
                              <div className="when">{e.when}</div>
                            </div>
                            <div className="points-event-amount">{e.amount}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: SETTINGS */}
              {tab === 'settings' && (
                <div className="tab-content active">
                  <div className="panel">
                    <div className="panel-head">
                      <h2>Account Settings</h2>
                    </div>
                    <div className="panel-body">
                      <div className="settings-row">
                        <div>
                          <label>First name</label>
                          <input
                            type="text"
                            value={firstNameInput}
                            onChange={e => setFirstNameInput(e.target.value)}
                          />
                        </div>
                        <div>
                          <label>Last name</label>
                          <input
                            type="text"
                            value={lastNameInput}
                            onChange={e => setLastNameInput(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="settings-field">
                        <label>Email</label>
                        <input
                          type="email"
                          value={emailInput}
                          onChange={e => setEmailInput(e.target.value)}
                        />
                      </div>
                      <button
                        className="row-action-btn"
                        style={{ padding: '12px 24px' }}
                        onClick={() => showToast('Account settings saved')}
                      >
                        Save changes
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
