import type { Metadata } from "next";
import { Geist, Geist_Mono, Amiri, Scheherazade_New, Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const scheherazadeNew = Scheherazade_New({
  variable: "--font-scheherazade",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Qibla Prayer Times - Namaz Vakitleri ve Kıble Pusulası",
  description: "Günlük namaz vakitleri, kıble pusulası ve İslami takvim uygulaması. Türkiye ve dünya genelinde namaz vakitleri.",
  keywords: ["namaz vakitleri", "kıble pusulası", "İslam", "takvim", "namaz", "qibla", "prayer times", "ezan", "adhan", "islamic calendar"],
  authors: [{ name: "Qibla Prayer Times" }],
  creator: "Qibla Prayer Times",
  publisher: "Qibla Prayer Times",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://qibla-prayer-times.vercel.app'),
  alternates: {
    canonical: '/',
    languages: {
      'tr-TR': '/tr',
      'en-US': '/en',
    },
  },
  openGraph: {
    title: "Qibla Prayer Times - Namaz Vakitleri ve Kıble Pusulası",
    description: "Günlük namaz vakitleri, kıble pusulası ve İslami takvim uygulaması",
    url: 'https://qibla-prayer-times.vercel.app',
    siteName: 'Qibla Prayer Times',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Qibla Prayer Times - Namaz Vakitleri',
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Qibla Prayer Times - Namaz Vakitleri ve Kıble Pusulası",
    description: "Günlük namaz vakitleri, kıble pusulası ve İslami takvim uygulaması",
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1f2937" }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        {/* DNS Prefetch for external APIs */}
        <link rel="dns-prefetch" href="//api.aladhan.com" />
        <link rel="dns-prefetch" href="//api.bigdatacloud.net" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://api.aladhan.com" />
        <link rel="preconnect" href="https://api.bigdatacloud.net" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Qibla Prayer Times",
              "description": "Günlük namaz vakitleri, kıble pusulası ve İslami takvim uygulaması",
              "url": "https://qibla-prayer-times.vercel.app",
              "applicationCategory": "LifestyleApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "creator": {
                "@type": "Organization",
                "name": "Qibla Prayer Times"
              }
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${amiri.variable} ${scheherazadeNew.variable} ${inter.variable} antialiased`}
      >
        {children}
        <Navigation />
      </body>
    </html>
  );
}
