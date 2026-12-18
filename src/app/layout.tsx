import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./extras.css";
import "./theme.css";
import { structuredData } from "@/lib/schema";

const title = "Somesh Thakur: game developer, maker of Propline and Blood Oath";
const description =
  "Somesh Thakur (Mark60a2) is a game developer and B.Tech CSE (Gaming Technology) student at SRM IST, Kattankulathur. Maker of Propline, Blood Oath, Stillframe and Gamer Net Doctor.";

export const metadata: Metadata = {
  metadataBase: new URL("https://someshthakur.tech"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://someshthakur.tech",
    siteName: "Somesh Thakur",
    images: [{ url: "/og-2026-12.png", width: 1200, height: 630, alt: "Somesh Thakur, game developer: a hand-drawn sketchbook portfolio" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-2026-12.png"] },
  verification: { google: "9nKPpkX1ZHYzt_Pz4TEKeFXTnLXPx15dGeQn8Za1Z9Y" },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3eee2" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1c19" },
  ],
};

// Add `draw-ready` before first paint so lines start hidden and ink in.
// Without JS, or with reduced motion, the sketchbook is already fully drawn.
// Also pick the theme before first paint (saved choice, else the system setting) so there's no flash.
const boot = `try{var d=document.documentElement,t=null;try{t=localStorage.getItem('sketchbook-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('draw-ready')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="preload" href="/fonts/shantell-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/nanum-pen-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
