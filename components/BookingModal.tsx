"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Loader2 } from "lucide-react";
import { addConsultation } from "@/lib/firebase";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedVenue?: string;
  preselectedDate?: string;
  estimatedCost?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedVenue = "",
  preselectedDate = "",
  estimatedCost = "",
}: BookingModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    venue: preselectedVenue,
    date: preselectedDate,
    guests: "",
    message: estimatedCost ? `Estimated cost: ${estimatedCost}` : "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919049476344";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await addConsultation({
        name:     form.name,
        email:    form.email,
        phone:    form.phone,
        venue:    form.venue,
        date:     form.date,
        guests:   parseInt(form.guests) || 0,
        message:  form.message,
        estimate: estimatedCost,
      });
      setStatus("success");

      const waMsg = `Hello Yamuna Lawn & Hall,\n\nI would like to book a consultation:\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Venue:* ${form.venue}\n*Date:* ${form.date}\n*Guests:* ${form.guests}${estimatedCost ? `\n*Estimate:* ${estimatedCost}` : ""}\n\nPlease confirm availability.`;

      setTimeout(() => {
        window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(waMsg)}`, "_blank");
        setStatus("idle");
        setForm({ name: "", email: "", phone: "", venue: preselectedVenue, date: preselectedDate, guests: "", message: "" });
        onClose();
      }, 2500);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay"
          style={{ background: "rgba(10, 10, 20, 0.85)" }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-xl glass-strong rounded-3xl p-8 shadow-glass overflow-y-auto max-h-[90vh]"
            style={{ background: "rgba(26, 26, 46, 0.95)" }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center mb-8">
              <p className="text-brand-accent text-sm uppercase tracking-widest mb-2 font-medium">
                Reservations
              </p>
              <h2 className="font-serif text-3xl font-bold">Book Your Consultation</h2>
              <p className="text-sm opacity-60 mt-2 max-w-xs mx-auto">
                Fill in your details and we&apos;ll confirm via WhatsApp instantly.
              </p>
            </div>

            {/* Success State */}
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-8"
              >
                <CheckCircle className="w-20 h-20 text-green-400" strokeWidth={1.5} />
                <h3 className="font-serif text-2xl font-bold text-green-400">Booking Confirmed!</h3>
                <p className="text-center opacity-70">
                  Details stored securely.<br />Redirecting you to WhatsApp…
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Full Name</label>
                    <input required name="name" value={form.name} onChange={handleChange}
                      placeholder="Your Name" className="form-input" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Phone</label>
                    <input required name="phone" type="tel" value={form.phone} onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX" className="form-input" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Email Address</label>
                  <input required name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="you@example.com" className="form-input" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Venue</label>
                    <select required name="venue" value={form.venue} onChange={handleChange}
                      className="form-input" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <option value="" disabled className="bg-[#1a1a2e] text-white/50">Select a venue</option>
                      <option value="The Royal Banquet Hall" className="bg-[#1a1a2e] text-white">The Royal Banquet Hall</option>
                      <option value="The Grand Yamuna Lawn" className="bg-[#1a1a2e] text-white">The Grand Yamuna Lawn</option>
                      <option value="Both (Hall & Lawn)" className="bg-[#1a1a2e] text-white">Both (Hall &amp; Lawn)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Event Date</label>
                    <input required name="date" type="date" value={form.date} onChange={handleChange}
                      className="form-input" style={{ colorScheme: "dark" }} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Estimated Guests</label>
                  <input required name="guests" type="number" min="50" value={form.guests} onChange={handleChange}
                    placeholder="Number of Guests" className="form-input" />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider opacity-60 mb-1.5">Message / Special Requirements</label>
                  <textarea name="message" rows={3} value={form.message} onChange={handleChange}
                    placeholder="Any specific requirements or questions…" className="form-input resize-none" />
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-gold w-full flex items-center justify-center gap-2 mt-2"
                >
                  {status === "loading" ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Submitting…</>
                  ) : (
                    "Submit Request"
                  )}
                </button>

                <p className="text-xs text-center opacity-40 mt-2">
                  You&apos;ll be redirected to WhatsApp to confirm your booking.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
