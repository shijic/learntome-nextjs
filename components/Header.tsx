'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useApp } from '@/context/AppContext';

export default function Header() {
  const { cart, user, removeFromCart, signIn, signOut, showToast } = useApp();
  const pathname = usePathname();
  const isCourses = pathname?.startsWith('/courses');
  const isHome = pathname === '/';
  const [cartOpen, setCartOpen] = useState(false);
  const [userDropOpen, setUserDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) setCartOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserDropOpen(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setCartOpen(false); setUserDropOpen(false); }
    }
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('click', handleClick); document.removeEventListener('keydown', handleKey); };
  }, []);

  const subtotal = cart.reduce((sum, c) => sum + c.price, 0);
  const initials = user ? user.name.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase() : '';
  const displayName = user ? user.name.split(' ')[0] + ' ' + (user.name.split(' ')[1]?.[0] || '') + '.' : '';

  function handleSignIn(e: React.MouseEvent) {
    e.preventDefault();
    const name = window.prompt('Demo sign-in — enter your name:', 'Jane Doe');
    if (name && name.trim()) {
      signIn(name.trim());
      showToast('Welcome, ' + name.trim().split(' ')[0]);
    }
  }

  return (
    <>
      <header>
        <div className="nav-wrap">
          <Logo />

          <nav className="menu">
            <Link href="/" className={isHome ? 'active' : ''} data-nav="home">Home</Link>
            <Link href="/#about" data-nav="about">About</Link>
            <Link href="/courses" className={isCourses ? 'active' : ''} data-nav="courses">Courses</Link>
            <Link href="/#instructors" data-nav="instructors">Instructors</Link>
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search">
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-4.3-4.3"/>
              </svg>
            </button>

            <div className="cart-menu" ref={cartRef}>
              <button
                className="icon-btn"
                aria-label="Cart"
                aria-haspopup="true"
                aria-expanded={cartOpen}
                onClick={e => { e.stopPropagation(); setCartOpen(o => !o); }}
              >
                <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M3 3h2l2.4 12.3a2 2 0 0 0 2 1.7h9.7a2 2 0 0 0 2-1.6L23 6H6"/>
                  <circle cx="9" cy="21" r="1.5"/><circle cx="18" cy="21" r="1.5"/>
                </svg>
                <span className="cart-badge" data-count={cart.length} style={cart.length === 0 ? { display: 'none' } : {}}>
                  {cart.length}
                </span>
              </button>

              <div className={`mini-cart${cartOpen ? ' open' : ''}`} role="dialog" aria-label="Mini cart">
                {cart.length === 0 ? (
                  <>
                    <div className="mini-cart-head"><h4>Your cart</h4></div>
                    <div className="mini-cart-empty">
                      <div className="icon">
                        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M3 3h2l2.4 12.3a2 2 0 0 0 2 1.7h9.7a2 2 0 0 0 2-1.6L23 6H6"/>
                          <circle cx="9" cy="21" r="1.5"/><circle cx="18" cy="21" r="1.5"/>
                        </svg>
                      </div>
                      <p>Your cart is empty</p>
                      <div className="sub">Add a course to get started.</div>
                      <Link href="/courses">Browse courses
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                        </svg>
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mini-cart-head">
                      <h4>Your cart</h4>
                      <span className="mini-cart-count">{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
                    </div>
                    <div className="mini-cart-body">
                      {cart.map(c => (
                        <div key={c.id} className="mini-cart-item">
                          <div className={`mini-cart-thumb ${c.thumbCls}`}>{c.icon}</div>
                          <div className="mini-cart-info">
                            <div className="title">{c.title}</div>
                            <div className="by">By {c.instr}</div>
                            <div className="price">
                              ${c.price}
                              {c.oldPrice && <span className="was">${c.oldPrice}</span>}
                            </div>
                          </div>
                          <button
                            className="mini-cart-remove"
                            aria-label={`Remove ${c.title} from cart`}
                            onClick={e => { e.stopPropagation(); removeFromCart(c.id); }}
                          >
                            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mini-cart-foot">
                      <div className="mini-cart-subtotal">
                        <span className="label">Subtotal</span>
                        <span className="total">${subtotal}</span>
                      </div>
                      <div className="mini-cart-actions">
                        <Link href="/checkout" className="btn-view">View cart</Link>
                        <Link href="/checkout" className="btn-checkout">
                          Checkout
                          <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {!user ? (
              <a href="#" className="btn-primary" onClick={handleSignIn}><span>Sign In</span></a>
            ) : (
              <div className="user-menu" ref={userRef}>
                <button
                  className="user-trigger"
                  onClick={e => { e.stopPropagation(); setUserDropOpen(o => !o); }}
                >
                  <span className="user-avatar">{initials}</span>
                  <span className="user-name">{displayName}</span>
                </button>
                <div className={`user-dropdown${userDropOpen ? ' open' : ''}`}>
                  <div className="head">Learning</div>
                  <Link href="/my-account">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                    </svg>
                    My Courses
                  </Link>
                  <Link href="#">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>
                    </svg>
                    Wishlist
                  </Link>
                  <hr />
                  <div className="head">Teach</div>
                  <Link href="/instructor">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/>
                      <rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>
                    </svg>
                    Instructor Dashboard
                  </Link>
                  <Link href="/instructor">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    Create New Course
                  </Link>
                  <Link href="#">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <line x1="12" y1="1" x2="12" y2="23"/>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                    Earnings &amp; Payouts
                  </Link>
                  <hr />
                  <Link href="/my-account">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    Account Settings
                  </Link>
                  <button onClick={() => { signOut(); setUserDropOpen(false); showToast('Signed out'); }}>
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
                    </svg>
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            <button
              className="icon-btn menu-trigger"
              aria-label="Menu"
              onClick={() => setMobileOpen(true)}
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
          <div className="mobile-menu-head">
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '18px' }}>Menu</strong>
            <button className="icon-btn" aria-label="Close" onClick={() => setMobileOpen(false)}>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <Link href="/" className={isHome ? 'active' : ''} onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/#about" onClick={() => setMobileOpen(false)}>About</Link>
          <Link href="/courses" className={isCourses ? 'active' : ''} onClick={() => setMobileOpen(false)}>Courses</Link>
          <Link href="/#instructors" onClick={() => setMobileOpen(false)}>Instructors</Link>
        </div>
      </header>
    </>
  );
}
