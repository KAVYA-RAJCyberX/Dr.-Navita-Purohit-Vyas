// Social media configuration
// Fill in URLs when profiles are ready. Empty string = icon hidden from footer.
export const SOCIAL_LINKS = {
    facebook: "",   // e.g. "https://www.facebook.com/drnavitapurohitvyas"
    instagram: "https://www.instagram.com/vyas_navita/",   // e.g. "https://www.instagram.com/drnavitavyas"
    linkedin: "https://www.linkedin.com/in/navita-vyas-280003168/",   // e.g. "https://www.linkedin.com/in/drnavitavyas"
    youtube: "",   // e.g. "https://www.youtube.com/@drnavitavyas"
} as const;

export type SocialPlatform = keyof typeof SOCIAL_LINKS;
