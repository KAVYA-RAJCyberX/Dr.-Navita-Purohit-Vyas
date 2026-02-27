---
phase: 3
plan: 1
wave: 1
depends_on: ["2.1"]
files_modified:
  - src/components/Header.tsx
autonomous: true

must_haves:
  truths:
    - "Header logo links to / using React Router Link"
    - "Nav links work from both / and /services/:slug pages"
    - "Mobile hamburger menu opens and closes on all routes"
    - "Mobile nav links navigate correctly from any route"
    - "Book Appointment CTA scrolls to #appointment from home, navigates to /#appointment from sub-pages"
  artifacts:
    - "src/components/Header.tsx (updated)"
---

# Plan 3.1: Header Navigation Refactor

<objective>
Fix the Header to be fully router-aware. Currently all nav links use scroll-based
document.querySelector(href) which breaks completely on sub-pages like
/services/back-pain where there is no #services element. Also fix the mobile menu
which is broken on sub-pages for the same reason.

Purpose: Without this fix, the entire navigation is broken on every service page.
Output: A fully working Header on all routes — home and sub-pages.
</objective>

<context>
Load for context:
- src/components/Header.tsx
- src/pages/Index.tsx
- src/App.tsx
</context>

<tasks>

<task type="auto">
  <name>Refactor Header.tsx to be router-aware</name>
  <files>src/components/Header.tsx</files>
  <action>
    Rewrite the Header navigation logic to handle two cases:
    (A) User is on the home page (/) → smooth-scroll to section anchor
    (B) User is on a sub-page (/services/:slug, /privacy-policy etc.) → navigate to /#section then scroll

    Implementation:
    1. Import { Link, useNavigate, useLocation } from "react-router-dom"
    2. Remove the scrollToSection function that uses document.querySelector
    3. Replace it with a handleNavClick(href: string) function:
       ```typescript
       const location = useLocation();
       const navigate = useNavigate();

       const handleNavClick = (href: string) => {
         setIsMenuOpen(false);
         if (location.pathname === "/") {
           // On home page — direct scroll
           const el = document.querySelector(href);
           el?.scrollIntoView({ behavior: "smooth" });
         } else {
           // On sub-page — navigate to home with hash, browser will jump to anchor
           navigate("/" + href);
         }
       };
       ```
    4. Logo: change the motion.div wrapper to use a Link to="/" component
    5. "Book Appointment" button in top bar:
       - Same pattern: if on home, scroll to #appointment; if on sub-page, navigate("/#appointment")
    6. Mobile menu "Book Appointment" button: same as above
    7. Update navLinks to include an "Appointment" link:
       ```typescript
       const navLinks = [
         { name: "Home", href: "#home" },
         { name: "About Us", href: "#about" },
         { name: "Services", href: "#services" },
         { name: "Testimonials", href: "#testimonials" },
         { name: "Videos", href: "#videos" },
         { name: "Contact Us", href: "#contact" },
       ];
       ```
       Keep existing navLinks array as-is (these are all anchor links for home page sections).

    AVOID: Do not use window.location.href — always use React Router's useNavigate.
    AVOID: Do not add z-index issues — the mobile menu already uses AnimatePresence correctly, keep that.
    AVOID: The mobile menu toggle button must stay as a plain <button> (not a Link) — it just toggles state.
  </action>
  <verify>
    1. On home page (http://localhost:5173/): click "Services" → scrolls to #services section ✓
    2. On /services/cancer-pain: click "Services" → navigates to /#services ✓
    3. On /services/cancer-pain: click logo → navigates to / ✓
    4. On mobile (resize to < 1024px): hamburger appears, click it → mobile menu opens ✓
    5. On mobile /services/cancer-pain: click "Home" in mobile menu → navigates to / ✓
  </verify>
  <done>
    Navigation works correctly from all routes on all screen sizes.
    Logo is a link to home.
    Mobile hamburger opens/closes on all routes.
  </done>
</task>

</tasks>

<verification>
- [ ] Logo click from /services/:slug navigates to /
- [ ] Nav link click from /services/:slug navigates to /#section (not stays on same page with broken scroll)
- [ ] Mobile menu opens and closes on /services/:slug
- [ ] Mobile nav links work on sub-pages
- [ ] No TypeScript errors from new imports (useNavigate, useLocation, Link)
</verification>

<success_criteria>
- [ ] All navigation verified on both home and sub-pages
- [ ] No console errors about document.querySelector returning null
</success_criteria>
