import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Yamuna Lawn & Hall | Premier Wedding Venue in Nashik",
  description:
    "Experience the epitome of luxury at Yamuna Lawn & Hall, Nashik. The perfect premium venue for grand Indian weddings, elegant receptions, and prestigious corporate events in Maharashtra.",
  keywords: [
    "wedding venue Nashik",
    "banquet hall Nashik",
    "outdoor wedding venue Maharashtra",
    "Yamuna Lawn Hall",
    "luxury wedding venue Nashik",
  ],
  openGraph: {
    title: "Yamuna Lawn & Hall | Premier Wedding Venue in Nashik",
    description:
      "Creating unforgettable memories in a premium setting. Book Nashik's most luxurious wedding and event venue.",
    siteName: "Yamuna Lawn & Hall",
    locale: "en_IN",
    type: "website",
  },
};

// NOTE: Navbar and FloatingActions receive callbacks via page.tsx (client boundary)
// Layout only renders server components here
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased" style={{ background: "#12121f", color: "#faf7f2" }}>
        {children}
      </body>
    </html>
  );
}
