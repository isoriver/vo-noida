import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import ModalTriggerButton from '@/components/ModalTriggerButton'

export const metadata = {
  title: 'Contact Virtual Office Bangalore | Call 8882735038',
  description: 'Contact Virtual Office Bangalore for GST registration, company registration & business address. Call 8882735038 or email contact@virtualofficebangalore.in.',
  alternates: { canonical: 'https://virtualofficebangalore.in/contact' },
  openGraph: {
    title: 'Contact Virtual Office Bangalore | Call 8882735038',
    description: 'Get in touch with our team for the best virtual office deals in Bangalore. Available Mon–Sat, 9AM–6PM.',
    url: 'https://virtualofficebangalore.in/contact',
    images: [{ url: 'https://virtualofficebangalore.in/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Virtual Office Bangalore | Call 8882735038',
    description: 'Get in touch for the best virtual office deals in Bangalore.',
    images: ['https://virtualofficebangalore.in/opengraph-image'],
  },
}

const locations = [
  { area: 'HSR Layout', address: 'HSR Layout, Bengaluru, Karnataka 560102', price: '₹625/month' },
  { area: 'Indiranagar', address: 'Indiranagar, Bengaluru, Karnataka 560038', price: '₹625/month' },
  { area: 'Koramangala', address: 'Koramangala, Bengaluru, Karnataka 560034', price: '₹1000/month' },
  { area: 'Whitefield', address: 'Whitefield, Bengaluru, Karnataka 560066', price: '₹1500/month' },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="bg-gray-50 py-12 px-4 text-center border-b border-gray-100">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Get in Touch</h1>
        <p className="text-gray-600 max-w-md mx-auto">Our team is ready to help you find the perfect virtual office solution in Bangalore.</p>
      </section>

      <section className="py-14 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>

            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-xl flex-shrink-0">📞</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Phone</p>
                  <a href="tel:8882735038" className="text-lg font-semibold text-primary hover:text-primary-dark">8882735038</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-xl flex-shrink-0">✉️</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Email</p>
                  <a href="mailto:contact@virtualofficebangalore.in" className="text-gray-800 hover:text-primary font-medium">
                    contact@virtualofficebangalore.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-xl flex-shrink-0">🕐</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Working Hours</p>
                  <p className="text-gray-800 font-medium">Mon – Sat: 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Locations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {locations.map((loc, i) => (
                <ModalTriggerButton key={i} className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors text-left w-full">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-primary">📍</span>
                    <h4 className="font-semibold text-gray-900">{loc.area}</h4>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{loc.address}</p>
                  <span className="text-primary font-semibold text-sm">Starting {loc.price}</span>
                </ModalTriggerButton>
              ))}
            </div>
          </div>

          {/* Lead Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send an Enquiry</h2>
            <LeadForm title="Get Your Free Quote" subtitle="We'll respond within 24 hours" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
