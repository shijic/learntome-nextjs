import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo inverted />
            <p>The modern learning marketplace. Take or teach world-class courses. Powered by Stripe for secure payments and instant payouts.</p>
            <div className="social-row-foot">
              <Link href="#" className="social-btn" aria-label="Facebook">
                <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5H15c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z"/>
                </svg>
              </Link>
              <Link href="#" className="social-btn" aria-label="Twitter">
                <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </Link>
              <Link href="#" className="social-btn" aria-label="Instagram">
                <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2z"/>
                </svg>
              </Link>
            </div>
          </div>

          <div className="footer-col">
            <h5>Learn</h5>
            <Link href="/courses">All Courses</Link>
            <Link href="#">Categories</Link>
            <Link href="#">Free Lessons</Link>
            <Link href="#">Bundles</Link>
          </div>

          <div className="footer-col">
            <h5>Teach</h5>
            <Link href="/instructor">Become Instructor</Link>
            <Link href="#">Resources</Link>
            <Link href="#">Stripe Payouts</Link>
          </div>

          <div className="footer-col">
            <h5>Company</h5>
            <Link href="#about">About</Link>
            <Link href="#">Careers</Link>
            <Link href="#">Contact</Link>
          </div>

          <div className="footer-col footer-newsletter">
            <h5>Stay Updated</h5>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginBottom: '14px' }}>
              Weekly course drops &amp; learning tips.
            </p>
            <input type="email" placeholder="your@email.com" />
            <button>Subscribe</button>
          </div>
        </div>

        <div className="footer-bar">
          <div>© 2026 Learntome. All rights reserved.</div>
          <div>
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
