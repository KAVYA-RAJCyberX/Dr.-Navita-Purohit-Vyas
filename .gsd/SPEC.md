# SPEC.md — iCare Mumbai Website: Major Upgrade & Production Launch

> **Status**: `FINALIZED`
>
> ✅ **Planning Lock released** — 2026-02-27. All open questions resolved.

---

## Vision

A comprehensive upgrade and refactor of the website for **Dr. Navita Purohit Vyas**, Pain Management & Palliative Care Specialist at Kokilaben Dhirubhai Ambani Hospital, Mumbai. The site is her primary digital presence. This upgrade transforms it from a single-page prototype into a **multi-page, production-ready, SEO-optimized website** with a working appointment booking pipeline, dedicated service detail pages, full mobile responsiveness, and a clean, maintainable codebase.

---

## Goals

1. **Multi-Page Architecture** — Migrate from a single-page scroll to proper React Router routes; each service gets a dedicated, indexable URL
2. **Aggressive SEO** — Rank for Dr. Navita's name and Mumbai pain management keywords via per-page meta tags using `react-helmet-async`
3. **Working Appointment Booking** — Replace the hardcoded `localhost:5000` with a configurable `VITE_API_URL`; add Zod + react-hook-form validation
4. **Mobile-First, Bug-Free UI** — Fix the broken mobile navigation (scroll-based hrefs break on sub-pages); ensure all components are responsive
5. **Clean, Debt-Free Codebase** — Remove Supabase, add error boundaries, `.env.example`, fix all placeholder content

---

## Non-Goals (Out of Scope)

- Patient portal, login/authentication, accounts
- Payment processing or billing
- Admin dashboard for managing appointments
- Multi-doctor or multi-clinic support
- Automated email/SMS confirmations after booking
- Mobile native app
- Backend rewrite — Express + MySQL stays as-is

---

## Constraints

- **Stack is fixed**: React 18 + Vite + TypeScript + TailwindCSS v3 + shadcn/ui
- **Backend is fixed**: Node.js + Express + MySQL2 pool (`db.js`) — no Supabase, no migration to another backend
- **No full visual redesign**: Existing teal/mint design system stays; only functional gaps, routing, and polish are in scope
- **Solo build**: No CI/CD pipeline required for MVP launch

---

## Architecture Changes

### Current → Target

| Concern | Current (SPA) | Target (Multi-Page) |
|---------|--------------|---------------------|
| Routing | `/` only (single scroll page) | `/`, `/services/:slug`, `/privacy-policy`, `/terms` |
| Navigation | Scroll-anchor hrefs (`#services`) | React Router `<Link>` for cross-page, anchors for same-page |
| Mobile nav | Breaks on sub-pages (no anchors) | Router-aware nav — `useNavigate` + anchor fallback on home |
| Services | Card grid with dead "Learn More" button | Each card navigates to `/services/:slug` |
| Meta tags | Static `<title>` in `index.html` | Per-page via `react-helmet-async` |
| Backend URL | Hardcoded `http://localhost:5000` | `import.meta.env.VITE_API_URL` |

### New Pages / Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Index.tsx` (existing) | Home — all sections except ServicesSection grid is now entry point |
| `/services/:slug` | `ServiceDetailPage.tsx` (new) | Individual service detail page |
| `/privacy-policy` | `PrivacyPolicyPage.tsx` (new) | Privacy policy |
| `/terms` | `TermsPage.tsx` (new) | Terms of service |

### Service Data Structure

All 16 services live in a single source-of-truth data file:

```typescript
// src/data/services.ts
export interface Service {
  slug: string;           // URL key e.g. "back-pain-spine"
  name: string;           // Display name
  shortDescription: string; // Used on home grid card
  fullDescription: string;  // Rich text for detail page
  benefits: string[];       // Bullet list on detail page
  image: string;            // Card + detail page hero image URL
  seoTitle: string;         // <title> tag for detail page
  seoDescription: string;   // <meta name="description"> for detail page
  keywords: string[];       // Target keywords
}
```

---

## SEO Requirements

### Target Keywords
- **Primary (name-based)**: "Dr Navita Purohit", "Dr Navita Vyas", "Dr Navita Purohit Vyas"
- **Secondary (service + location)**: "pain management specialist Mumbai", "palliative care Mumbai", "PRP therapy Mumbai", "back pain specialist Andheri" etc.
- **Per-service**: Each service page targets its own condition keyword (e.g. "migraine treatment Mumbai", "cancer pain specialist Mumbai")

### Implementation
- Install `react-helmet-async`, wrap app in `<HelmetProvider>`
- Every page sets: `<title>`, `<meta name="description">`, `<meta name="keywords">`, Open Graph (`og:title`, `og:description`, `og:url`, `og:image`)
- Home page `index.html` gets a proper base title and canonical URL
- URL slugs are clean, lowercase, hyphenated (e.g. `/services/cancer-pain-management`)
- `robots.txt` and a basic sitemap to be included in `public/`

---

## Feature Requirements

### F1 — Backend & Environment Config
- `AppointmentSection.tsx`: Replace `'http://localhost:5000/api/book'` with `` `${import.meta.env.VITE_API_URL}/api/book` ``
- Create `.env.example` at repo root with all required vars
- Create `.env` (gitignored) with local values
- Express backend validates all required env vars on startup

### F2 — Appointment Form Validation
- Replace manual `if (!field)` checks with Zod schema + `react-hook-form`
- Inline field-level errors (under each input, not just a toast)
- Preserve existing backend submission logic and success/error toast UI

### F3 — Multi-Page Routing
- Add `react-helmet-async` to `package.json`
- Create `src/data/services.ts` as single source of truth for all 16 services + their detail content
- Create `src/pages/ServiceDetailPage.tsx` — reads from services data by slug
- Add routes in `App.tsx` for `/services/:slug`, `/privacy-policy`, `/terms`
- `ServicesSection.tsx` card "Learn More" button → `<Link to={/services/${slug}}>` 

### F4 — Navigation Refactor
- `Header.tsx` nav links: home-page anchors stay as anchors; "Services" link navigates to `/#services` from sub-pages using `react-router-dom`
- Mobile menu: fully functional on all routes — uses `useNavigate` + `useLocation` to detect if we're on home and can scroll vs. navigate
- Header logo → `<Link to="/">`
- "Book Appointment" CTA in header → navigates to `/#appointment` on any page

### F5 — Social Links Config
- Footer social links sourced from a `src/config/social.ts` file (or env vars)
- If a URL is empty string / undefined, the icon is hidden cleanly (no `href="#"`)

### F6 — Error Boundaries
- Wrap `<App>` with a `<ErrorBoundary>` component that renders a user-friendly fallback instead of a blank screen

### F7 — Dependency Cleanup
- Uninstall `@supabase/supabase-js` (`npm uninstall @supabase/supabase-js`)
- Remove any Supabase imports if found
- `console.error` calls: keep the booking error log, remove the 404 navigation log from `NotFound.tsx`

### F8 — SEO & Meta
- `index.html`: set correct `<title>`, `<meta name="description">`, Open Graph tags for home page
- Add `public/robots.txt`
- Add `public/sitemap.xml` (static, manually maintained for now)
- Per-page `<Helmet>` in: `Index.tsx`, `ServiceDetailPage.tsx`, `PrivacyPolicyPage.tsx`, `TermsPage.tsx`

---

## Success Criteria

- [ ] `npm run build` completes with zero TypeScript errors and zero lint errors
- [ ] All 16 service URLs (`/services/:slug`) resolve and show correct content
- [ ] Appointment form validates fields inline with Zod before submitting
- [ ] Appointment form submits to `VITE_API_URL/api/book` (not `localhost:5000`)
- [ ] Mobile hamburger menu works on all routes (home + service pages)
- [ ] No `href="#"` links remain in footer or anywhere in the site
- [ ] Each service page has a unique `<title>` and `<meta name="description">`
- [ ] Home page has correct Open Graph tags
- [ ] `@supabase/supabase-js` is absent from `package.json`
- [ ] `.env.example` exists at repo root and documents all required vars
- [ ] React error boundary renders a fallback on uncaught errors (not a blank page)
- [ ] `public/robots.txt` and `public/sitemap.xml` exist

---

## Open Questions (Requires User Input Before Finalizing)

> ⚠️ These must be resolved before this spec can be marked FINALIZED.

**Q1 — Service page content**: Each of the 16 service detail pages needs rich content (full description, benefits list, FAQs etc.). Should I:
- (a) Create a data structure with placeholder content now and build the pages — you fill in content later, or
- (b) You provide the content for each service before I generate the pages?

**Q2 — Production backend hosting**: In production, will the Express server run:
- (a) On the same domain as the frontend behind a reverse proxy (e.g. `yourdomain.com/api/...`), or
- (b) On a separate subdomain or host (e.g. `api.yourdomain.com`)? This determines CORS config and the `VITE_API_URL` convention.

**Q3 — Social media URLs**: Do you have the actual profile URLs for Facebook, Instagram, LinkedIn, and YouTube ready to add now? Or should I build the config structure and you fill them in after?

**Q4 — Service images**: All 16 service card images are on a `uat-icareheal` (UAT/staging) S3 bucket. For the production service detail pages, should I:
- (a) Keep using these same S3 URLs for now (they still load), or
- (b) You'll provide production image URLs to swap in?

---

*Last updated: 2026-02-27 — DRAFT pending Q1-Q4 answers*
