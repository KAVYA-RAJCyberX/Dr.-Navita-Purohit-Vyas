// ─────────────────────────────────────────────────────────────────────────────
// Gallery Data
// ─────────────────────────────────────────────────────────────────────────────
// Add new items to the GALLERY_ITEMS array below.
// Use type "image" for photos and type "video" for YouTube embeds.
// For videos, provide the YouTube video ID (the part after ?v= in the URL).
// ─────────────────────────────────────────────────────────────────────────────

export type ImageItem = {
    type: "image";
    src: string;
    alt: string;
};

export type VideoItem = {
    type: "video";
    youtubeId: string;
    title: string;
    /** Optional thumbnail override — defaults to YouTube's HQ thumbnail */
    thumbnail?: string;
};

export type GalleryItem = ImageItem | VideoItem;

export const GALLERY_ITEMS: GalleryItem[] = [
    // ── Images ──────────────────────────────────────────────────────────────────
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1753699113788918.jpeg",
        alt: "Dr. Navita Purohit Vyas — clinic",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736137508712918.png",
        alt: "Pain management consultation",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736137502612918.png",
        alt: "USG-guided procedure",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736137493211918.png",
        alt: "Clinical consultation",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736137498152918.png",
        alt: "Patient care session",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736100942953918.png",
        alt: "Kokilaben Hospital facility",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736100952089918.png",
        alt: "Pain clinic equipment",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736100958063918.png",
        alt: "Rehabilitation session",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736100968982918.png",
        alt: "Dr. Navita with patient",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736100992128918.png",
        alt: "Clinic interior",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736101016600918.png",
        alt: "Medical consultation room",
    },
    {
        type: "image",
        src: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SLIDERIMAGE_1736101026486918.png",
        alt: "iCare clinic gallery",
    },

    // ── Videos ──────────────────────────────────────────────────────────────────
    // Replace the youtubeId values with real video IDs when available.
    // Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ → youtubeId: "dQw4w9WgXcQ"
    {
        type: "video",
        youtubeId: "PLACEHOLDER_VIDEO_1",
        title: "Understanding Pain Management — Dr. Navita Purohit Vyas",
    },
    {
        type: "video",
        youtubeId: "PLACEHOLDER_VIDEO_2",
        title: "PRP Therapy Explained",
    },
    {
        type: "video",
        youtubeId: "PLACEHOLDER_VIDEO_3",
        title: "Patient Success Story",
    },
];
