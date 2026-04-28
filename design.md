# Learntome — Design Document

The design reference for the Learntome marketplace. Covers visual design tokens, component patterns, application architecture, and the conversion roadmap for the remaining HTML pages.

---

## 1. Product overview

Learntome is a two-sided online learning marketplace:

- **Learners** browse 12,000+ courses, add them to a cart, check out, and consume content.
- **Instructors** build courses in a studio, publish to the catalog, and receive payouts via Stripe Connect (85/15 split).

The current Next.js app implements the public marketing surface (home + courses listing). Authenticated areas (account, instructor builder, checkout) are still in static HTML and pending conversion.

---

## 2. Visual design system

### 2.1 Color tokens

Defined as CSS custom properties in [`app/globals.css`](app/globals.css). Use the variable, never the hex.

| Token | Value | Use |
|---|---|---|
| `--brand-orange` | `#FF6B1A` | Primary CTA, brand accent |
| `--brand-orange-light` | `#FF8A3D` | Hover/light orange surfaces |
| `--brand-orange-deep` | `#E85A0C` | Drop-shadow under orange CTAs, deep orange text |
| `--brand-peach` | `#FFD4B5` | Soft brand surfaces |
| `--brand-peach-soft` | `#FFE8D6` | Eyebrow pill backgrounds |
| `--brand-navy` | `#0A1733` | Primary text, dark surfaces |
| `--brand-navy-soft` | `#1A2547` | Secondary dark surfaces |
| `--brand-yellow` | `#FFD600` | Star ratings, highlight tags |
| `--brand-yellow-deep` | `#C9A800` | Drop-shadow under yellow surfaces, star icon fill |
| `--white` | `#ffffff` | Page surfaces |
| `--gray-50` → `--gray-700` | neutral scale | Backgrounds, borders, secondary text |
| `--success` | `#10B981` | Toast confirmation, positive states |
| `--stripe` | `#635BFF` | Stripe-branded accents only |

### 2.2 Typography

Two Google fonts loaded via `next/font` in [`app/layout.tsx`](app/layout.tsx):

- `--font-display` — **Plus Jakarta Sans**. Used for headlines, logos, stat numbers, course titles. Always 800 weight for display use.
- `--font-body` — **Manrope**. Default for body copy, navigation, form fields, microcopy.

Heading size scale (display font, weight 800, letter-spacing -1px to -2px):

- H1 (hero) — `clamp` responsive, ~64–80px
- H2 (section) — ~40–48px
- H3 (sub-section) — ~28–32px
- H4 (card) — ~16–18px

### 2.3 Spacing & radius

- `--radius-sm: 12px` — small chips, tag buttons
- `--radius-md: 20px` — cards, inputs, panels
- `--radius-lg: 28px` — large feature surfaces
- `--radius-pill: 999px` — pill buttons, eyebrows

Container: max-width `1280px`, horizontal padding `24px` (mobile: `16px`).

### 2.4 Shadows

Soft, navy-tinted, layered:

- `--shadow-sm` — subtle border lift
- `--shadow-md` — resting card elevation
- `--shadow-lg` — hover/active card elevation
- `--shadow-xl` — modals, primary CTAs

Plus the **chunky drop-shadow pattern**: `box-shadow: 0 N px 0 var(--brand-X-deep)` for primary buttons and tag pills (2–4px offset, no blur). This is a brand signature — keep it on orange and yellow CTAs.

### 2.5 Iconography

**No emojis.** All decorative and meaningful icons are inline SVGs using `viewBox="0 0 24 24"`, `stroke="currentColor"`, `strokeWidth="2.5"` (or `fill="currentColor"` for solid icons like the star). Default size is 12–18px set via component-specific CSS or inline `width`/`height` attributes.

If you need a new icon, copy a Feather/Lucide-style path inline rather than adding a dependency.

### 2.6 Reusable component patterns

| Pattern | Example | Where defined |
|---|---|---|
| **Eyebrow pill** | `📦 SECTION LABEL` style chip above headlines | `.eyebrow`, `.section-head .eyebrow`, `.section-head-row .eyebrow` |
| **Orange CTA** | Primary call-to-action button | `.cta-orange` |
| **Ghost CTA** | Secondary button (white bg, navy text) | `.cta-ghost` |
| **Rail card** | Horizontal-scroll course card | `.rail-card` (used in `FeaturedCourses`) |
| **Mosaic card** | Tilted decorative card in hero | `.mosaic-card` |
| **Stat block** | Large display number + label | `.stat-block`, `.hero-sub-stat` |
| **Track card** | Two-column "Learn vs Teach" pattern | `.track`, `.track-learn`, `.track-teach` |
| **Toast** | Bottom-fixed confirmation | `.toast`, driven by `AppContext.showToast` |

---

## 3. Architecture

### 3.1 Stack

- **Framework:** Next.js 14 (app router)
- **Language:** TypeScript
- **Styling:** Plain CSS in a single `globals.css`, scoped via class selectors
- **State:** React Context + `localStorage` for cart/user persistence
- **Fonts:** `next/font/google` for Plus Jakarta Sans and Manrope
- **Build:** `npm run build` → static export-friendly (all routes are `○ static`)

### 3.2 Directory layout

```
d:\learntome_nextjs\
├── app/
│   ├── layout.tsx          Root layout, font loading, AppProvider
│   ├── page.tsx            Home page (composes section components)
│   ├── globals.css         All CSS — design tokens + component styles
│   └── courses/page.tsx    Courses listing route
├── components/
│   ├── Header.tsx          'use client' — nav, cart popup, user dropdown, mobile menu
│   ├── Hero.tsx            Static — hero section with mosaic
│   ├── Categories.tsx      Static — category tile grid
│   ├── FeaturedCourses.tsx 'use client' — horizontal scroll rail + add-to-cart
│   ├── DualTracks.tsx      Static — Learn vs Teach two-column section
│   ├── Instructors.tsx     Static — instructor cards rail
│   ├── StatsBand.tsx       Static — 4-up stats strip
│   ├── Testimonials.tsx    'use client' — auto-rotating carousel
│   ├── StripeCallout.tsx   Static — Stripe payouts feature card
│   ├── Newsletter.tsx      'use client' — email subscribe form
│   ├── Footer.tsx          Static — site footer
│   ├── Logo.tsx            Static — wordmark + glyph
│   └── Toast.tsx           'use client' — reads toast state from context
├── context/
│   └── AppContext.tsx      Cart + user + toast state, localStorage sync
├── lib/
│   └── data.ts             Static seed data: featuredCourses, instructors, testimonials
├── home.html               Original prototype (kept for reference)
├── package.json
├── next.config.mjs
├── tsconfig.json
└── design.md               This file
```

### 3.3 State management

`AppContext` ([`context/AppContext.tsx`](context/AppContext.tsx)) exposes a single `useApp()` hook with:

- `cart: CartItem[]` — courses currently in cart
- `user: User | null` — demo user object (no real auth yet)
- `toast: string | null` — current toast message
- `addToCart`, `removeFromCart`, `signIn`, `signOut`, `showToast`

The provider hydrates from `localStorage` keys `lt_cart` and `lt_user` on mount, then syncs writes back. Writes are guarded by a `hydrated` ref to avoid clobbering storage with the initial empty state during SSR/hydration.

**When to add to context:** state that crosses unrelated component subtrees (cart, user, toast) or that needs persistence. Page-local state (form inputs, dropdown open/closed, carousel index) stays in component `useState`.

### 3.4 Client vs server components

Default to server components (no `'use client'`). Add `'use client'` only when the component needs:

- Browser APIs (`localStorage`, `window`)
- Event handlers (`onClick`, `onSubmit`)
- React hooks (`useState`, `useEffect`, `useRef`, `useContext`)

Static marketing components (`Hero`, `Categories`, `DualTracks`, `Instructors`, `StatsBand`, `StripeCallout`, `Footer`, `Logo`) are server components — they ship zero JS to the browser.

### 3.5 Data layer

[`lib/data.ts`](lib/data.ts) holds static seed arrays for the marketing surface (`featuredCourses`, `instructors`, `testimonials`). No database, no API yet — replace with real fetching once a backend exists.

The `LOGO_SRC` constant points to a remote DigitalOcean-hosted PNG. If you migrate this to `next/image`, also configure the remote pattern in `next.config.mjs`.

---

## 4. Conventions

- **No emojis in markup.** Use inline SVG.
- **No new files unless required.** Prefer extending an existing component or adding a CSS class to `globals.css`.
- **No CSS-in-JS dependencies.** Stick to `globals.css` + the rare inline `style={{}}` for one-off layout.
- **Use existing CSS variables.** If you need a new color or radius, add it to `:root` in `globals.css` and document it in section 2.1 / 2.3 of this file.
- **Class names:** kebab-case, prefixed by component context where helpful (`mini-cart-foot`, `rail-card`, `track-learn`). No BEM, no Tailwind utility salad.
- **File-relative imports use `@/`** alias (configured in `tsconfig.json`).

---

## 5. Conversion roadmap

The original [`home.html`](home.html) has been converted. Four HTML files in the original prototype still need conversion:

| Source | Target route | Notes |
|---|---|---|
| `courses.html` | `app/courses/page.tsx` | ✓ Done — listing/search/filter |
| `instructor-course-builder.html` | `app/instructor/page.tsx` | Pending — drag-drop curriculum, lesson editor |
| `checkout.html` | `app/checkout/page.tsx` | Pending — cart review, Stripe payment form |
| `my-account-a.html` | `app/my-account/page.tsx` | Pending — enrolled courses, certificates, settings |

For each conversion:

1. Read the source HTML, extract any new CSS into `globals.css` (deduplicate against what's already there).
2. Split into section components in `components/` matching the home-page granularity.
3. Mark interactive components `'use client'`; everything else stays server-rendered.
4. Reuse `AppContext` for cart/user state — don't introduce a parallel store.
5. Replace inline emojis with SVG icons (see section 2.5).
6. Verify with `npm run build` — zero warnings, all routes prerendered as static.

---

## 6. Open questions / known gaps

- **Auth:** `signIn` is a `window.prompt` demo. Real auth (NextAuth, Clerk, custom) will need to replace `AppContext.signIn`/`signOut`.
- **Payments:** Stripe Connect copy is on-page but no integration wired. Checkout flow will need Stripe Elements + a server route for payment intents.
- **Course content delivery:** Video player, progress tracking, certificates — not yet scoped.
- **Search:** Currently client-side filter only. Will need a real search backend at scale.
- **Image optimization:** Most thumbnails are CSS gradients with initials. When real cover images land, convert to `next/image` and configure `next.config.mjs`.
