import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Leaf } from "lucide-react";

const quickLinks = [
  { name: "Our Venues",     href: "#venues" },
  { name: "Cost Estimator", href: "#estimator" },
  { name: "Availability",   href: "#calendar" },
  { name: "Gallery",        href: "#gallery" },
  { name: "About Us",       href: "#about" },
  { name: "Amenities",      href: "#amenities" },
];

export default function Footer() {
  return (
    <footer
      className="relative mt-20 border-t border-white/10 pt-16 pb-8"
      style={{ background: "linear-gradient(to bottom, rgba(18,18,31,0.95), #12121f)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 font-serif text-xl font-bold tracking-widest mb-4">
              <Leaf className="w-5 h-5 text-brand-accent" />
              YAMUNA <span className="text-brand-accent">LAWN &amp; HALL</span>
            </div>
            <p className="text-sm opacity-60 leading-relaxed mb-6">
              Elevating your special moments with unparalleled luxury, impeccable service,
              and breathtaking aesthetics since 2010.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook,  label: "Facebook" },
                { Icon: Youtube,   label: "YouTube" },
              ].map(({ Icon, label }) => (
                <span
                  key={label}
                  title={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent/70 cursor-default"
                >
                  <Icon className="w-4 h-4" />
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5 text-brand-light">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm opacity-60 hover:opacity-100 hover:text-brand-accent transition-all"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5 text-brand-light">Legal</h4>
            <ul className="space-y-2.5">
              {["Terms & Conditions", "Privacy Policy", "Cancellation Policy", "FAQ"].map((item) => (
                <li key={item}>
                  <span className="text-sm opacity-40 cursor-default">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-5 text-brand-light">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                <span className="text-sm opacity-70 leading-relaxed">
                  Nashik, Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                <a
                  href="tel:+919049476344"
                  className="text-sm opacity-70 hover:text-brand-accent hover:opacity-100 transition-all"
                >
                  +91 90494 76344
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-accent shrink-0" />
                <a
                  href="mailto:info@yamunalawn.com"
                  className="text-sm opacity-70 hover:text-brand-accent hover:opacity-100 transition-all"
                >
                  info@yamunalawn.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-40">
          <p>&copy; {new Date().getFullYear()} Yamuna Lawn &amp; Hall. All rights reserved.</p>
          <p>Nashik, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}
