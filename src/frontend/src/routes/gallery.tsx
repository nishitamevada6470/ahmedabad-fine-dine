import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

type GalleryCategory = "All" | "Dishes" | "Ambiance" | "Events";

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, "All">;
}

const GALLERY_ITEMS: GalleryImage[] = [
  {
    src: "/assets/generated/hero-restaurant.dim_1920x1080.jpg",
    alt: "Suvarna grand dining hall",
    title: "The Grand Hall",
    description:
      "Our main dining room — bathed in warm candlelight, draped in ivory linen and gold accents. Where every meal becomes a memory.",
    category: "Ambiance",
  },
  {
    src: "/assets/generated/gallery-ambiance.dim_800x600.jpg",
    alt: "Suvarna intimate table setting",
    title: "A Table for Two",
    description:
      "Each table is dressed with Wedgwood crystal, fresh garden florals, and bespoke silverware imported from Rajasthan.",
    category: "Ambiance",
  },
  {
    src: "/assets/generated/gallery-dining.dim_800x600.jpg",
    alt: "Fine dining experience at Suvarna",
    title: "An Evening at Suvarna",
    description:
      "Guests gathered under our barrel-vaulted ceiling for an evening of curated Awadhi cuisine, live classical sitar, and unhurried elegance.",
    category: "Events",
  },
  {
    src: "/assets/generated/dish-raan-suvarna.dim_800x600.jpg",
    alt: "Raan-e-Suvarna signature lamb",
    title: "Raan-e-Suvarna",
    description:
      "Slow-roasted whole leg of lamb, marinated for 48 hours in royal Mughal spices, served over saffron biryani with pomegranate reduction.",
    category: "Dishes",
  },
  {
    src: "/assets/generated/dish-galouti-kebab.dim_800x600.jpg",
    alt: "Truffle Galouti Kebab",
    title: "Truffle Galouti Kebab",
    description:
      "A Lucknowi legend elevated — minced lamb with 52 secret spices, folded with Italian black truffle, served on warqi paratha.",
    category: "Dishes",
  },
  {
    src: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    alt: "Shahi Paneer Tikka",
    title: "Shahi Paneer Tikka",
    description:
      "Fresh cottage cheese marinated in saffron cream and cardamom, kissed in our tandoor and finished with a drizzle of house-made pomegranate chutney.",
    category: "Dishes",
  },
  {
    src: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    alt: "Dal Bukhara Heritage",
    title: "Dal Bukhara Heritage",
    description:
      "Whole black lentils simmered over a wood-fire for 18 continuous hours. A dish that defines Suvarna — rich, smoky, and deeply soulful.",
    category: "Dishes",
  },
  {
    src: "/assets/generated/chef-plating.dim_800x600.jpg",
    alt: "Chef Vikram Rao in the kitchen",
    title: "The Artisan at Work",
    description:
      "Executive Chef Vikram Rao — trained in Paris and Mumbai — brings precision and poetry to every composition that leaves our kitchen.",
    category: "Events",
  },
  {
    src: "/assets/generated/dish-desserts.dim_800x600.jpg",
    alt: "Dessert tableau at Suvarna",
    title: "The Sweet Finale",
    description:
      "Our dessert ritual: Kesari Panna Cotta with pistachio crumble, Gulab Jamun Soufflé, and a miniature Kesar Mango Kulfi to close the evening.",
    category: "Dishes",
  },
];

const CATEGORIES: GalleryCategory[] = ["All", "Dishes", "Ambiance", "Events"];

const CATEGORY_COLORS: Record<Exclude<GalleryCategory, "All">, string> = {
  Dishes: "bg-accent/90 text-accent-foreground border-accent",
  Ambiance: "bg-secondary text-secondary-foreground border-secondary",
  Events: "bg-primary/90 text-primary-foreground border-primary",
};

function ImageCard({
  item,
  index,
  onOpen,
}: {
  item: GalleryImage;
  index: number;
  onOpen: (index: number) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.button
      type="button"
      className="break-inside-avoid w-full group relative overflow-hidden rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      onClick={() => onOpen(index)}
      data-ocid={`gallery.item.${index + 1}`}
      aria-label={`View ${item.title}`}
    >
      {/* Skeleton shimmer */}
      {!loaded && (
        <div className="w-full aspect-[4/3] rounded-xl bg-muted animate-pulse" />
      )}

      <img
        src={item.src}
        alt={item.alt}
        onLoad={() => setLoaded(true)}
        className={`w-full h-auto object-cover rounded-xl group-hover:scale-[1.04] transition-transform duration-700 ease-out ${
          loaded ? "opacity-100" : "opacity-0 absolute inset-0"
        } transition-opacity duration-500`}
      />

      {/* Gradient overlay + caption on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-xl flex flex-col justify-end p-4 gap-2">
        {/* Category badge */}
        <span
          className={`self-start text-[10px] font-body font-medium tracking-widest uppercase px-2.5 py-1 rounded-full border backdrop-blur-sm ${CATEGORY_COLORS[item.category]}`}
        >
          {item.category}
        </span>
        <p className="text-sm font-body text-primary-foreground leading-snug line-clamp-2 text-left">
          {item.title}
        </p>
      </div>
    </motion.button>
  );
}

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + filtered.length) % filtered.length : 0,
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : 0));
  }, [filtered.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <div data-ocid="gallery.page">
      {/* Page Header */}
      <div className="bg-card border-b border-border py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="space-y-4"
        >
          <p className="text-xs font-body tracking-[0.35em] text-accent uppercase">
            Suvarna · Ahmedabad
          </p>
          <h1 className="font-display text-6xl md:text-7xl text-foreground leading-none">
            Gallery
          </h1>
          <div className="h-px w-20 bg-accent mx-auto opacity-70" />
          <p className="text-muted-foreground font-body max-w-md mx-auto text-base leading-relaxed">
            A curated glimpse into the world of Suvarna — our spaces, our
            cuisine, and the moments we create together.
          </p>
        </motion.div>
      </div>

      {/* Category Filter Tabs */}
      <div className="sticky top-[64px] z-30 bg-background/95 backdrop-blur-md border-b border-border">
        <div
          className="max-w-7xl mx-auto px-6 py-4 flex gap-2 overflow-x-auto scrollbar-hide"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2 text-sm font-body rounded-full border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                activeCategory === cat
                  ? "bg-accent text-accent-foreground border-accent shadow-sm"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-accent/40 bg-transparent"
              }`}
              data-ocid={`gallery.filter.${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto shrink-0 self-center text-xs text-muted-foreground font-body tabular-nums pr-1">
            {filtered.length} {filtered.length === 1 ? "photo" : "photos"}
          </span>
        </div>
      </div>

      {/* Masonry Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            {filtered.map((item, i) => (
              <ImageCard
                key={item.src}
                item={item}
                index={i}
                onOpen={openLightbox}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-foreground/[0.95]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            aria-label={`Photo: ${filtered[lightboxIndex].title}`}
            data-ocid="gallery.lightbox"
          >
            <motion.div
              className="relative w-full max-w-5xl flex flex-col items-center gap-5"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative w-full flex justify-center">
                <img
                  src={filtered[lightboxIndex].src}
                  alt={filtered[lightboxIndex].alt}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />

                {/* Close button */}
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="absolute -top-3 -right-3 md:top-2 md:right-2 w-10 h-10 flex items-center justify-center rounded-full border border-border/40 bg-foreground/30 text-primary-foreground hover:bg-foreground/55 transition-smooth backdrop-blur-sm"
                  aria-label="Close lightbox (Escape)"
                  data-ocid="gallery.lightbox.close_button"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Prev button */}
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 md:-left-14 w-11 h-11 flex items-center justify-center rounded-full border border-accent/50 bg-foreground/25 text-accent hover:bg-foreground/45 hover:border-accent transition-smooth backdrop-blur-sm"
                  aria-label="Previous image (left arrow)"
                  data-ocid="gallery.lightbox.prev_button"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Next button */}
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 md:-right-14 w-11 h-11 flex items-center justify-center rounded-full border border-accent/50 bg-foreground/25 text-accent hover:bg-foreground/45 hover:border-accent transition-smooth backdrop-blur-sm"
                  aria-label="Next image (right arrow)"
                  data-ocid="gallery.lightbox.next_button"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption area */}
              <div className="text-center max-w-xl space-y-1.5 px-4">
                <div className="flex items-center justify-center gap-3">
                  <span
                    className={`text-[10px] font-body font-medium tracking-widest uppercase px-2.5 py-1 rounded-full border ${CATEGORY_COLORS[filtered[lightboxIndex].category]}`}
                  >
                    {filtered[lightboxIndex].category}
                  </span>
                  <span className="text-xs text-muted-foreground font-body tabular-nums">
                    {lightboxIndex + 1} / {filtered.length}
                  </span>
                </div>
                <h2 className="font-display text-2xl text-primary-foreground">
                  {filtered[lightboxIndex].title}
                </h2>
                <p className="text-sm font-body text-primary-foreground/70 leading-relaxed">
                  {filtered[lightboxIndex].description}
                </p>
              </div>

              {/* Keyboard hint */}
              <p className="text-[11px] text-primary-foreground/30 font-mono tracking-wider">
                ← → Navigate &nbsp;·&nbsp; Esc Close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
