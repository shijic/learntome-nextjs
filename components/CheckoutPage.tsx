'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useApp, CartItem } from '@/context/AppContext';
import { LOGO_SRC } from '@/lib/data';

const DEMO_CART: CartItem[] = [
  { id: 'c1', title: 'Complete UI/UX Designer Bootcamp', instr: 'Sarah Reynolds', price: 49, oldPrice: 129, thumbCls: 'thumb-1', icon: 'UX' },
  { id: 'cBR', title: 'Brand Identity Design: Strategy to Style Guide', instr: 'Maya Chen', price: 89, oldPrice: 189, thumbCls: 'thumb-2', icon: 'BR' },
  { id: 'c5', title: 'React.js — The Complete Guide', instr: 'Julia Lin', price: 54, oldPrice: 139, thumbCls: 'thumb-3', icon: 'RX' },
];

type CardBrand = 'visa' | 'mc' | 'amex' | 'disc' | null;

function detectBrand(num: string): CardBrand {
  const digits = num.replace(/\s/g, '');
  if (!digits) return null;
  if (/^4/.test(digits)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'mc';
  if (/^3[47]/.test(digits)) return 'amex';
  if (/^(6011|65|64[4-9])/.test(digits)) return 'disc';
  return null;
}

function formatCardNumber(raw: string) {
  return raw.replace(/\D/g, '').slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

function formatExpiry(raw: string) {
  const v = raw.replace(/\D/g, '').slice(0, 4);
  return v.length >= 3 ? v.slice(0, 2) + ' / ' + v.slice(2) : v;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, user, signIn, signOut, showToast, removeFromCart } = useApp();

  const [hydrated, setHydrated] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [paying, setPaying] = useState(false);
  const cardNameInitialized = useRef(false);

  useEffect(() => { setHydrated(true); }, []);

  useEffect(() => {
    if (user && !cardNameInitialized.current && !cardName) {
      setCardName(user.name);
      cardNameInitialized.current = true;
    }
  }, [user, cardName]);

  const items = hydrated && cart.length > 0 ? cart : DEMO_CART;

  const { subtotal, discount, tax, grandTotal } = useMemo(() => {
    const sub = items.reduce((s, x) => s + x.price, 0);
    const disc = promoApplied ? sub * 0.20 : 0;
    const afterDisc = sub - disc;
    const t = afterDisc * 0.08;
    return { subtotal: sub, discount: disc, tax: t, grandTotal: afterDisc + t };
  }, [items, promoApplied]);

  const brand = detectBrand(cardNumber);

  const formValid = useMemo(() => {
    const num = cardNumber.replace(/\s/g, '');
    const exp = cardExpiry.replace(/\s/g, '');
    return num.length >= 13
      && /^\d{2}\/\d{2}$/.test(exp)
      && cardCvc.length >= 3
      && cardName.trim().length > 1
      && agreeTerms;
  }, [cardNumber, cardExpiry, cardCvc, cardName, agreeTerms]);

  function handleSignIn() {
    const name = window.prompt('Demo sign-in — enter your name:', 'Jane Doe');
    if (name && name.trim()) {
      signIn(name.trim());
      showToast('Welcome, ' + name.trim().split(' ')[0]);
    }
  }

  function handleSwitchAccount() {
    signOut();
    cardNameInitialized.current = false;
    showToast('Signed out');
  }

  function applyPromo() {
    const code = promoCode.trim().toUpperCase();
    if (code === 'BLOOM20') {
      setPromoApplied(true);
      setPromoOpen(false);
      showToast('Promo code applied — 20% off');
    } else {
      showToast('Invalid promo code');
    }
  }

  async function handlePay() {
    if (!formValid || paying) return;
    setPaying(true);
    await new Promise(r => setTimeout(r, 1600));
    items.forEach(x => removeFromCart(x.id));
    router.push('/payment-success');
  }

  const initials = user
    ? user.name.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'JD';

  return (
    <div className="checkout-page">
      <header>
        <div className="header-inner">
          <Link href="/" className="logo">
            <span className="logo-mark">
              <Image
                src={LOGO_SRC}
                alt="Learntome"
                width={42}
                height={42}
                style={{ objectFit: 'contain', padding: '5px' }}
              />
            </span>
            <span>
              <span className="logo-text">Learn<span>tome</span></span>
              <span className="logo-tag">LEARN · TEACH · EARN</span>
            </span>
          </Link>

          <div className="stepper">
            <div className="step done">
              <div className="num">
                <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <span className="label-text">Cart</span>
            </div>
            <div className="step-line done"></div>
            <div className="step active">
              <div className="num">2</div>
              <span className="label-text">Checkout</span>
            </div>
            <div className="step-line"></div>
            <div className="step">
              <div className="num">3</div>
              <span className="label-text">Confirmation</span>
            </div>
          </div>

          <div className="secure-badge">
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span><strong>Secure checkout</strong></span>
          </div>
        </div>
      </header>

      <main className="checkout-main">
        <div className="container">
          <div className="checkout-title">
            <h1>Complete your <em>purchase.</em></h1>
            <p>Review your order and pay securely with Stripe.</p>
          </div>

          <button
            type="button"
            className={`mobile-summary-toggle${mobileSummaryOpen ? ' open' : ''}`}
            onClick={() => setMobileSummaryOpen(o => !o)}
          >
            <span>
              Order summary{' '}
              <span style={{ color: 'var(--gray-400)', fontWeight: 600 }}>
                · {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="total">${grandTotal.toFixed(2)}</span>
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </span>
          </button>

          <div className="checkout-layout">
            <div>
              {hydrated && !user && (
                <div className="signin-prompt">
                  <div className="signin-icon">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <div className="signin-text">
                    <strong>Have an account?</strong>
                    <span>Sign in for faster checkout and to save your purchase history.</span>
                  </div>
                  <button type="button" className="signin-btn" onClick={handleSignIn}>Sign in</button>
                </div>
              )}

              {hydrated && user && (
                <div className="account-card">
                  <div className="account-avatar">{initials}</div>
                  <div className="account-info">
                    <div className="label">Signed in as</div>
                    <div className="name">{user.name}</div>
                    <div className="email">{user.email}</div>
                  </div>
                  <button type="button" className="switch-acc" onClick={handleSwitchAccount}>Switch</button>
                </div>
              )}

              <div className="form-panel">
                <div className="panel-head">
                  <div className="panel-num">1</div>
                  <h2>Payment</h2>
                  <span className="pill-info">
                    <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    SSL encrypted
                  </span>
                </div>
                <div className="panel-body">
                  <div className="field">
                    <label>Card number <span className="req">*</span></label>
                    <div className="card-field">
                      <input
                        type="text"
                        placeholder="1234 1234 1234 1234"
                        autoComplete="cc-number"
                        inputMode="numeric"
                        maxLength={19}
                        value={cardNumber}
                        onChange={e => setCardNumber(formatCardNumber(e.target.value))}
                      />
                      <div className="card-brands">
                        <span className={`card-brand cb-visa${brand && brand !== 'visa' ? ' dim' : ''}`}>VISA</span>
                        <span className={`card-brand cb-mc${brand && brand !== 'mc' ? ' dim' : ''}`}>MC</span>
                        <span className={`card-brand cb-amex${brand && brand !== 'amex' ? ' dim' : ''}`}>AMEX</span>
                        <span className={`card-brand cb-disc${brand && brand !== 'disc' ? ' dim' : ''}`}>DISC</span>
                      </div>
                    </div>
                  </div>

                  <div className="pay-row">
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>Expiry <span className="req">*</span></label>
                      <div className="card-field">
                        <input
                          type="text"
                          placeholder="MM / YY"
                          autoComplete="cc-exp"
                          inputMode="numeric"
                          maxLength={7}
                          value={cardExpiry}
                          onChange={e => setCardExpiry(formatExpiry(e.target.value))}
                        />
                      </div>
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>CVC <span className="req">*</span></label>
                      <div className="card-field">
                        <input
                          type="text"
                          placeholder="CVC"
                          autoComplete="cc-csc"
                          inputMode="numeric"
                          maxLength={4}
                          value={cardCvc}
                          onChange={e => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="field" style={{ marginTop: '14px', marginBottom: 0 }}>
                    <label>Cardholder name <span className="req">*</span></label>
                    <input
                      type="text"
                      placeholder="As shown on the card"
                      autoComplete="cc-name"
                      value={cardName}
                      onChange={e => setCardName(e.target.value)}
                    />
                  </div>

                  <label className="save-card-row">
                    <input
                      type="checkbox"
                      checked={saveCard}
                      onChange={e => setSaveCard(e.target.checked)}
                    />
                    <div className="text">
                      <strong>Save card for faster checkout</strong>
                      <span>Securely stored by Stripe — never on Learntome's servers</span>
                    </div>
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="3" y="11" width="18" height="11" rx="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </label>

                  <div className="stripe-info">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <rect x="3" y="11" width="18" height="11" rx="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <span>Card details are tokenized and processed by <strong>Stripe</strong>. Learntome never sees your card number.</span>
                  </div>
                </div>
              </div>

              <label
                className="check-row"
                style={{
                  background: 'var(--white)',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: 'var(--shadow-sm)',
                  margin: 0,
                }}
              >
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={e => setAgreeTerms(e.target.checked)}
                />
                <span>
                  I agree to the Learntome <Link href="#">Terms of Service</Link>,{' '}
                  <Link href="#">Privacy Policy</Link>, and acknowledge that all sales are final
                  after the 30-day money-back guarantee period.
                </span>
              </label>
            </div>

            <aside className="summary-aside">
              <div className={`summary-card${mobileSummaryOpen ? ' open' : ''}`}>
                <div className="summary-head">
                  <h2>Order Summary</h2>
                  <Link href="/courses" className="edit-cart">Edit cart</Link>
                </div>

                <div className="summary-items">
                  {items.map(item => (
                    <div key={item.id} className="summary-item">
                      <div className={`summary-thumb ${item.thumbCls}`}>{item.icon}</div>
                      <div className="summary-item-info">
                        <h4>{item.title}</h4>
                        <div className="by">By {item.instr}</div>
                      </div>
                      <div className="summary-item-price">
                        ${item.price.toFixed(2)}
                        {item.oldPrice && <span className="strike">${item.oldPrice}</span>}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="promo-row">
                  {!promoApplied && (
                    <>
                      <button
                        type="button"
                        className="promo-trigger"
                        onClick={() => setPromoOpen(o => !o)}
                        style={{ display: promoOpen ? 'none' : 'flex' }}
                      >
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polygon points="20.59 13.41 13.42 20.58 6.34 13.5 6.34 6.34 13.5 6.34 20.59 13.41z"/>
                          <line x1="7" y1="7" x2="7.01" y2="7"/>
                        </svg>
                        Have a promo code?
                      </button>
                      <div className={`promo-input${promoOpen ? ' open' : ''}`}>
                        <input
                          type="text"
                          placeholder="BLOOM20"
                          value={promoCode}
                          onChange={e => setPromoCode(e.target.value)}
                          onKeyDown={e => { if (e.key === 'Enter') applyPromo(); }}
                        />
                        <button type="button" onClick={applyPromo}>Apply</button>
                      </div>
                    </>
                  )}
                  <div className={`promo-applied${promoApplied ? ' show' : ''}`}>
                    <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span><strong>BLOOM20</strong> applied — 20% off</span>
                  </div>
                </div>

                <div className="summary-totals">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="total-row discount">
                      <span>Promo (BLOOM20)</span>
                      <span>−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="total-row">
                    <span>Estimated tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="total-row grand">
                    <span>Total<span className="currency-tag">USD</span></span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pay-btn-wrap">
                  <button
                    type="button"
                    className="pay-btn"
                    disabled={!formValid || paying}
                    onClick={handlePay}
                  >
                    {paying ? (
                      <>
                        <svg className="spin" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path d="M21 12a9 9 0 1 1-6.2-8.5"/>
                        </svg>
                        <span>Processing payment…</span>
                      </>
                    ) : (
                      <>
                        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <rect x="3" y="11" width="18" height="11" rx="2"/>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                        <span>Pay securely</span>
                        <span className="amount">${grandTotal.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                  <div className="pay-meta">
                    By completing this purchase you'll be charged immediately.<br/>
                    Payments by <span className="stripe-tag">Stripe</span>.{' '}
                    <Link href="#">Refund policy</Link>
                  </div>
                </div>

                <div className="guarantee">
                  <div className="guarantee-icon">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4"/>
                      <path d="M21 12c0 4.97-4.03 9-9 9-4.97 0-9-4.03-9-9 0-4.97 4.03-9 9-9 1.5 0 2.91.37 4.15 1.02"/>
                    </svg>
                  </div>
                  <div className="guarantee-text">
                    <strong>30-day money-back guarantee</strong>
                    <span>Full refund if you're not happy. No questions.</span>
                  </div>
                </div>
              </div>

              <div className="trust-row">
                <div className="trust-item">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <span>SSL Secured</span>
                </div>
                <div className="trust-item">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <span>PCI Compliant</span>
                </div>
                <div className="trust-item stripe-trust">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Powered by <strong style={{ color: 'var(--stripe)', fontStyle: 'italic' }}>Stripe</strong></span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <footer className="slim">
        <div className="container">
          © 2026 Learntome ·{' '}
          <Link href="#">Help</Link> ·{' '}
          <Link href="#">Refund policy</Link> ·{' '}
          <Link href="#">Terms</Link> ·{' '}
          <Link href="#">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}
