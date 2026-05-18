"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

export default function FloatingActions() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919049476344";
  const phone = process.env.NEXT_PUBLIC_PHONE || "+919049476344";

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.6, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end"
    >
      {/* Phone Call Button */}
      <motion.a
        href={`tel:${phone}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full bg-brand-dark border border-white/20 flex items-center justify-center shadow-glass text-brand-accent hover:bg-brand-surface transition-colors"
        title="Call Us"
      >
        <Phone className="w-5 h-5" />
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Yamuna Lawn & Hall, I'd like to enquire about booking your venue.")}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-3 rounded-full shadow-gold-lg text-white font-semibold text-sm"
        style={{ background: "#25D366" }}
        title="WhatsApp Us"
      >
        <MessageCircle className="w-5 h-5" fill="white" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </motion.a>
    </motion.div>
  );
}
