import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play, Images } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";

const INITIAL_COUNT = 9;
const LOAD_MORE_COUNT = 6;

// ─── Helpers ────────────────────────────────────────────────────────────────

function getYouTubeThumbnail(id: string) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

function isPlaceholder(id: string) {
  return id.startsWith("PLACEHOLDER_");
}

// ─── Card Components ─────────────────────────────────────────────────────────

const ImageCard = ({
  item,
  index,
  onClick,
}: {
  item: Extract<GalleryItem, { type: "image" }>;
  index: number;
  onClick: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }}
    onClick={onClick}
    className="group relative break-inside-avoid mb-4 rounded-2xl overflow-hidden cursor-pointer bg-white ring-1 ring-teal/10 shadow-card"
  >
    <img
      src={item.src}
      alt={item.alt}
      className="w-full h-auto block object-cover group-hover:scale-105 transition-transform duration-500"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-teal/0 group-hover:bg-teal/15 transition-colors duration-300 rounded-2xl" />
    {/* Hover label */}
    <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
      <span className="block text-xs font-medium text-white bg-teal/80 backdrop-blur-sm rounded-lg px-3 py-1.5 text-center truncate">
        {item.alt}
      </span>
    </div>
  </motion.div>
);

const VideoCard = ({
  item,
  index,
  onClick,
}: {
  item: Extract<GalleryItem, { type: "video" }>;
  index: number;
  onClick: () => void;
}) => {
  const thumbnail = item.thumbnail ?? getYouTubeThumbnail(item.youtubeId);
  const placeholder = isPlaceholder(item.youtubeId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }}
      onClick={onClick}
      className="group relative break-inside-avoid mb-4 rounded-2xl overflow-hidden cursor-pointer bg-white ring-1 ring-teal/10 shadow-card"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        {placeholder ? (
          <div className="w-full h-full bg-gradient-to-br from-teal-light to-teal/20 flex items-center justify-center">
            <Images className="w-10 h-10 text-teal/40" />
          </div>
        ) : (
          <img
            src={thumbnail}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        )}
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/90 shadow-glow flex items-center justify-center group-hover:scale-110 group-hover:bg-teal group-hover:text-white transition-all duration-300">
            <Play className="w-6 h-6 text-teal group-hover:text-white ml-0.5 transition-colors duration-300" fill="currentColor" />
          </div>
        </div>
        {/* Dark tint on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      {/* Title */}
      <div className="px-4 py-3">
        <p className="text-sm font-medium text-foreground/80 leading-snug line-clamp-2">
          {item.title}
        </p>
        {placeholder && (
          <span className="mt-1 inline-block text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded px-2 py-0.5">
            Video coming soon
          </span>
        )}
      </div>
    </motion.div>
  );
};

// ─── Lightbox ────────────────────────────────────────────────────────────────

type LightboxState =
  | { kind: "image"; index: number }
  | { kind: "video"; youtubeId: string; title: string }
  | null;

const Lightbox = ({
  state,
  allImageItems,
  onClose,
}: {
  state: LightboxState;
  allImageItems: Extract<GalleryItem, { type: "image" }>[];
  onClose: () => void;
}) => {
  const [imgIndex, setImgIndex] = useState<number>(
    state?.kind === "image" ? state.index : 0
  );

  useEffect(() => {
    if (state?.kind === "image") setImgIndex(state.index);
  }, [state]);

  const prev = useCallback(() => {
    setImgIndex((i) => (i - 1 + allImageItems.length) % allImageItems.length);
  }, [allImageItems.length]);

  const next = useCallback(() => {
    setImgIndex((i) => (i + 1) % allImageItems.length);
  }, [allImageItems.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (state?.kind === "image") {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, onClose, prev, next]);

  if (!state) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      {state.kind === "image" && (
        <>
          {/* Prev */}
          <button
            className="absolute left-3 md:left-6 p-2.5 rounded-full bg-white/10 hover:bg-teal text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <motion.img
            key={imgIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            src={allImageItems[imgIndex].src}
            alt={allImageItems[imgIndex].alt}
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
            {imgIndex + 1} / {allImageItems.length}
          </div>

          {/* Next */}
          <button
            className="absolute right-3 md:right-6 p-2.5 rounded-full bg-white/10 hover:bg-teal text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {state.kind === "video" && (
        <div
          className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl bg-black"
          onClick={(e) => e.stopPropagation()}
        >
          {isPlaceholder(state.youtubeId) ? (
            <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-teal-light to-teal/20 gap-4">
              <Play className="w-16 h-16 text-teal/40" />
              <p className="text-sm text-teal/70 font-medium">
                Video coming soon — {state.title}
              </p>
            </div>
          ) : (
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${state.youtubeId}?autoplay=1&rel=0`}
                title={state.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          <div className="px-4 py-3 bg-white">
            <p className="text-sm font-medium text-foreground/80">{state.title}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// ─── Main Section ─────────────────────────────────────────────────────────────

export const GallerySection = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  const visibleItems = GALLERY_ITEMS.slice(0, visibleCount);
  const hasMore = visibleCount < GALLERY_ITEMS.length;

  // Pre-computed list of only image items for lightbox prev/next
  const allImageItems = GALLERY_ITEMS.filter(
    (item): item is Extract<GalleryItem, { type: "image" }> => item.type === "image"
  );

  const loadMore = () => {
    setVisibleCount((c) => Math.min(c + LOAD_MORE_COUNT, GALLERY_ITEMS.length));
  };

  const handleItemClick = (item: GalleryItem, index: number) => {
    if (item.type === "image") {
      // Find this image's position within allImageItems
      const imgIndex = allImageItems.findIndex((img) => img.src === item.src);
      setLightbox({ kind: "image", index: imgIndex });
    } else {
      setLightbox({ kind: "video", youtubeId: item.youtubeId, title: item.title });
    }
  };

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-2 bg-teal-light text-teal text-sm font-medium rounded-full mb-4">
            Gallery
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Media &amp; Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our clinic, treatment facilities, and patient care
          </p>
        </motion.div>

        {/* Masonry grid — CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {visibleItems.map((item, index) =>
            item.type === "image" ? (
              <ImageCard
                key={item.src}
                item={item}
                index={index}
                onClick={() => handleItemClick(item, index)}
              />
            ) : (
              <VideoCard
                key={item.youtubeId}
                item={item}
                index={index}
                onClick={() => handleItemClick(item, index)}
              />
            )
          )}
        </div>

        {/* Load More */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-10"
          >
            <button
              onClick={loadMore}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-teal text-white font-medium text-sm shadow-glow hover:bg-teal-dark transition-colors duration-200 active:scale-95"
            >
              Load More
              <span className="text-teal-light text-xs">
                ({GALLERY_ITEMS.length - visibleCount} remaining)
              </span>
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            state={lightbox}
            allImageItems={allImageItems}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
