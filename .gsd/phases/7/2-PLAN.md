---
phase: 7
plan: 2
wave: 2
depends_on: ["7.1"]
files_modified:
  - .gsd/STATE.md
autonomous: false

must_haves:
  truths:
    - "All 12 SPEC success criteria checked off"
    - ".env.example exists with all 5 vars"
    - "No href='#' appears in production-rendered HTML"
  artifacts:
    - ".gsd/STATE.md (updated to reflect launch readiness)"
---

# Plan 7.2: Final Audit + STATE Update

<objective>
Walk through every success criterion in SPEC.md and mark it complete. Update
STATE.md to reflect the project is ready for production deployment.

Purpose: The final checklist ensures nothing was missed before the user deploys.
Output: Verified SPEC success criteria + final STATE.md.
</objective>

<context>
Load for context:
- .gsd/SPEC.md  (Success Criteria section)
- .gsd/STATE.md
</context>

<tasks>

<task type="checkpoint:human-verify">
  <name>Final SPEC success criteria walkthrough</name>
  <files>.gsd/SPEC.md</files>
  <action>
    Go through each item in the SPEC.md Success Criteria section and verify manually:

    1. ✅/❌ npm run build completes with zero TypeScript errors (from Plan 7.1)
    2. ✅/❌ All 16 service URLs /services/:slug resolve — spot check 3: /services/cancer-pain, /services/regenerative-medicine-prp, /services/fibromyalgia-care
    3. ✅/❌ Appointment form shows inline Zod errors — click Submit with empty form
    4. ✅/❌ Appointment form submits to VITE_API_URL/api/book — check Network tab in DevTools
    5. ✅/❌ Mobile hamburger menu works on /services/cancer-pain — resize browser to 375px width
    6. ✅/❌ No href="#" links in footer — right-click → Inspect, check footer anchor hrefs
    7. ✅/❌ Each service page has unique title — check tab title on 2 different service pages
    8. ✅/❌ Home page has correct Open Graph tags — View Page Source, search for "og:title"
    9. ✅/❌ @supabase/supabase-js absent from package.json — open package.json and search
    10. ✅/❌ .env.example exists at repo root — check file system
    11. ✅/❌ React error boundary shows fallback on crash — temporarily add throw to Index, verify fallback
    12. ✅/❌ public/robots.txt and public/sitemap.xml exist — navigate to /robots.txt and /sitemap.xml

    Report which items pass and which fail. Fix any failures before marking done.
  </action>
  <verify>All 12 criteria marked ✅</verify>
  <done>All 12 SPEC success criteria verified and passing.</done>
</task>

<task type="auto">
  <name>Update STATE.md to reflect production readiness</name>
  <files>.gsd/STATE.md</files>
  <action>
    Overwrite .gsd/STATE.md with the completion summary:

    ```markdown
    # State

    > Last updated: [current date]

    ## Current Phase

    ✅ All phases complete. Ready for production deployment.

    ## Completed Phases

    | Phase | Name | Status |
    |-------|------|--------|
    | 1 | Foundation (env config, services data) | ✅ Complete |
    | 2 | Multi-Page Routing + ServiceDetailPage | ✅ Complete |
    | 3 | Header Navigation Refactor | ✅ Complete |
    | 4 | SEO — react-helmet-async + sitemap | ✅ Complete |
    | 5 | Form Validation + Error Boundary | ✅ Complete |
    | 6 | Social Links Config + Footer Cleanup | ✅ Complete |
    | 7 | Build Verification + Final Audit | ✅ Complete |

    ## Deployment Checklist

    Before deploying:
    - [ ] Create .env on server with real DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
    - [ ] Set VITE_API_URL="" (empty) if frontend and backend on same domain via reverse proxy
    - [ ] Set VITE_API_URL="https://api.yourdomain.com" if on separate domain
    - [ ] Update SOCIAL_LINKS in src/config/social.ts with real URLs when profiles are ready
    - [ ] Replace placeholder service page content with real text from Dr. Navita
    - [ ] Update canonical URLs in index.html and sitemap.xml to match real domain
    - [ ] Submit sitemap to Google Search Console

    ## Key Files

    | File | Role |
    |------|------|
    | src/data/services.ts | Single source of truth for all 16 services |
    | src/config/social.ts | Social media URL configuration |
    | src/components/ErrorBoundary.tsx | App-level error boundary |
    | .env.example | Template for all required environment variables |
    | public/robots.txt | Search engine crawl directives |
    | public/sitemap.xml | All 18 indexable URLs |
    ```
  </action>
  <verify>cat .gsd/STATE.md shows the completion summary with all 7 phases ✅</verify>
  <done>STATE.md reflects production-ready status with deployment checklist.</done>
</task>

</tasks>

<verification>
- [ ] All 12 SPEC success criteria verified ✅
- [ ] STATE.md updated with completion summary and deployment checklist
</verification>

<success_criteria>
- [ ] Project is production-ready per SPEC definition
- [ ] Developer knows exactly what to do to deploy
</success_criteria>
