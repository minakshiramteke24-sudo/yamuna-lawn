"use client";

import { motion } from "framer-motion";
import { Users, Maximize, Snowflake, Music, Wind, TreePine, ArrowRight } from "lucide-react";
import Image from "next/image";

const venues = [
  {
    id: "grand-lawn",
    name: "The Grand Yamuna Lawn",
    tag: "Outdoor Setup",
    description:
      "A lush, expansive open-air space perfect for grand evening receptions, traditional mandap ceremonies, and star-lit celebrations.",
    capacity: "Up to 2000 Guests",
    area: "45,000 sq.ft",
    price: "Starting at ₹40,000",
    image: "/lawn.png",
    features: [
      { icon: Wind,     label: "Open Air" },
      { icon: TreePine, label: "Lush Greenery" },
      { icon: Users,    label: "Valet Parking" },
    ],
    accent: "#3a7a4c",
  },
  {
    id: "yamuna-hall",
    name: "The Royal Banquet Hall",
    tag: "Indoor Setup",
    description:
      "An opulent indoor setting featuring crystal chandeliers, sophisticated ivory and gold decor, and climate control for year-round comfort.",
    capacity: "Up to 800 Guests",
    area: "12,000 sq.ft",
    price: "Starting at ₹60,000",
    image: "/hall-enhanced.jpg",
    features: [
      { icon: Snowflake, label: "Fully AC" },
      { icon: Music,     label: "Acoustic System" },
      { icon: Maximize,  label: "12,000 sq.ft" },
    ],
    accent: "#7a4a3a",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden:   { opacity: 0, y: 40 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

interface VenueCardsProps {
  onBookingOpen: (venue?: string) => void;
}

export default function VenueCards({ onBookingOpen }: VenueCardsProps) {
  return (
    <section id="venues" className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-accent text-sm uppercase tracking-widest mb-3 font-medium">Our Spaces</p>
          <h2 className="section-title mb-4">Discover Our Premium Venues</h2>
          <p className="section-subtitle mx-auto">
            Choose from our elegantly designed indoor hall or our sprawling outdoor lawn — each offering
            a unique ambiance for your perfect celebration.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-10"
        >
          {venues.map((venue) => (
            <motion.div
              key={venue.id}
              variants={itemVariants}
              className="group glass-card overflow-hidden hover:border-brand-accent/40 transition-all duration-500 hover:shadow-gold"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
                  style={{ background: "rgba(201,169,110,0.2)", border: "1px solid rgba(201,169,110,0.4)", color: "#c9a96e" }}>
                  {venue.tag}
                </span>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Body */}
              <div className="p-8">
                <h3 className="text-3xl font-serif font-semibold mb-3 group-hover:text-brand-accent transition-colors">
                  {venue.name}
                </h3>
                <p className="opacity-60 mb-6 text-sm leading-relaxed min-h-[56px]">{venue.description}</p>

                {/* Feature Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {venue.features.map(({ icon: Icon, label }) => (
                    <span key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
                      <Icon className="w-3.5 h-3.5 text-brand-accent" strokeWidth={1.5} />
                      {label}
                    </span>
                  ))}
                </div>

                {/* Stats row */}
                <div className="flex gap-6 mb-8 pb-6 border-b border-white/10">
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-40 mb-1">Capacity</p>
                    <p className="font-semibold text-sm">{venue.capacity}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-40 mb-1">Area</p>
                    <p className="font-semibold text-sm">{venue.area}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-40 mb-1">Pricing</p>
                    <p className="font-semibold text-sm text-brand-accent">{venue.price}</p>
                  </div>
                </div>

                <button
                  onClick={() => onBookingOpen(venue.name)}
                  className="inline-flex items-center gap-2 font-semibold text-brand-accent group-hover:gap-4 transition-all duration-300"
                >
                  Inquire Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
