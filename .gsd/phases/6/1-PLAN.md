---
phase: 6
plan: 1
wave: 1
depends_on: ["2.2"]
files_modified:
  - src/config/social.ts
  - src/components/ContactSection.tsx
autonomous: true

must_haves:
  truths:
    - "src/config/social.ts exists and exports a SOCIAL_LINKS config object"
    - "Social icons with empty URLs are hidden — no href='#' rendered in HTML"
    - "When a URL is provided in config, the icon links correctly"
  artifacts:
    - "src/config/social.ts"
---

# Plan 6.1: Social Links Config + Footer Cleanup

<objective>
Replace the hardcoded `href="#"` social media links in the Footer with a config-driven
system. Icons whose URLs are empty are simply not rendered.

Purpose: Production sites must not have dead href="#" links. The config structure
lets Dr. Navita add real URLs when she's ready without touching component code.

Output: src/config/social.ts + updated Footer in ContactSection.tsx.
</objective>

<context>
Load for context:
- src/components/ContactSection.tsx  (Footer component with socialLinks array)
</context>

<tasks>

<task type="auto">
  <name>Create src/config/social.ts</name>
  <files>src/config/social.ts</files>
  <action>
    Create src/config/social.ts:

    ```typescript
    // Social media configuration
    // Fill in URLs when profiles are ready. Empty string = icon hidden.
    export const SOCIAL_LINKS = {
      facebook:  "",   // e.g. "https://www.facebook.com/drnavitapurohitvyas"
      instagram: "",   // e.g. "https://www.instagram.com/drnavitavyas"
      linkedin:  "",   // e.g. "https://www.linkedin.com/in/drnavitavyas"
      youtube:   "",   // e.g. "https://www.youtube.com/@drnavitavyas"
    } as const;

    export type SocialPlatform = keyof typeof SOCIAL_LINKS;
    ```

    AVOID: Do not use environment variables (VITE_*) for social links — these are
    public URLs that belong in a config file, not env vars.
  </action>
  <verify>PowerShell: Test-Path "src/config/social.ts" → True</verify>
  <done>src/config/social.ts exists and exports SOCIAL_LINKS with 4 keys.</done>
</task>

<task type="auto">
  <name>Update Footer in ContactSection.tsx to use social config</name>
  <files>src/components/ContactSection.tsx</files>
  <action>
    In the Footer component within ContactSection.tsx:

    1. Import SOCIAL_LINKS from "@/config/social"
    2. Remove the local `socialLinks` array (the one with href: "#")
    3. Build a filtered social links list from SOCIAL_LINKS:

    ```tsx
    import { SOCIAL_LINKS } from "@/config/social";
    import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

    const socialConfig = [
      { key: "facebook" as const,  icon: Facebook,  label: "Facebook"  },
      { key: "instagram" as const, icon: Instagram, label: "Instagram" },
      { key: "linkedin" as const,  icon: Linkedin,  label: "LinkedIn"  },
      { key: "youtube" as const,   icon: Youtube,   label: "YouTube"   },
    ];

    // Only render icons where a URL is configured
    const activeSocialLinks = socialConfig.filter(s => SOCIAL_LINKS[s.key]);
    ```

    4. In the Footer JSX, replace the socialLinks.map with activeSocialLinks.map:
    ```tsx
    {activeSocialLinks.length > 0 && (
      <div className="flex gap-3">
        {activeSocialLinks.map((social) => (
          <a
            key={social.label}
            href={SOCIAL_LINKS[social.key]}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-teal transition-colors"
            aria-label={social.label}
          >
            <social.icon className="w-5 h-5" />
          </a>
        ))}
      </div>
    )}
    ```

    AVOID: Do not render <a href=""> (empty href) — the filter(s => SOCIAL_LINKS[s.key])
    ensures icons are hidden when URL is empty string.
    AVOID: Do not hardcode any social URL in this file — all URLs come from config.
  </action>
  <verify>
    Run npm run dev. Open home page. Footer social icon section:
    - Since all SOCIAL_LINKS are empty, no social icons render (clean, no dead links)
    - Set SOCIAL_LINKS.instagram = "https://instagram.com" in config → Instagram icon appears
    - Reset to empty string after testing
  </verify>
  <done>Footer shows no social icons when URLs are empty. Shows icons when URLs are set. No href="#" remains for social links.</done>
</task>

</tasks>

<verification>
- [ ] grep -r "href=\"#\"" src/ → no results for social links
- [ ] src/config/social.ts exports SOCIAL_LINKS
- [ ] With empty config, Footer renders no social icon links
</verification>

<success_criteria>
- [ ] No href="#" for social icons
- [ ] Config-driven: adding a URL in social.ts shows the icon without any component change
</success_criteria>
