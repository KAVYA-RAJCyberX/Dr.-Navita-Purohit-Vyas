---
phase: 4
plan: 1
wave: 1
depends_on: ["2.1"]
files_modified:
  - src/pages/Index.tsx
  - index.html
  - public/robots.txt
autonomous: true

must_haves:
  truths:
    - "Home page title is 'Dr. Navita Purohit Vyas | Pain Management Specialist Mumbai'"
    - "Home page has a meta description targeting primary SEO keywords"
    - "Home page has Open Graph og:title, og:description, og:url, og:image tags"
    - "index.html has a sensible static fallback title (not 'Vite + React + TS')"
    - "public/robots.txt exists and allows indexing"
  artifacts:
    - "index.html (updated)"
    - "public/robots.txt"
---

# Plan 4.1: HelmetProvider + Home Page SEO

<objective>
Set the correct SEO metadata for the home page and establish the base HTML
structure. Also create robots.txt to allow indexing.

Purpose: The current index.html has title "Vite + React + TS" — this must be
fixed before launch. This plan handles the home page and infrastructure; Plan 4.2
handles per-service pages.

Output: Home page ranking-ready meta tags + robots.txt.
</objective>

<context>
Load for context:
- index.html
- src/pages/Index.tsx
- src/App.tsx (to confirm HelmetProvider is already in place from Plan 2.1)
</context>

<tasks>

<task type="auto">
  <name>Update index.html base meta tags</name>
  <files>index.html</files>
  <action>
    Update the <head> section of index.html:

    1. Change <title> from "Vite + React + TS" to:
       "Dr. Navita Purohit Vyas | Pain Management & Palliative Care Specialist, Mumbai"

    2. Add/update <meta name="description"> to:
       "Dr. Navita Purohit Vyas is a Harvard-trained Pain Management and Palliative Care Specialist at Kokilaben Hospital, Mumbai. Book an appointment for expert pain relief."

    3. Add Open Graph tags:
       <meta property="og:type" content="website" />
       <meta property="og:site_name" content="Dr. Navita Purohit Vyas" />
       <meta property="og:title" content="Dr. Navita Purohit Vyas | Pain & Palliative Care, Mumbai" />
       <meta property="og:description" content="Harvard-trained Pain Management Specialist at Kokilaben Hospital, Mumbai. Expert pain relief, PRP therapy, palliative care. Book online." />
       <meta property="og:url" content="https://www.drnavitapurohitvyas.com/" />
       <meta property="og:image" content="https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/918/health-package/Because%20Every%20Life%20Deserves%20Comfort%20and%20Dignity.png" />

    4. Add: <meta name="robots" content="index, follow" />
    5. Add: <link rel="canonical" href="https://www.drnavitapurohitvyas.com/" />

    AVOID: Do not remove the existing <script type="module" src="/src/main.tsx"> tag.
    AVOID: Do not add charset or viewport — they should already exist; check first.
  </action>
  <verify>
    Run: npm run dev, open http://localhost:5173 in browser.
    View page source (Ctrl+U). Confirm title and og tags are present in the HTML.
  </verify>
  <done>index.html has correct title, description, Open Graph tags, and canonical URL.</done>
</task>

<task type="auto">
  <name>Add Helmet to Index.tsx + create robots.txt</name>
  <files>src/pages/Index.tsx, public/robots.txt</files>
  <action>
    In src/pages/Index.tsx:
    1. Import { Helmet } from "react-helmet-async"
    2. Add Helmet inside the Index component (inside the return, before Header):
       ```tsx
       <Helmet>
         <title>Dr. Navita Purohit Vyas | Pain Management & Palliative Care, Mumbai</title>
         <meta name="description" content="Harvard-trained Pain Management and Palliative Care Specialist at Kokilaben Hospital, Mumbai. Expert in PRP therapy, spine pain, cancer pain, and palliative care. Book online." />
         <meta name="keywords" content="dr navita purohit vyas, dr navita vyas, pain management specialist mumbai, palliative care mumbai, prp therapy mumbai, kokilaben hospital pain management" />
       </Helmet>
       ```

    Create public/robots.txt with:
    ```
    User-agent: *
    Allow: /

    Sitemap: https://www.drnavitapurohitvyas.com/sitemap.xml
    ```

    AVOID: Do not add Helmet to the Index JSX if HelmetProvider is not confirmed in App.tsx.
    Verify App.tsx wraps with HelmetProvider first (done in Plan 2.1).
  </action>
  <verify>
    http://localhost:5173/robots.txt — returns the robots.txt content
    Browser dev tools → document title shows the correct title on page load
  </verify>
  <done>Index.tsx has Helmet with correct SEO tags. public/robots.txt serves correctly.</done>
</task>

</tasks>

<verification>
- [ ] Browser tab title on home page shows "Dr. Navita Purohit Vyas | Pain Management..."
- [ ] View-source shows og:title, og:description, og:image tags in HTML
- [ ] /robots.txt accessible and correct
</verification>

<success_criteria>
- [ ] Home page SEO tags verified
- [ ] robots.txt serves correctly from /robots.txt URL
</success_criteria>
