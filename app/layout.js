import Preloader from "@/layouts/Preloader";
import ContactWidget from "@/components/ContactWidget";
import Dock from "@/components/Dock";
import ClickSounds from "@/components/ClickSounds";
import BackToTop from "@/components/BackToTop";
import "@css/plugins.css";
import "@css/style.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Bebas_Neue, Cabin, Montserrat } from "next/font/google";

// Self-hosted by next/font: no render-blocking Google Fonts request, and metric-matched
// fallbacks so text doesn't jump when the real font arrives (CLS). CSS uses the variables.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas", display: "swap" });
const cabin = Cabin({ subsets: ["latin"], variable: "--font-cabin", display: "swap" });


export const metadata = {
  metadataBase: new URL("https://saravan.dev"),
  title: {
    default: "Freelance Shopify Developer in India | Saravan",
    template: "%s | Saravan",
  },
  description: "Hire Saravan — a freelance Shopify developer in India (based in Bangalore) and React/Next.js developer with 8+ years of experience. Custom Shopify themes, CRO, Shopify apps, WordPress and Next.js, as a white-label development partner for agencies and directly for brands worldwide.",
  alternates: {
    canonical: "https://saravan.dev",
  },
  verification: {
    other: { "msvalidate.01": "4BB2DBFFD56BC0FA76171EC2758469F6" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Freelance Shopify Developer in India | Saravan",
    description: "Hire Saravan (Saravana Krishna) — a freelance Shopify developer in India, based in Bangalore, with 8+ years of experience and 100+ e-commerce builds. Custom Liquid themes, CRO, apps, WordPress and full-stack web.",
    url: "https://saravan.dev",
    siteName: "Saravan.dev",
    images: [
      {
        url: "/brand/og.jpg",
        width: 1200,
        height: 630,
        alt: "Saravana Krishna (Saravan) — Freelance Shopify Developer in India",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Shopify Developer in India | Saravan",
    description: "Freelance Shopify developer in India with 8+ years and 100+ e-commerce builds. Custom Liquid themes, CRO, Figma-to-Shopify and white-label work for agencies.",
    images: ["/brand/og.jpg"],
  },
  icons: {
    icon: "/brand/icon.png",
    apple: "/brand/icon.png",
    shortcut: "/brand/icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://saravan.dev/#website",
      "url": "https://saravan.dev",
      "name": "Saravan.dev — Freelance Shopify Developer in India",
      "description": "Portfolio and services of Saravan (Saravana Krishna), a freelance Shopify developer in India, based in Bangalore.",
      "publisher": { "@id": "https://saravan.dev/#person" },
      "inLanguage": "en",
    },
    {
      "@type": "ImageObject",
      "@id": "https://saravan.dev/#portrait",
      "url": "https://saravan.dev/brand/saravan-profile.jpg",
      "contentUrl": "https://saravan.dev/brand/saravan-profile.jpg",
      "width": 800,
      "height": 800,
      "caption": "Saravana Krishna (Saravan), freelance Shopify developer in India",
      "representativeOfPage": true
    },
    {
      "@type": "Person",
      "@id": "https://saravan.dev/#person",
      "name": "Saravana Krishna",
      "alternateName": ["Saravan", "Saravan Krishna"],
      "givenName": "Saravana",
      "familyName": "Krishna",
      "url": "https://saravan.dev",
      "image": { "@id": "https://saravan.dev/#portrait" },
      "jobTitle": "Freelance Shopify Developer | React & Next.js Developer | CRO Specialist",
      "description": "Saravan (Saravana Krishna) is a freelance Shopify developer in India, based in Bangalore, with 8+ years of experience and 100+ e-commerce builds. He specialises in custom Shopify theme development (Liquid), Shopify CRO, apps and integrations, and also builds full-stack React/Next.js applications and SaaS portals, WordPress sites, and offers technical consulting, for brands and agencies worldwide.",
      "knowsAbout": [
        "Freelance Shopify Development",
        "Shopify Theme Development",
        "Shopify CRO",
        "Conversion Rate Optimization",
        "Custom Shopify Apps",
        "Shopify Liquid",
        "Shopify Storefront API",
        "Shopify Plus",
        "React",
        "Next.js",
        "WordPress Development",
        "WooCommerce",
        "Custom Web Development",
        "Frontend Development",
        "JavaScript",
        "E-commerce Development",
        "Performance Optimization",
        "SEO",
        "Third-party API Integration",
        "REST APIs"
      ],
      "workLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bangalore",
          "addressRegion": "Karnataka",
          "addressCountry": "IN"
        }
      },
      "homeLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Visakhapatnam",
          "addressRegion": "Andhra Pradesh",
          "addressCountry": "IN"
        }
      },
      "knowsLanguage": ["en", "te"],
      "sameAs": [
        "https://www.linkedin.com/in/saravana-krishna/",
        "https://www.upwork.com/services/product/development-it-shopify-store-development-custom-themes-performance-optimisation-seo-2046994613342434029"
      ],
      "worksFor": {
        "@type": "Organization",
        "name": "Self-Employed / Freelance"
      },
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Freelance Shopify Developer",
        "occupationalCategory": "15-1254.00",
        "description": "Designs and develops custom Shopify themes, Shopify CRO solutions, Shopify apps, React and Next.js web applications, and e-commerce stores for clients in India and worldwide.",
        "skills": "Shopify, Shopify Liquid, Shopify CRO, Conversion Rate Optimization, Shopify Storefront API, Shopify Plus, JavaScript, React, Next.js, WordPress, PHP, HTML, CSS, REST APIs, Performance Optimization, SEO"
      }
    },
    {
      "@type": "ProfilePage",
      "@id": "https://saravan.dev/#profilepage",
      "url": "https://saravan.dev",
      "name": "Saravana Krishna (Saravan) — Freelance Shopify Developer Portfolio",
      "description": "Portfolio of Saravan (Saravana Krishna), a freelance Shopify developer in India, based in Bangalore, with 8+ years of experience and 100+ e-commerce builds delivered for clients worldwide.",
      "mainEntity": { "@id": "https://saravan.dev/#person" },
      "about": { "@id": "https://saravan.dev/#person" },
      "primaryImageOfPage": { "@id": "https://saravan.dev/#portrait" },
      "datePublished": "2024-01-01",
      "dateModified": "2026-12-20T00:00:00+00:00",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://saravan.dev/#website" }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://saravan.dev/#service",
      "name": "Saravan — Freelance Shopify Developer",
      "url": "https://saravan.dev",
      "image": { "@id": "https://saravan.dev/#portrait" },
      "description": "Freelance Shopify developer in Bangalore offering custom Shopify theme development (Liquid), Shopify CRO, apps and integrations, and white-label development for agencies.",
      "founder": { "@id": "https://saravan.dev/#person" },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Bangalore",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      },
      "areaServed": [
        { "@type": "Country", "name": "India" },
        { "@type": "City", "name": "Bangalore" },
        { "@type": "Country", "name": "United States" },
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "Australia" }
      ],
      "serviceType": [
        "Shopify theme development",
        "Shopify Liquid development",
        "Shopify CRO",
        "Shopify app development",
        "White-label Shopify development"
      ],
      "sameAs": ["https://www.linkedin.com/in/saravana-krishna/"]
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${bebasNeue.variable} ${cabin.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Preloader />
        {children}
        <ContactWidget />
        <Dock />
        <ClickSounds />
        <BackToTop />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
