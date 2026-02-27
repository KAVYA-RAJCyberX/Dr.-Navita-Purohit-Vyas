// Social media configuration
// Fill in URLs when profiles are ready. Empty string = icon hidden from footer.
export const SOCIAL_LINKS = {
    facebook: "",   // e.g. "https://www.facebook.com/drnavitapurohitvyas"
    instagram: "",   // e.g. "https://www.instagram.com/drnavitavyas"
    linkedin: "",   // e.g. "https://www.linkedin.com/in/drnavitavyas"
    youtube: "",   // e.g. "https://www.youtube.com/@drnavitavyas"
} as const;

export type SocialPlatform = keyof typeof SOCIAL_LINKS;
