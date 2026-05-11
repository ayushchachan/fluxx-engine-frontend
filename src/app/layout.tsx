import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/* ============================================================
   Font Configuration
   ============================================================ */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ============================================================
   Global Metadata — overridden per page as needed
   ============================================================ */
export const metadata: Metadata = {
  metadataBase: new URL("https://fluxxengine.com"),
  title: {
    default: "Fluxx Engine — Software Engineering & IT Services",
    template: "%s | Fluxx Engine",
  },
  description:
    "Fluxx Engine delivers custom software development, enterprise web applications, legacy modernization, and long-term technical support for government, enterprise, and educational institutions.",
  keywords: [
    "custom software development",
    "enterprise IT services",
    "software maintenance",
    "AMC",
    "legacy modernization",
    "technical consulting",
    "government IT",
    "Fluxx Engine",
  ],
  authors: [{ name: "Fluxx Engine" }],
  creator: "Fluxx Engine",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://fluxxengine.com",
    siteName: "Fluxx Engine",
    title: "Fluxx Engine — Software Engineering & IT Services",
    description:
      "Enterprise-grade software development, maintenance, and technical consulting trusted by governments, enterprises, and educational institutions.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fluxx Engine — Software Engineering & IT Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fluxx Engine — Software Engineering & IT Services",
    description:
      "Custom software development, enterprise applications, and long-term technical support.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1829",
};

/* ============================================================
   Root Layout
   ============================================================ */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
