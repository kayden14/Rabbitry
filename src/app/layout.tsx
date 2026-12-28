import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { SITE_URL } from '@/lib/site';
import ContentProtection from '@/components/ui/ContentProtection';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'RABBITRY | Buy Rabbits, Fresh & Lean Rabbit Meat, Rabbit Manure & Farm Inputs — Nigeria',
    template: '%s | RABBITRY — Danethicals Limited',
  },
  description:
    'Nigeria\'s premier commercial rabbit farm by Danethicals Limited. Buy rabbits, fresh rabbit meat, lean rabbit meat, roasted barbeque rabbit, bush meat alternative, rabbit manure, organic products, and custom cages in Nigeria. Serving the Nigeria and global rabbit market from Ile-Ife.',
  keywords: [
    'buy rabbits',
    'bush meat',
    'fresh rabbit meat',
    'rabbit in nigeria',
    'global rabbit market',
    'nigeria rabbit market',
    'rabbit manure',
    'organic product',
    'lean rabbit meat',
    'rabbit farm',
    'rabbit buy sell',
    'roasted barbeque rabbit',
    'rabbit farm Nigeria',
    'buy rabbits Ile-Ife',
    'rabbit meat Nigeria',
    'rabbit farming Osun State',
    'organic rabbit urine fertilizer Nigeria',
    'rabbit cages Nigeria',
    'rabbit catering Nigeria',
    'catfish farming Nigeria',
    'buy catfish Nigeria',
    'Danethicals Limited',
  ],
  authors: [{ name: 'Danethicals Limited' }],
  creator: 'Danethicals Limited',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE_URL,
    siteName: 'RABBITRY',
    title: 'RABBITRY | Buy Rabbits, Fresh Rabbit Meat, Organic Rabbit Manure & Catering — Nigeria',
    description:
      'Full-cycle commercial rabbit farm in Nigeria — buy and sell live rabbits, fresh & lean rabbit meat, roasted barbeque rabbit, organic rabbit manure, and custom cages. Nationwide delivery.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'RABBITRY Farm — Danethicals Limited, Ile-Ife Nigeria' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Rabbitryrabbit',
    creator: '@Rabbitryrabbit',
    title: 'RABBITRY | Buy Rabbits, Fresh Rabbit Meat & Organic Inputs — Nigeria',
    description: 'Buy rabbits, fresh & lean rabbit meat, roasted barbeque rabbit, organic rabbit manure & custom cages. Nationwide delivery.',
    images: ['/og-image.jpg'],
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png?v=2', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'RABBITRY',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: '#1a5c2a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'RABBITRY by Danethicals Limited',
    description:
      'Commercial rabbit farm in Nigeria. Buy rabbits, fresh and lean rabbit meat, roasted barbeque rabbit, rabbit manure, organic products, and custom battery cages.',
    url: SITE_URL,
    telephone: '+2347052335676',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Parakin-Obalufe Area',
      addressLocality: 'Ile-Ife',
      addressRegion: 'Osun State',
      addressCountry: 'NG',
    },
    areaServed: 'NG',
    sameAs: ['https://twitter.com/Rabbitryrabbit'],
  };

  return (
    <html lang="en-NG">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-M9TL22KV" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ContentProtection />
        {children}
      </body>
    </html>
  );
}
