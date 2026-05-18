"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AreaInfo {
  id:          string;
  name:        string;
  capacity:    string;
  dimensions:  string;
  description: string;
  imageUrl:    string;
  x: number; y: number; w: number; h: number;
  fillActive:  string;
  fillIdle:    string;
  stroke:      string;
  isLabel?:    boolean; // non-hoverable label-only areas (stage)
}

const areas: AreaInfo[] = [
  {
    id:          "parking",
    name:        "Parking Space",
    capacity:    "200+ Vehicles",
    dimensions:  "Full width strip",
    description: "Dedicated parking area running along the front of the venue for convenient guest access.",
    imageUrl:    "/lawn.png",
    x: 110, y: 30, w: 500, h: 45,
    fillActive:  "rgba(255, 255, 255, 0.15)",
    fillIdle:    "rgba(255, 255, 255, 0.04)",
    stroke:      "rgba(255,255,255,0.25)",
  },
  {
    id:          "shed",
    name:        "Shed",
    capacity:    "Storage & Utility",
    dimensions:  "20 ft × 30 ft",
    description: "Utility shed used for storage of event equipment, decor materials, and backup supplies.",
    imageUrl:    "/hall-real.jpg",
    x: 40, y: 90, w: 60, h: 115,
    fillActive:  "rgba(180, 160, 120, 0.3)",
    fillIdle:    "rgba(180, 160, 120, 0.06)",
    stroke:      "rgba(180, 160, 120, 0.4)",
  },
  {
    id:          "hall",
    name:        "Wedding Hall",
    capacity:    "200 – 800 Guests",
    dimensions:  "100 ft × 60 ft (6,000 sq.ft)",
    description: "The main indoor banquet hall featuring elegant draping, crystal chandeliers, and premium acoustics for grand celebrations.",
    imageUrl:    "/hall-enhanced.jpg",
    x: 115, y: 90, w: 290, h: 145,
    fillActive:  "rgba(201, 169, 110, 0.35)",
    fillIdle:    "rgba(201, 169, 110, 0.1)",
    stroke:      "rgba(201, 169, 110, 0.7)",
  },
  {
    id:          "kitchen",
    name:        "Kitchen",
    capacity:    "Staff Area",
    dimensions:  "25 ft × 20 ft",
    description: "Fully equipped kitchen space connected to the dining hall for seamless food preparation and service.",
    imageUrl:    "/hall-real.jpg",
    x: 40, y: 250, w: 65, h: 65,
    fillActive:  "rgba(255, 180, 80, 0.3)",
    fillIdle:    "rgba(255, 180, 80, 0.06)",
    stroke:      "rgba(255, 180, 80, 0.5)",
  },
  {
    id:          "dining",
    name:        "Dining Hall",
    capacity:    "300 – 500 Guests",
    dimensions:  "80 ft × 35 ft (2,800 sq.ft)",
    description: "Spacious dining area directly connected to both the kitchen and the wedding hall for smooth event flow.",
    imageUrl:    "/hall-enhanced.jpg",
    x: 115, y: 250, w: 290, h: 80,
    fillActive:  "rgba(201, 169, 110, 0.35)",
    fillIdle:    "rgba(201, 169, 110, 0.08)",
    stroke:      "rgba(201, 169, 110, 0.6)",
  },
  {
    id:          "lawn",
    name:        "The Grand Lawn",
    capacity:    "1,000 – 2,000 Guests",
    dimensions:  "200 ft × 120 ft (24,000 sq.ft)",
    description: "Expansive open-air lawn perfect for grand receptions, mandap ceremonies, and large outdoor celebrations.",
    imageUrl:    "/lawn.png",
    x: 430, y: 90, w: 290, h: 240,
    fillActive:  "rgba(60, 140, 76, 0.3)",
    fillIdle:    "rgba(60, 140, 76, 0.06)",
    stroke:      "rgba(120, 200, 120, 0.5)",
  },
];

export default function InteractiveVenueMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const hovered = hoveredId ? areas.find((a) => a.id === hoveredId) : null;

  return (
    <section id="map" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,169,110,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-accent text-sm uppercase tracking-widest mb-3 font-medium">Layout</p>
          <h2 className="section-title mb-4">Interactive Venue Map</h2>
          <p className="section-subtitle mx-auto">
            Hover over any area to explore capacities, dimensions, and a photo preview.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          {/* Map Container */}
          <div className="glass-card p-4 md:p-8 overflow-hidden">
            <svg
              viewBox="0 0 780 370"
              className="w-full h-auto"
              style={{ maxHeight: "520px" }}
            >
              {/* Grid pattern */}
              <defs>
                <pattern id="venue-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeOpacity="0.04" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#venue-grid)" />

              {/* ─── Hoverable Area Rects ─── */}
              {areas.map((area) => (
                <g
                  key={area.id}
                  onMouseEnter={() => setHoveredId(area.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={area.x} y={area.y}
                    width={area.w} height={area.h}
                    rx="4"
                    fill={hoveredId === area.id ? area.fillActive : area.fillIdle}
                    stroke={area.stroke}
                    strokeWidth={hoveredId === area.id ? 2.5 : 1.5}
                    style={{ transition: "fill 0.3s ease, stroke-width 0.2s ease" }}
                  />
                  <text
                    x={area.x + area.w / 2}
                    y={area.y + area.h / 2 + (area.id === "parking" ? 1 : 5)}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize={area.id === "parking" || area.id === "shed" || area.id === "kitchen" ? "10" : "13"}
                    fontFamily="'Playfair Display', serif"
                    fontWeight="600"
                    opacity={hoveredId === area.id ? 0.95 : 0.4}
                    style={{ transition: "opacity 0.3s", pointerEvents: "none" }}
                  >
                    {area.name}
                  </text>
                </g>
              ))}

              {/* ─── Stage inside Wedding Hall ─── */}
              <rect x="125" y="100" width="40" height="35" rx="3"
                fill="rgba(201,169,110,0.15)" stroke="rgba(201,169,110,0.4)" strokeWidth="1" />
              <text x="145" y="122" textAnchor="middle" fill="currentColor"
                fontSize="8" fontWeight="500" opacity="0.5"
                style={{ pointerEvents: "none" }}>
                Stage
              </text>

              {/* ─── Stage inside Lawn ─── */}
              <rect x="660" y="130" width="45" height="40" rx="3"
                fill="rgba(120,200,120,0.12)" stroke="rgba(120,200,120,0.35)" strokeWidth="1" />
              <text x="682" y="155" textAnchor="middle" fill="currentColor"
                fontSize="8" fontWeight="500" opacity="0.5"
                style={{ pointerEvents: "none" }}>
                Stage
              </text>

              {/* ─── Door / Passage Indicators ─── */}
              {/* Shed → Wedding Hall */}
              <rect x="98" y="130" width="19" height="5" rx="2" fill="rgba(201,169,110,0.5)" />

              {/* Kitchen → Dining Hall */}
              <rect x="103" y="275" width="14" height="5" rx="2" fill="rgba(255,180,80,0.5)" />

              {/* Wedding Hall ↔ Dining Hall (internal passage) - Made smaller */}
              <rect x="255" y="233" width="10" height="19" rx="1" fill="rgba(201,169,110,0.45)" />

              {/* Wedding Hall → Lawn (main passage) */}
              <rect x="403" y="140" width="29" height="18" rx="2" fill="rgba(201,169,110,0.45)" />

              {/* Dining Hall → Lawn */}
              <rect x="403" y="280" width="29" height="14" rx="2" fill="rgba(201,169,110,0.35)" />

              {/* ─── Entrance Labels on passages ─── */}
              <text x="418" y="133" textAnchor="middle" fill="currentColor"
                fontSize="7" fontWeight="500" opacity="0.35"
                style={{ pointerEvents: "none" }}>
                entrance
              </text>

              {/* ─── Compass rose ─── */}
              <g transform="translate(745, 345)">
                <circle cx="0" cy="0" r="16" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <text x="0" y="-5" textAnchor="middle" fill="currentColor" fontSize="8" opacity="0.4">N</text>
                <path d="M 0 0 L 0 -11" stroke="rgba(201,169,110,0.8)" strokeWidth="1.5" />
                <path d="M 0 0 L 0 11"  stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              </g>
            </svg>
          </div>

          {/* Tooltip */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                key={hovered.id}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                transition={{ duration: 0.22 }}
                className="absolute top-4 right-4 md:right-8 w-72 rounded-2xl overflow-hidden shadow-glass border border-white/15 pointer-events-none z-10"
                style={{ background: "rgba(18, 18, 31, 0.96)" }}
              >
                {/* Thumbnail */}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={hovered.imageUrl}
                    alt={hovered.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/80 to-transparent" />
                  <span className="absolute bottom-3 left-3 font-serif text-sm font-bold text-white drop-shadow">
                    {hovered.name}
                  </span>
                </div>

                {/* Info */}
                <div className="p-4 space-y-2.5">
                  <p className="text-xs opacity-60 leading-relaxed">{hovered.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 rounded-lg p-2.5">
                      <p className="text-[10px] uppercase tracking-wider opacity-40 mb-0.5">Capacity</p>
                      <p className="text-xs font-semibold text-brand-accent">{hovered.capacity}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2.5">
                      <p className="text-[10px] uppercase tracking-wider opacity-40 mb-0.5">Dimensions</p>
                      <p className="text-xs font-semibold">{hovered.dimensions}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
