"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Car, BedDouble } from "lucide-react";

interface DynamicCostEstimatorProps {
  onBookingOpen: (venue?: string, estimate?: string) => void;
}

export default function DynamicCostEstimator({ onBookingOpen }: DynamicCostEstimatorProps) {
  const [guests,   setGuests]   = useState(500);
  const [venue,    setVenue]    = useState<"lawn" | "hall">("lawn");
  const [priceKey, setPriceKey] = useState(0);

  const venuePrices = { lawn: 40000, hall: 60000 };

  const calculateTotal = () => {
    return venuePrices[venue];
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  // Trigger pop animation on price change
  useEffect(() => {
    setPriceKey((k) => k + 1);
  }, [venue]);

  const total = calculateTotal();
  const formattedTotal = formatCurrency(total);

  // Slider progress fill style
  const sliderPercent = ((guests - 50) / (2000 - 50)) * 100;

  const inclusions = [
    { icon: Sparkles,  label: "Premium Decor Setup",  desc: "Custom floral & thematic arrangements" },
    { icon: Car,       label: "Valet Parking Service", desc: "Professional valet team for all guests" },
    { icon: BedDouble, label: "Luxury Bridal Suite",   desc: "AC suite with vanity & premium amenities" },
  ];

  return (
    <section id="estimator" className="py-24 relative overflow-hidden">
      {/* BG glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(201,169,110,0.04) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-accent text-sm uppercase tracking-widest mb-3 font-medium">Transparent Pricing</p>
          <h2 className="section-title mb-4">Event Cost Estimator</h2>
          <p className="section-subtitle mx-auto">
            Get an instant estimate for your event. All premium features are included in our base package.
          </p>
          <p className="text-xs text-brand-accent/70 mt-2">
            Note: We provide the venue and amenities. Catering is arranged separately by the client.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass-card p-8"
          >
            <div className="space-y-10">

              {/* Venue Toggle */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-brand-light">Select Venue</h3>
                <div className="grid grid-cols-2 gap-4">
                  {(["lawn", "hall"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setVenue(v)}
                      className={`p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
                        venue === v
                          ? "border-brand-accent bg-brand-accent/10 shadow-gold"
                          : "border-white/10 hover:border-brand-accent/40 bg-white/[0.02]"
                      }`}
                    >
                      <div className="font-serif text-lg font-semibold mb-1">
                        {v === "lawn" ? "The Grand Lawn" : "Banquet Hall"}
                      </div>
                      <div className="text-xs opacity-60">
                        {v === "lawn" ? "Fixed Price ₹40K • Up to 2000 guests" : "Fixed Price ₹60K • Up to 800 guests"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Slider (Now purely informational as it doesn't affect price) */}
              <div>
                <div className="flex justify-between items-end mb-5">
                  <h3 className="text-lg font-semibold text-brand-light">Expected Guest Count</h3>
                  <span className="text-3xl font-bold text-brand-accent font-serif">{guests}</span>
                </div>
                <input
                  type="range"
                  min="50" max="2000" step="50"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #c9a96e ${sliderPercent}%, rgba(255,255,255,0.1) ${sliderPercent}%)`
                  }}
                />
                <div className="flex justify-between text-xs opacity-40 mt-2">
                  <span>50</span><span>2,000</span>
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-brand-light">Included Premium Features</h3>
                <div className="grid sm:grid-cols-1 gap-3">
                  {inclusions.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center justify-between p-4 rounded-2xl border border-brand-accent/20 bg-brand-accent/5 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-brand-accent" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-brand-light">{item.label}</p>
                            <p className="text-xs opacity-50 mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                        <span className="text-brand-accent font-bold text-xs uppercase tracking-widest px-3 py-1 bg-brand-accent/10 rounded-full border border-brand-accent/20">FREE</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24 rounded-3xl p-8 shadow-2xl border border-brand-accent/20 overflow-hidden"
              style={{ background: "linear-gradient(145deg, #1a1a2e 0%, #12121f 100%)" }}>
              
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 blur-3xl"
                style={{ background: "radial-gradient(circle, #c9a96e 0%, transparent 70%)" }} />

              <h3 className="font-serif text-2xl font-bold mb-6 text-brand-light">Package Summary</h3>

              {/* Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-white/10 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-60">Venue Rental ({venue === "lawn" ? "Lawn" : "Hall"})</span>
                  <span>{formatCurrency(venuePrices[venue])}</span>
                </div>
                <div className="flex justify-between text-brand-accent">
                  <span className="opacity-80 italic">Premium Decor</span>
                  <span className="font-bold">INCLUDED</span>
                </div>
                <div className="flex justify-between text-brand-accent">
                  <span className="opacity-80 italic">Valet Parking</span>
                  <span className="font-bold">INCLUDED</span>
                </div>
                <div className="flex justify-between text-brand-accent">
                  <span className="opacity-80 italic">Bridal Suite</span>
                  <span className="font-bold">INCLUDED</span>
                </div>
              </div>

              {/* Note */}
              <div className="mb-4 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-[10px] uppercase tracking-wider opacity-40 mb-1">Catering Policy</p>
                <p className="text-xs opacity-60">Catering is not included in the package. Clients are free to arrange their own catering services.</p>
              </div>

              {/* Total */}
              <div className="mb-2">
                <p className="text-xs uppercase tracking-wider opacity-50 mb-2">Total Package Cost</p>
                <motion.div
                  key={priceKey}
                  initial={{ scale: 1.06, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="shimmer-text font-serif text-4xl font-bold"
                >
                  {formattedTotal}
                </motion.div>
                <p className="text-xs opacity-40 mt-2">*Taxes applicable as per government norms.</p>
              </div>

              <button
                onClick={() => onBookingOpen(
                  venue === "lawn" ? "The Grand Yamuna Lawn" : "The Royal Banquet Hall",
                  formattedTotal
                )}
                className="btn-gold w-full mt-6 text-center"
              >
                Book This Package
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
