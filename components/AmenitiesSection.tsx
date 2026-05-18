"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, Wand2, BedDouble, Car } from "lucide-react";

const amenities = [
  {
    icon: UtensilsCrossed,
    title: "Spacious Dining Hall",
    description:
      "A dedicated, well-ventilated dining hall with ample seating, seamlessly connected to the kitchen area — perfect for serving your guests in comfort.",
  },
  {
    icon: Wand2,
    title: "Bespoke Decor",
    description:
      "Customised floral arrangements and thematic decorations designed by our in-house artists to match your exact vision and colour palette.",
  },
  {
    icon: BedDouble,
    title: "Luxury Bridal Suites",
    description:
      "Spacious, air-conditioned dressing rooms for the bride, groom, and family — stocked with mirrors, vanity lighting, and premium amenities.",
  },
  {
    icon: Car,
    title: "Ample Parking & Valet",
    description:
      "Secure parking for 500+ vehicles with professional valet services, ensuring your guests arrive and depart with ease and comfort.",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.03] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #c9a96e 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-accent text-sm uppercase tracking-widest mb-3 font-medium">
            Why Choose Us
          </p>
          <h2 className="section-title mb-4">Premium Amenities</h2>
          <p className="section-subtitle mx-auto">
            We provide a comprehensive suite of premium facilities to ensure your event runs
            flawlessly from start to finish.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {amenities.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={card}
                className="glass-card p-8 group hover:border-brand-accent/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "linear-gradient(135deg, rgba(201,169,110,0.15) 0%, rgba(201,169,110,0.05) 100%)" }}>
                  <Icon className="w-7 h-7 text-brand-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-brand-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm opacity-60 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
