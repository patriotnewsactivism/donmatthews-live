import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["500", "600", "700"],
});

const title = "Don Matthews — Web & App Developer | Websites from $500";
const description =
  "Hire Don Matthews to build your website or app. Freelance sites from $500, custom web apps, AI chatbots, voice agents, and full platforms. 50% deposit, 50% at launch.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://donmatthews.live"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "https://donmatthews.live",
    siteName: "Don Matthews",
    images: [
      {
        url: "/images/og-freelance.png",
        width: 1200,
        height: 630,
        alt: "Don Matthews — Web and App Developer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-freelance.png"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Don Matthews",
  url: "https://donmatthews.live",
  image: "https://donmatthews.live/images/portrait-bw.jpg",
  description,
  jobTitle: "Web and App Developer",
  knowsAbout: [
    "Web development",
    "App development",
    "Artificial intelligence",
    "Software development",
    "Investigative journalism",
    "Civil rights advocacy",
    "Music production",
    "American Injustice",
  ],
  sameAs: [
    "https://wtpnews.org",
    "https://badactors.donmatthews.live",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${editorial.variable} font-sans bg-background text-foreground antialiased selection:bg-gold/30 selection:text-white`}>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1419193124255967"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
