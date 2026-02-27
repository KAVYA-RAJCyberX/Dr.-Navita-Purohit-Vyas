---
phase: 4
plan: 2
wave: 2
depends_on: ["2.1", "4.1"]
files_modified:
  - src/pages/ServiceDetailPage.tsx
  - public/sitemap.xml
autonomous: true

must_haves:
  truths:
    - "Each /services/:slug page has a unique <title> from service.seoTitle"
    - "Each /services/:slug page has a unique <meta description> from service.seoDescription"
    - "public/sitemap.xml lists / and all 16 /services/:slug URLs"
  artifacts:
    - "public/sitemap.xml"
---

# Plan 4.2: Service Page SEO + Sitemap

<objective>
Add per-service Helmet SEO tags to ServiceDetailPage and generate a static sitemap.xml.

Purpose: Without unique titles and descriptions per service page, Google treats all
service pages as duplicate content.

Output: Dynamic per-page SEO tags + static sitemap covering all 18 URLs.
</objective>

<context>
Load for context:
- src/pages/ServiceDetailPage.tsx  (created in Plan 2.1, may already have Helmet)
- src/data/services.ts
</context>

<tasks>

<task type="auto">
  <name>Ensure ServiceDetailPage.tsx uses service.seoTitle and seoDescription in Helmet</name>
  <files>src/pages/ServiceDetailPage.tsx</files>
  <action>
    Verify that ServiceDetailPage.tsx already has a Helmet tag (it should from Plan 2.1).
    If it does not, add it now. Ensure the Helmet uses:

    ```tsx
    import { Helmet } from "react-helmet-async";

    // Inside the component after data fetch:
    <Helmet>
      <title>{service.seoTitle}</title>
      <meta name="description" content={service.seoDescription} />
      <meta name="keywords" content={service.keywords.join(", ")} />
      <meta property="og:title" content={service.seoTitle} />
      <meta property="og:description" content={service.seoDescription} />
      <meta property="og:url" content={`https://www.drnavitapurohitvyas.com/services/${service.slug}`} />
      <meta property="og:image" content={service.image} />
      <link rel="canonical" href={`https://www.drnavitapurohitvyas.com/services/${service.slug}`} />
    </Helmet>
    ```

    Also ensure the "not found" branch has a fallback Helmet:
    ```tsx
    <Helmet>
      <title>Service Not Found | Dr. Navita Purohit Vyas</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    ```

    AVOID: Do not hardcode any service name in the Helmet — always use service.seoTitle.
  </action>
  <verify>
    Navigate to /services/cancer-pain → browser tab shows "Cancer Pain Management in Mumbai | Dr. Navita Purohit Vyas"
    Navigate to /services/prp-therapy → browser tab shows "Service Not Found | Dr. Navita Purohit Vyas"
  </verify>
  <done>Each service page has unique title and meta description derived from services data.</done>
</task>

<task type="auto">
  <name>Create public/sitemap.xml with all 18 URLs</name>
  <files>public/sitemap.xml</files>
  <action>
    Create a static sitemap.xml at public/sitemap.xml.
    Include:
    - https://www.drnavitapurohitvyas.com/ (priority 1.0, changefreq: weekly)
    - https://www.drnavitapurohitvyas.com/privacy-policy (priority 0.3)
    - https://www.drnavitapurohitvyas.com/terms (priority 0.3)
    - All 16 service URLs (priority 0.8, changefreq: monthly)

    The 16 service slugs (from DATA LAYER, Plan 1.2):
    post-stroke-shoulder-pain, spasticity-management, cancer-pain,
    usg-guided-pain-management, regenerative-medicine-prp,
    spine-pain-back-and-neck, chronic-pelvic-pain, joint-and-muscle-injuries,
    headache-and-migraine, neuropathic-pain-relief, myofascial-pain-therapy,
    fibromyalgia-care, osteoarthritis-management, palliative-care,
    neurorehabilitation, end-of-life-support

    Format:
    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>https://www.drnavitapurohitvyas.com/</loc>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
      </url>
      ... (one <url> block per slug)
    </urlset>
    ```
  </action>
  <verify>
    http://localhost:5173/sitemap.xml → returns the XML content
    Count <url> tags: should be 18 total (1 home + 2 legal + 16 services)
  </verify>
  <done>sitemap.xml exists in public/ with 18 URL entries. Accessible at /sitemap.xml.</done>
</task>

</tasks>

<verification>
- [ ] /services/cancer-pain has title "Cancer Pain Management in Mumbai | Dr. Navita Purohit Vyas"
- [ ] /services/headache-and-migraine has title "Migraine & Headache Treatment in Mumbai | Dr. Navita Purohit Vyas"
- [ ] /sitemap.xml returns 18 <url> entries
</verification>

<success_criteria>
- [ ] All 16 service pages have unique, different titles
- [ ] sitemap.xml properly formatted and accessible
</success_criteria>
