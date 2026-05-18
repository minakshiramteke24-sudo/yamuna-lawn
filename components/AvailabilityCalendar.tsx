"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CalendarCheck } from "lucide-react";

// Mock booked dates — in production, replace with CMS/DB fetch
// Schema: Array<{ date: string; venue: "lawn"|"hall"|"both" }>
const MOCK_BOOKED: { date: string; venue: string }[] = [
  { date: "2026-05-05",  venue: "hall" },
  { date: "2026-05-12",  venue: "lawn" },
  { date: "2026-05-15",  venue: "both" },
  { date: "2026-05-20",  venue: "hall" },
  { date: "2026-05-21",  venue: "both" },
  { date: "2026-06-01",  venue: "lawn" },
  { date: "2026-06-07",  venue: "both" },
  { date: "2026-06-14",  venue: "hall" },
  { date: "2026-06-21",  venue: "lawn" },
  { date: "2026-06-28",  venue: "both" },
];

interface AvailabilityCalendarProps {
  onBookingOpen: (date?: string) => void;
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function AvailabilityCalendar({ onBookingOpen }: AvailabilityCalendarProps) {
  const today = new Date(); today.setHours(0,0,0,0);
  const [viewDate,   setViewDate]   = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected,   setSelected]   = useState<string | null>(null);

  const year  = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth   = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const toKey = (y: number, m: number, d: number) =>
    `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const bookedSet = new Set(MOCK_BOOKED.map((b) => b.date));

  const getStatus = (day: number): "booked" | "past" | "selected" | "available" => {
    const key = toKey(year, month, day);
    const date = new Date(year, month, day);
    if (key === selected)      return "selected";
    if (bookedSet.has(key))    return "booked";
    if (date < today)          return "past";
    return "available";
  };

  const handleDayClick = (day: number) => {
    const status = getStatus(day);
    if (status === "booked" || status === "past") return;
    const key = toKey(year, month, day);
    setSelected((prev) => (prev === key ? null : key));
  };

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const statusClass: Record<string, string> = {
    booked:    "bg-red-500/15 text-red-400 border border-red-500/30 cursor-not-allowed",
    past:      "opacity-20 cursor-not-allowed",
    selected:  "bg-brand-accent border border-brand-accent text-brand-dark font-bold shadow-gold cursor-pointer",
    available: "bg-white/[0.04] border border-white/[0.08] hover:border-brand-accent hover:bg-brand-accent/10 cursor-pointer transition-all duration-200",
  };

  return (
    <section id="calendar" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-accent text-sm uppercase tracking-widest mb-3 font-medium">Availability</p>
          <h2 className="section-title mb-4 flex justify-center items-center gap-3">
            <CalendarCheck className="w-10 h-10 text-brand-accent" strokeWidth={1.5} />
            Check Availability
          </h2>
          <p className="section-subtitle mx-auto">
            Browse our calendar to find open dates. Click an available date to select it, then book instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card p-8"
        >
          {/* Month Nav */}
          <div className="flex justify-between items-center mb-8">
            <button onClick={prevMonth}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl font-semibold">
              {MONTH_NAMES[month]} {year}
            </h3>
            <button onClick={nextMonth}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-3 text-center">
            {DAY_NAMES.map((d) => (
              <div key={d} className="text-xs font-medium uppercase tracking-wider opacity-40 py-1">{d}</div>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`e-${i}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const status = getStatus(day);
              return (
                <motion.div
                  key={day}
                  whileTap={status === "available" ? { scale: 0.92 } : {}}
                  onClick={() => handleDayClick(day)}
                  className={`aspect-square flex items-center justify-center rounded-xl text-sm font-medium ${statusClass[status]}`}
                  title={status === "booked" ? "Already Booked" : status === "past" ? "Past Date" : status === "selected" ? "Selected" : "Available"}
                >
                  {day}
                </motion.div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs">
            {[
              { color: "bg-white/[0.04] border border-white/[0.08]", label: "Available" },
              { color: "bg-red-500/15 border border-red-500/30",      label: "Booked" },
              { color: "bg-brand-accent",                              label: "Selected" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-md ${color}`} />
                <span className="opacity-60">{label}</span>
              </div>
            ))}
          </div>

          {/* Book CTA */}
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-5 rounded-2xl border border-brand-accent/30 bg-brand-accent/5 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div>
                <p className="font-semibold text-brand-accent">Date Selected</p>
                <p className="text-sm opacity-70">
                  {new Date(selected + "T00:00:00").toLocaleDateString("en-IN", {
                    weekday: "long", day: "numeric", month: "long", year: "numeric"
                  })}
                </p>
              </div>
              <button
                onClick={() => onBookingOpen(selected)}
                className="btn-gold shrink-0 py-3 px-6 text-sm"
              >
                Book This Date
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
