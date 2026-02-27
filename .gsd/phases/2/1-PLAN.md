---
phase: 2
plan: 1
wave: 1
depends_on: ["1.1", "1.2"]
files_modified:
  - src/App.tsx
  - src/pages/ServiceDetailPage.tsx
  - src/components/ServicesSection.tsx
autonomous: true

must_haves:
  truths:
    - "App.tsx has routes for /, /services/:slug, /privacy-policy, /terms"
    - "Navigating to /services/cancer-pain renders ServiceDetailPage with correct content"
    - "ServicesSection cards are clickable Links to /services/:slug"
    - "A 404 page still catches unknown routes"
  artifacts:
    - "src/pages/ServiceDetailPage.tsx"
---

# Plan 2.1: App Router Setup + ServiceDetailPage

<objective>
Wire up multi-page routing. Update App.tsx with all new routes, create
ServiceDetailPage that reads from the services data layer, and convert
ServicesSection cards from static divs to React Router Links.

Purpose: This is the core architectural shift from SPA to multi-page.
Output: All 16 service URLs resolve. Cards navigate to detail pages.
</objective>

<context>
Load for context:
- .gsd/SPEC.md (Architecture Changes section)
- src/App.tsx
- src/components/ServicesSection.tsx
- src/data/services.ts
- src/pages/Index.tsx
- src/pages/NotFound.tsx
</context>

<tasks>

<task type="auto">
  <name>Update App.tsx with new routes + HelmetProvider</name>
  <files>src/App.tsx</files>
  <action>
    Update src/App.tsx to:
    1. Import HelmetProvider from "react-helmet-async"
    2. Import the new pages: ServiceDetailPage, PrivacyPolicyPage, TermsPage
    3. Wrap the entire app with HelmetProvider (outermost provider, above QueryClientProvider)
    4. Add routes:
       - /services/:slug → ServiceDetailPage
       - /privacy-policy → PrivacyPolicyPage
       - /terms → TermsPage
       - Keep existing / → Index and * → NotFound

    Final structure:
    ```tsx
    import { HelmetProvider } from "react-helmet-async";
    // ... other imports
    const queryClient = new QueryClient();
    const App = () => (
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    );
    ```

    AVOID: Do not remove existing providers (QueryClientProvider, TooltipProvider, Toaster, Sonner).
    AVOID: HelmetProvider must be the outermost wrapper — react-helmet-async requires this.
  </action>
  <verify>npx tsc --noEmit (no TypeScript errors on App.tsx)</verify>
  <done>App.tsx compiles and has 5 routes: /, /services/:slug, /privacy-policy, /terms, *</done>
</task>

<task type="auto">
  <name>Create ServiceDetailPage.tsx</name>
  <files>src/pages/ServiceDetailPage.tsx</files>
  <action>
    Create src/pages/ServiceDetailPage.tsx:

    - useParams() to get :slug
    - Call getServiceBySlug(slug) from src/data/services.ts
    - If not found: render a "Service not found" message with a link back to /#services
    - If found: render a full detail page layout:
      * Header component (imported, same as home page)
      * Hero section: service.image as background, service.name as h1, service.shortDescription
      * Main content section:
        - service.fullDescription as a paragraph
        - Benefits list (service.benefits as a <ul> with checkmark icons from lucide-react)
      * A call-to-action section linking to /#appointment ("Book a Consultation")
      * Footer component (imported from ContactSection)
    - Helmet tag with: title={service.seoTitle}, meta description={service.seoDescription}
    - Use existing Tailwind + teal design system classes to match site aesthetic

    AVOID: Do not import or re-render the full Index page sections (AboutSection, TestimonialsSection etc.) — this page has its own focused layout.
    AVOID: Do not hardcode service data — always read from getServiceBySlug().
  </action>
  <verify>Navigate to http://localhost:5173/services/cancer-pain in the browser — page renders with "Cancer Pain" content and "Book a Consultation" CTA</verify>
  <done>All 16 /services/:slug URLs render their respective content. Unknown slugs show "not found" message. Page title changes per service.</done>
</task>

<task type="auto">
  <name>Update ServicesSection.tsx to use Link navigation</name>
  <files>src/components/ServicesSection.tsx</files>
  <action>
    In src/components/ServicesSection.tsx:
    1. Import { Link } from "react-router-dom"
    2. Import { SERVICE_LIST } from "@/data/services" — replace the local `services` array entirely with SERVICE_LIST
    3. Change the card wrapper from a plain motion.div to a motion.div containing a Link:
       - The entire card div becomes a Link to={`/services/${service.slug}`}
       - Or wrap just the "Learn More" button: change `<button>` to `<Link to={...}>` 
       - Preferred: make the entire card a clickable Link (wrap in `<Link>` with className="block group ...")
    4. Remove the local `services` array from this file — use SERVICE_LIST from data layer

    AVOID: Do not duplicate the services array — it must come from src/data/services.ts only.
    AVOID: Do not break the animation classes — keep all framer-motion props on motion.div,
    just add Link as the navigation wrapper or replace the static button.
  </action>
  <verify>Click any service card on the home page → navigates to /services/{slug}</verify>
  <done>All 16 service cards navigate to their detail page. No local services array in ServicesSection.tsx.</done>
</task>

</tasks>

<verification>
- [ ] http://localhost:5173/services/cancer-pain renders correctly
- [ ] http://localhost:5173/services/prp-therapy returns "not found" (invalid slug)
- [ ] Clicking a service card on home page navigates to the correct detail URL
- [ ] Browser back button returns to home page
- [ ] npm run build succeeds (no missing import errors)
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] 16 valid service slugs all resolve to their correct detail page
</success_criteria>
