"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf, User, LogOut } from "lucide-react";
import { auth, onAuthStateChanged, signOut } from "@/lib/firebase";
import AuthModal from "./AuthModal";

const navLinks = [
  { name: "Home",       href: "/" },
  { name: "About",      href: "#about" },
  { name: "Venues",     href: "#venues" },
  { name: "Amenities",  href: "#amenities" },
  { name: "Gallery",    href: "#gallery" },
  { name: "Estimator",  href: "#estimator" },
  { name: "Availability", href: "#calendar" },
];

interface NavbarProps {
  onBookingOpen?: () => void;
}

export default function Navbar({ onBookingOpen }: NavbarProps) {
  const [isScrolled, setIsScrolled]         = useState(false);
  const [isMobileMenuOpen, setMobileMenu]   = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser]                     = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      unsubscribe();
    };
  }, []);

  const handleSignOut = () => {
    signOut(auth);
  };

  const textColor = isScrolled ? "text-brand-light" : "text-white";

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-brand-dark/80 backdrop-blur-xl border-b border-white/10 shadow-glass py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">

            {/* Logo */}
            <a href="/" className={`flex items-center gap-2 font-serif text-xl font-bold tracking-widest ${textColor} hover:text-brand-accent transition-colors`}>
              <Leaf className="w-5 h-5 text-brand-accent" />
              YAMUNA <span className="text-brand-accent">LAWN &amp; HALL</span>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium ${textColor} hover:text-brand-accent transition-colors duration-200 relative group`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-accent group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* CTA & Auth */}
            <div className="hidden lg:flex items-center gap-5">
              {user ? (
                <div className="flex items-center gap-4 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName} className="w-6 h-6 rounded-full" />
                    ) : (
                      <User className="w-4 h-4 text-brand-accent" />
                    )}
                    <span className="text-xs font-semibold text-brand-light truncate max-w-[100px]">
                      {user.displayName || user.email?.split("@")[0]}
                    </span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="p-1.5 rounded-full hover:bg-white/10 text-brand-light/40 hover:text-red-400 transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="text-sm font-medium text-brand-light hover:text-brand-accent transition-colors"
                >
                  Sign In
                </button>
              )}
              <button
                onClick={onBookingOpen}
                className="btn-gold text-sm py-2.5 px-6"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Actions & Hamburger */}
            <div className="flex lg:hidden items-center gap-3">
              {user ? (
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-white/10 border border-white/10"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-brand-accent" />
                    </div>
                  )}
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-brand-light/70">Logout</span>
                </button>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="text-xs font-bold uppercase tracking-widest text-brand-light/80 hover:text-brand-accent transition-colors px-2"
                >
                  Sign In
                </button>
              )}
              
              <button
                className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${textColor}`}
                onClick={() => setMobileMenu(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-white/10"
              style={{ background: "rgba(26, 26, 46, 0.97)" }}
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-brand-light hover:bg-white/5 hover:text-brand-accent transition-colors"
                    onClick={() => setMobileMenu(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-3 pb-1 space-y-3 px-4">
                  <button
                    onClick={() => { setMobileMenu(false); onBookingOpen?.(); }}
                    className="btn-gold w-full text-center text-sm py-3"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}

