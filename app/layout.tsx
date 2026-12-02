import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "Fahim Shahriar, AI engineer in Dhaka. Retrieval systems, AI agents, real-time computer vision and fast GPU inference.";

export const metadata: Metadata = {
  title: "Fahim Shahriar · AI Engineer",
  description,
  openGraph: { title: "Fahim Shahriar · AI Engineer", description, type: "website" },
  twitter: { card: "summary", title: "Fahim Shahriar · AI Engineer", description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F3" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0D11" },
  ],
};

// Runs before paint: marks JS as available and applies a saved theme, so nothing flashes.
const boot = `(function(r){r.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')r.setAttribute('data-theme',t)}catch(e){}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
