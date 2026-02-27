---
phase: 2
plan: 2
wave: 1
depends_on: ["2.1"]
files_modified:
  - src/pages/PrivacyPolicyPage.tsx
  - src/pages/TermsPage.tsx
  - src/components/ContactSection.tsx
autonomous: true

must_haves:
  truths:
    - "/privacy-policy route renders a proper Privacy Policy page"
    - "/terms route renders a proper Terms of Service page"
    - "Footer links to /privacy-policy and /terms are real <Link> elements, not href='#'"
  artifacts:
    - "src/pages/PrivacyPolicyPage.tsx"
    - "src/pages/TermsPage.tsx"
---

# Plan 2.2: Privacy Policy + Terms Pages

<objective>
Create proper legal placeholder pages for Privacy Policy and Terms of Service,
and wire them up in the Footer. Removes `href="#"` from two footer links.

Purpose: Eliminates dead footer links and gives the site real legal page routes.
Output: Two new pages + updated Footer links.
</objective>

<context>
Load for context:
- src/components/ContactSection.tsx  (has Footer with the # links)
- src/App.tsx  (has the /privacy-policy and /terms routes)
</context>

<tasks>

<task type="auto">
  <name>Create PrivacyPolicyPage.tsx and TermsPage.tsx</name>
  <files>src/pages/PrivacyPolicyPage.tsx, src/pages/TermsPage.tsx</files>
  <action>
    Create both pages with the same layout pattern:
    - Import Header from "@/components/Header"
    - Import Footer from "@/components/ContactSection"
    - Include a Helmet tag with appropriate title and description
    - A content section with heading + placeholder body text explaining the policy
    - Link back to home page

    PrivacyPolicyPage content:
    - Title: "Privacy Policy | Dr. Navita Purohit Vyas"
    - Heading: "Privacy Policy"
    - Subheading: "Last updated: February 2026"
    - Placeholder body: "This Privacy Policy describes how Dr. Navita Purohit Vyas and the iCare Mumbai website collects, uses, and protects your personal information. [Full policy content to be added by Dr. Navita / legal counsel before launch.]"
    - Cover basics: data collected (name, email, phone from booking form), how it's used (appointment scheduling), that it's not sold to third parties.

    TermsPage content:
    - Title: "Terms of Service | Dr. Navita Purohit Vyas"
    - Heading: "Terms of Service"
    - Placeholder body: "By using this website and booking an appointment through our online form, you agree to the following terms. [Full terms content to be added before launch.]"
    - Brief disclaimer: This website provides information only and does not constitute medical advice.

    Both pages must use teal/mint design tokens to match the site aesthetic.
    AVOID: Do not use hardcoded inline styles — use Tailwind classes.
  </action>
  <verify>
    Navigate to http://localhost:5173/privacy-policy → renders page with Header + content + Footer
    Navigate to http://localhost:5173/terms → same
  </verify>
  <done>Both pages render with correct content, Header, and Footer</done>
</task>

<task type="auto">
  <name>Update Footer links to use Link instead of href="#"</name>
  <files>src/components/ContactSection.tsx</files>
  <action>
    In the Footer component within ContactSection.tsx:
    1. Import { Link } from "react-router-dom"
    2. Find the "Privacy Policy" anchor (currently href="#") → change to <Link to="/privacy-policy">
    3. Find the "Terms of Service" anchor (currently href="#") → change to <Link to="/terms">

    AVOID: Do not change any other links in the Footer — only the two legal links.
    AVOID: Do not remove or restyle the links — just change href="#" to Link components.
  </action>
  <verify>
    On home page, click "Privacy Policy" in footer → navigates to /privacy-policy (not stays on #)
    On home page, click "Terms of Service" in footer → navigates to /terms
  </verify>
  <done>Footer Privacy Policy and Terms links navigate to real pages. No href="#" remains for these two links.</done>
</task>

</tasks>

<verification>
- [ ] /privacy-policy route resolves and renders content
- [ ] /terms route resolves and renders content
- [ ] Footer links navigate correctly
- [ ] Both pages have correct Helmet title tags
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] No remaining href="#" for Privacy Policy or Terms links in Footer
</success_criteria>
