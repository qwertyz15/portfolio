import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Fonts are downloaded at build time and served from the site itself (no Google requests at runtime).
const sans = Geist({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--f-serif",
  display: "swap",
});

const description =
  "Fahim Shahriar, software and AI engineer in Dhaka. Backend and distributed systems, generative AI and agents, real-time computer vision and fast GPU inference.";

export const metadata: Metadata = {
  title: "Fahim Shahriar · Software & AI Engineer",
  description,
  openGraph: { title: "Fahim Shahriar · Software & AI Engineer", description, type: "website" },
  twitter: { card: "summary", title: "Fahim Shahriar · Software & AI Engineer", description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F9FB" },
    { media: "(prefers-color-scheme: dark)", color: "#090B13" },
  ],
};

// Runs before paint: marks JS as available and applies a saved theme, so nothing flashes.
const boot = `(function(r){r.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')r.setAttribute('data-theme',t)}catch(e){}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
