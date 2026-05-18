"use client";

/**
 * CmsReadyGallery — Sanity.io CMS-ready gallery component
 *
 * Sanity Schema (sanity/schemas/galleryImage.ts):
 * export default {
 *   name: 'galleryImage', title: 'Gallery Image', type: 'document',
 *   fields: [
 *     { name: 'title',    title: 'Title',    type: 'string' },
 *     { name: 'category', title: 'Category', type: 'string',
 *       options: { list: ['Wedding','Reception','Corporate','Decor'] } },
 *     { name: 'image',    title: 'Image',    type: 'image',
 *       options: { hotspot: true } },
 *     { name: 'span',     title: 'Grid Span',type: 'string',
 *       options: { list: ['normal','wide','tall'] } },
 *   ]
 * }
 *
 * GROQ query: *[_type == "galleryImage"] { title, category, "src": image.asset->url, span }
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

// GalleryImage — replace with Sanity fetch in production
interface GalleryImage {
  id:       number;
  src:      string;
  alt:      string;
  category: "Wedding" | "Reception" | "Corporate" | "Decor";
  span:     "normal" | "wide" | "tall";
}

const images: GalleryImage[] = [
  { id: 1, src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80", alt: "Grand Wedding Setup",       category: "Wedding",   span: "wide" },
  { id: 2, src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700&q=80", alt: "Elegant Dining Hall",       category: "Reception", span: "tall" },
  { id: 3, src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=700&q=80", alt: "Floral Decor Details",      category: "Decor",     span: "normal" },
  { id: 4, src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80", alt: "Event Lighting Setup",      category: "Corporate", span: "wide" },
  { id: 5, src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&q=80", alt: "Celebration Moments",      category: "Wedding",   span: "normal" },
  { id: 6, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80", alt: "Dining Hall Setup", category: "Reception", span: "normal" },
  { id: 7, src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=700&q=80", alt: "Outdoor Mandap Setup",     category: "Wedding",   span: "normal" },
  { id: 8, src: "https://images.unsplash.com/photo-1544919982-b61976f0ba43?w=700&q=80", alt: "Corporate Event Stage",    category: "Corporate", span: "normal" },
];

const TABS = ["All", "Wedding", "Reception", "Corporate", "Decor"] as const;

const spanClass: Record<string, string> = {
  wide:   "col-span-2",
  tall:   "row-span-2",
  normal: "",
};

export default function CmsReadyGallery() {
  const [activeTab,   setActiveTab]   = useState<typeof TABS[number]>("All");
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  const filtered = activeTab === "All"
    ? images
    : images.filter((img) => img.category === activeTab);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-brand-accent text-sm uppercase tracking-widest mb-3 font-medium">Moments Captured</p>
          <h2 className="section-title mb-4">Our Gallery</h2>
          <p className="section-subtitle mx-auto">
            A glimpse into the magical events hosted at Yamuna Lawn &amp; Hall.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 flex-wrap mb-10">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "text-brand-dark"
                  : "text-brand-light opacity-60 hover:opacity-100 bg-white/5 border border-white/10"
              }`}
              style={activeTab === tab ? { background: "linear-gradient(135deg, #c9a96e, #e8c98a)" } : {}}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]"
        >
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.35 }}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer bg-white/5 border border-white/10 ${spanClass[img.span]}`}
                onClick={() => setLightboxImg(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-dark/30 group-hover:bg-transparent transition-all duration-500" />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-8 h-8 text-white drop-shadow-lg" />
                  <span className="mt-2 bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md font-medium">
                    {img.alt}
                  </span>
                </div>
                {/* Category badge */}
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(201,169,110,0.25)", border: "1px solid rgba(201,169,110,0.4)", color: "#e8c98a" }}>
                  {img.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: "rgba(5, 5, 15, 0.95)" }}
            onClick={() => setLightboxImg(null)}
          >
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightboxImg.src} alt={lightboxImg.alt} className="w-full h-full object-contain" />
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-serif text-lg font-semibold">{lightboxImg.alt}</p>
                <p className="text-xs text-brand-accent uppercase tracking-wider mt-1">{lightboxImg.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
