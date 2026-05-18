"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const features = [
  "Premium hospitality and personalised service",
  "Bespoke decoration options tailored to your vision",
  "State-of-the-art facilities and modern acoustics",
  "Dedicated event coordinator from inquiry to celebration",
];

interface AboutSectionProps {
  onBookingOpen: () => void;
}

export default function AboutSection({ onBookingOpen }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-[0.04] blur-3xl"
        style={{ background: "radial-gradient(circle, #c9a96e 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left — Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-brand-accent text-sm uppercase tracking-widest mb-4 font-medium">
              Our Heritage
            </p>
            <h2 className="section-title mb-6 leading-tight">
              A Legacy of<br />
              <span className="shimmer-text">Grand Celebrations</span>
            </h2>
            <p className="opacity-70 mb-5 leading-relaxed">
              At Yamuna Lawn and Hall, we understand that an Indian wedding is more than just a ceremony — 
              it is a grand celebration of love, culture, and family. Designed with premium aesthetics, 
              our venues offer the perfect backdrop for your most cherished moments.
            </p>
            <p className="opacity-70 mb-8 leading-relaxed">
              From intricately designed banquet halls to sprawling, lush green lawns, every corner of 
              our property is crafted to exude luxury and warmth. Let our dedicated team transform your 
              vision into a breathtaking reality.
            </p>

            <ul className="space-y-3 mb-10">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                  <span className="opacity-80 text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button onClick={onBookingOpen} className="btn-gold">
              Plan Your Event
            </button>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-glass border border-white/10">
              <Image
                src="/hall-enhanced.jpg"
                alt="Elegant banquet hall interior at Yamuna Lawn & Hall"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/40 to-transparent" />
            </div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="absolute -bottom-6 -left-6 glass-strong rounded-2xl p-5 text-center shadow-gold"
            >
              <p className="font-serif text-4xl font-bold text-brand-accent">15+</p>
              <p className="text-xs uppercase tracking-wider opacity-70 mt-1">Years of Excellence</p>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-5 -right-5 glass-strong rounded-2xl p-4 text-center shadow-glass"
            >
              <p className="font-serif text-2xl font-bold text-brand-accent">5000+</p>
              <p className="text-xs uppercase tracking-wider opacity-70 mt-1">Events Hosted</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
