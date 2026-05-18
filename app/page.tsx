"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Layout & Shell
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import BookingModal from "@/components/BookingModal";

// Sections
import AboutSection from "@/components/AboutSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import VenueCards from "@/components/VenueCards";
import InteractiveVenueMap from "@/components/InteractiveVenueMap";
import CmsReadyGallery from "@/components/CmsReadyGallery";
import DynamicCostEstimator from "@/components/DynamicCostEstimator";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";

export default function Home() {
  const [modalOpen,        setModalOpen]        = useState(false);
  const [preselectedVenue, setPreselectedVenue] = useState("");
  const [preselectedDate,  setPreselectedDate]  = useState("");
  const [estimatedCost,    setEstimatedCost]    = useState("");

  const openBooking = (venue?: string, estimate?: string, date?: string) => {
    setPreselectedVenue(venue   ?? "");
    setEstimatedCost(estimate   ?? "");
    setPreselectedDate(date     ?? "");
    setModalOpen(true);
  };

  return (
    <>
      {/* Navigation */}
      <Navbar onBookingOpen={() => openBooking()} />

      <main>
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Video Background */}
          <video
            autoPlay muted loop playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
            poster="/hero.png"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>

          {/* Overlay */}
          <div className="absolute inset-0 z-0" style={{
            background: "linear-gradient(to bottom, rgba(18,18,31,0.55) 0%, rgba(18,18,31,0.4) 50%, #12121f 100%)"
          }} />

          {/* Hero Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.4em" }}
                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-brand-accent text-xs sm:text-sm uppercase tracking-[0.3em] mb-6 font-medium"
              >
                Welcome to Luxury
              </motion.p>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-6 text-white drop-shadow-2xl">
                Your Dream<br />
                <span className="shimmer-text italic">Wedding Awaits</span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
                Nashik&apos;s premier destination for luxury weddings, grand receptions, and
                prestigious corporate events — where every detail is perfection.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={() => openBooking()}
                  className="btn-gold text-base"
                >
                  Book a Consultation
                </button>
                <a href="#venues" className="btn-ghost text-base">
                  Explore Venues
                </a>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
              />
            </motion.div>
          </div>
        </section>

        {/* ── About ─────────────────────────────────────────────── */}
        <AboutSection onBookingOpen={() => openBooking()} />

        <div className="section-divider max-w-7xl mx-auto" />

        {/* ── Venues ────────────────────────────────────────────── */}
        <VenueCards onBookingOpen={(venue) => openBooking(venue)} />

        <div className="section-divider max-w-7xl mx-auto" />

        {/* ── Amenities ─────────────────────────────────────────── */}
        <AmenitiesSection />

        <div className="section-divider max-w-7xl mx-auto" />

        {/* ── Interactive Map ───────────────────────────────────── */}
        <InteractiveVenueMap />

        <div className="section-divider max-w-7xl mx-auto" />

        {/* ── Gallery ───────────────────────────────────────────── */}
        <CmsReadyGallery />

        <div className="section-divider max-w-7xl mx-auto" />

        {/* ── Cost Estimator ────────────────────────────────────── */}
        <DynamicCostEstimator
          onBookingOpen={(venue, estimate) => openBooking(venue, estimate)}
        />

        <div className="section-divider max-w-7xl mx-auto" />

        {/* ── Availability Calendar ─────────────────────────────── */}
        <AvailabilityCalendar
          onBookingOpen={(date) => openBooking(undefined, undefined, date)}
        />

        {/* ── CTA Strip ─────────────────────────────────────────── */}
        <section className="py-24 relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(201,169,110,0.08) 0%, rgba(201,169,110,0.03) 100%)",
              borderTop: "1px solid rgba(201,169,110,0.15)",
              borderBottom: "1px solid rgba(201,169,110,0.15)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative max-w-3xl mx-auto px-4 text-center"
          >
            <p className="text-brand-accent text-sm uppercase tracking-widest mb-4 font-medium">
              Begin Your Journey
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Create Something Unforgettable?
            </h2>
            <p className="text-lg opacity-60 mb-10 leading-relaxed">
              Contact our event specialists today to check availability, discuss your requirements,
              and schedule a private venue tour.
            </p>
            <button onClick={() => openBooking()} className="btn-gold text-base">
              Book Your Consultation
            </button>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp / Call */}
      <FloatingActions />

      {/* Booking Modal */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedVenue={preselectedVenue}
        preselectedDate={preselectedDate}
        estimatedCost={estimatedCost}
      />
    </>
  );
}
