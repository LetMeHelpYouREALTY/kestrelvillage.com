import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema, realEstateAgentSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import "./globals.css";

const GA_TRACKING_ID = "G-XQ8YL4EWTR";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kestrel Village Homes By Dr. Jan Duffy",
    template: "%s | Kestrel Village Homes By Dr. Jan Duffy",
  },
  description:
    "Find a luxury home in Kestrel Village, Summerlin West, Las Vegas with Dr. Jan Duffy. Private showings, builder registration, and a buyer’s agent who works for you. Call (725) 720-2805.",
  keywords:
    "Kestrel Village homes, Kestrel Village Las Vegas, Summerlin West luxury homes, Dr. Jan Duffy realtor, new construction Summerlin, 89138 homes for sale",
  authors: [{ name: SITE.agent.name }],
  metadataBase: new URL(SITE.domain),
  openGraph: {
    title: "Kestrel Village Luxury Homes | Dr. Jan Duffy",
    description:
      "Kestrel Village–focused buyer’s agent for new construction in Summerlin West. Private tours with Dr. Jan Duffy.",
    url: SITE.domain,
    siteName: SITE.siteTitle,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kestrel Village new construction homes in Summerlin West, Las Vegas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kestrel Village Luxury Homes | Dr. Jan Duffy",
    description: "Find your Kestrel Village home with Dr. Jan Duffy. Call (725) 720-2805.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: SITE.domain },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  other: { "theme-color": "#0c0a09" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.domain}/#website`,
  url: SITE.domain,
  name: SITE.siteTitle,
  description: "Luxury Kestrel Village home search with Dr. Jan Duffy.",
  publisher: { "@id": `${SITE.domain}/#localbusiness` },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.domain}/#org`,
  name: SITE.agent.brokerage,
  url: SITE.domain,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.domain}/#person`,
  name: SITE.agent.name,
  jobTitle: "REALTOR®",
  telephone: SITE.agent.phoneE164,
  email: SITE.agent.email,
  url: SITE.domain,
  worksFor: { "@id": `${SITE.domain}/#org` },
  address: { "@type": "PostalAddress", ...SITE.address },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="dns-prefetch" href="https://em.realscout.com" />
        <link rel="dns-prefetch" href="https://www.realscout.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link
          rel="sitemap"
          type="application/xml"
          title="Sitemap"
          href="/sitemap.xml"
        />
        <JsonLd data={websiteSchema} />
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={orgSchema} />
        <JsonLd data={personSchema} />
        <JsonLd data={realEstateAgentSchema()} />
      </head>
      <body className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}');
          `}
        </Script>
        <Script
          id="fub-widget-tracker"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </body>
    </html>
  );
}
