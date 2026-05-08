import './globals.css'
import { Inter } from 'next/font/google'
import WhatsAppButton from '@/components/WhatsAppButton'
import TawkTo from '@/components/TawkTo'
import MobileStickyBar from '@/components/MobileStickyBar'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata = {
  title: 'Virtual Office in Noida for GST & Company Registration | VirtualOfficeNoida.in',
  description: 'Premium virtual office in Noida for GST registration, company registration & business address. Sector 62, 63, 18 locations. Starting ₹625/month.',
  keywords: 'virtual office noida, virtual office space noida, GST registration noida, business address noida, coworking noida, company registration noida',
  openGraph: {
    title: 'Virtual Office in Noida for GST & Company Registration | VirtualOfficeNoida.in',
    description: 'Premium virtual office in Noida for GST registration, company registration & business address. Starting ₹625/month.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://virtualofficenoida.in',
    siteName: 'VirtualOfficeNoida',
    images: [{ url: 'https://virtualofficenoida.in/opengraph-image', width: 1200, height: 630, alt: 'Virtual Office Noida - Premium Business Address' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virtual Office in Noida for GST & Company Registration | VirtualOfficeNoida.in',
    description: 'Premium virtual office in Noida for GST registration & business address. Starting ₹625/month.',
    images: ['https://virtualofficenoida.in/opengraph-image'],
  },
  alternates: {
    canonical: 'https://virtualofficenoida.in',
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
              "name": "Virtual Office Noida",
              "description": "Premium virtual office solutions in Noida",
              "url": "https://virtualofficenoida.in",
              "telephone": "+918882735038",
              "email": "contact@virtualofficenoida.in",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Noida",
                "addressRegion": "Uttar Pradesh",
                "addressCountry": "IN"
              },
              "image": "https://virtualofficenoida.in/opengraph-image",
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
        <MobileStickyBar />
      </body>
    </html>
  )
}
