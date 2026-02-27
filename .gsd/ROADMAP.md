---
milestone: iCare Mumbai — Production Launch v1.0
version: 1.0.0
updated: 2026-02-27
---

# Roadmap

> **Current Phase:** 1 - Foundation
> **Status:** planning

## Must-Haves (from SPEC)

- [ ] Multi-page routing with `/services/:slug` for all 16 services
- [ ] `VITE_API_URL` replaces hardcoded `localhost:5000`
- [ ] Zod + react-hook-form validation on appointment form
- [ ] Mobile navigation works on all routes
- [ ] Per-page SEO meta tags via `react-helmet-async`
- [ ] `npm run build` passes with zero errors

---

## Phases

### Phase 1: Foundation — Environment, Dependencies & Data Layer
**Status:** ⬜ Not Started
**Objective:** Set up the environment config, remove dead dependencies, install new ones, and create the services data source-of-truth. No visible UI changes — just the scaffolding everything else depends on.

**Plans:**
- [ ] Plan 1.1: Env Config + Dependency Cleanup (remove Supabase, install react-helmet-async)
- [ ] Plan 1.2: Services Data Layer (`src/data/services.ts` with all 16 services)

---

### Phase 2: Routing & Multi-Page Architecture
**Status:** ⬜ Not Started
**Objective:** Migrate from SPA to multi-page. Add routes, create `ServiceDetailPage`, update `App.tsx`, and wire up `ServicesSection` cards to navigate to their detail pages.
**Depends on:** Phase 1

**Plans:**
- [ ] Plan 2.1: App Router Setup + ServiceDetailPage
- [ ] Plan 2.2: Privacy Policy + Terms pages

---

### Phase 3: Navigation Refactor
**Status:** ⬜ Not Started
**Objective:** Fix `Header.tsx` to be router-aware — nav links work from both the home page and sub-pages. Fix the mobile hamburger menu on all routes.
**Depends on:** Phase 2

**Plans:**
- [ ] Plan 3.1: Header Navigation Refactor (router-aware, mobile fix)

---

### Phase 4: SEO — Meta Tags & Helmet
**Status:** ⬜ Not Started
**Objective:** Add `react-helmet-async` to every page. Set unique title/description/OG tags per page. Add `robots.txt` and `sitemap.xml`.
**Depends on:** Phase 2

**Plans:**
- [ ] Plan 4.1: HelmetProvider + Home Page SEO
- [ ] Plan 4.2: Service Detail Page SEO + Sitemap/Robots

---

### Phase 5: Form Validation + Error Boundaries
**Status:** ⬜ Not Started
**Objective:** Replace manual appointment form checks with Zod + react-hook-form. Add React error boundary wrapper.
**Depends on:** Phase 1

**Plans:**
- [ ] Plan 5.1: Appointment Form — Zod Schema + react-hook-form
- [ ] Plan 5.2: Error Boundary Component

---

### Phase 6: Content & Polish
**Status:** ⬜ Not Started
**Objective:** Replace all placeholder `#` links (social, footer, legal). Update social links config. Ensure footer links to real pages.
**Depends on:** Phase 2

**Plans:**
- [ ] Plan 6.1: Social Links Config + Footer Cleanup

---

### Phase 7: Final Verification + Build
**Status:** ⬜ Not Started
**Objective:** Verify `npm run build` and `npm run lint` both pass clean. Smoke-test all routes, form submission, mobile nav, and SEO tags.
**Depends on:** Phases 1-6

**Plans:**
- [ ] Plan 7.1: Build Verification + Lint Fix
- [ ] Plan 7.2: `.env.example` + Final Audit

---

## Progress Summary

| Phase | Name | Status | Plans |
|-------|------|--------|-------|
| 1 | Foundation | ⬜ | 0/2 |
| 2 | Routing & Multi-Page | ⬜ | 0/2 |
| 3 | Navigation Refactor | ⬜ | 0/1 |
| 4 | SEO / Helmet | ⬜ | 0/2 |
| 5 | Form Validation + Boundaries | ⬜ | 0/2 |
| 6 | Content & Polish | ⬜ | 0/1 |
| 7 | Verification + Build | ⬜ | 0/2 |
