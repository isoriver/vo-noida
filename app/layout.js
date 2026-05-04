import './globals.css'
import { Inter } from 'next/font/google'
import WhatsAppButton from '@/components/WhatsAppButton'
import TawkTo from '@/components/TawkTo'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata = {
  title: 'Virtual Office Bangalore | Premium Business Address',
  description: 'Virtual office in Bangalore for GST registration, company registration & mail handling. Prime locations starting ₹625/month.',
  keywords: 'virtual office bangalore, virtual office space bangalore, GST registration bangalore, business address bangalore, coworking bangalore',
  openGraph: {
    title: 'Virtual Office Bangalore | Premium Business Address',
    description: 'Virtual office in Bangalore for GST registration, company registration & mail handling. Starting ₹625/month.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://virtualofficebangalore.in',
    siteName: 'VirtualOfficeBangalore',
    images: [{ url: 'https://virtualofficebangalore.in/opengraph-image', width: 1200, height: 630, alt: 'Virtual Office Bangalore' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virtual Office Bangalore | Premium Business Address',
    description: 'Virtual office in Bangalore for GST registration & mail handling. Starting ₹625/month.',
    images: ['https://virtualofficebangalore.in/opengraph-image'],
  },
  alternates: {
    canonical: 'https://virtualofficebangalore.in',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Virtual Office Bangalore",
              "description": "Premium virtual office solutions in Bangalore",
              "url": "https://virtualofficebangalore.in",
              "telephone": "+918882735038",
              "email": "contact@virtualofficebangalore.in",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Bangalore",
                "addressRegion": "Karnataka",
                "addressCountry": "IN"
              },
              "image": "https://virtualofficebangalore.in/opengraph-image",
              "priceRange": "₹625 - ₹899/month",
              "openingHours": "Mo-Sa 09:00-18:00",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Sales",
                "telephone": "+918882735038",
                "availableLanguage": ["en-IN"]
              }
            })
          }}
        />
      </head>
      <body>
        {children}
        <WhatsAppButton />
        <TawkTo />
      </body>
    </html>
  )
}
