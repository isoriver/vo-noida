import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import ModalTriggerButton from '@/components/ModalTriggerButton'
import { plans, officeCards, services } from '@/lib/data'

export const metadata = {
  title: 'Virtual Office Pricing in Noida | GST Registration Plans From ₹625/month',
  description: 'Affordable virtual office plans in Noida. Mailing Address ₹799/year, Business Registration & GST Registration ₹899/year. Get started today.',
  alternates: { canonical: 'https://virtualofficenoida.in/pricing' },
  openGraph: {
    title: 'Virtual Office Pricing in Noida | GST Registration Plans From ₹625/month',
    description: 'Affordable virtual office plans in Noida from ₹625/month. GST registration, company registration & mail handling.',
    url: 'https://virtualofficenoida.in/pricing',
    images: [{ url: 'https://virtualofficenoida.in/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virtual Office Pricing in Noida | GST Registration Plans From ₹625/month',
    description: 'Affordable virtual office plans in Noida from ₹625/month.',
    images: ['https://virtualofficenoida.in/opengraph-image'],
  },
}

export default function PricingPage() {
  return (
    <>
      <Navbar />

      {/* Pricing Plans */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900">Virtual Office Plans & Pricing</h1>
            <p className="text-gray-500 mt-2 text-sm">Choose the plan that fits your business needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div key={i} className={`rounded-xl border-2 p-6 relative flex flex-col ${plan.popular ? 'border-primary shadow-xl' : 'border-gray-200'}`}>
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>
                  </div>
                )}
                <h3 className="font-bold text-gray-900 text-lg">{plan.name}</h3>
                <div className="mt-2 mb-5">
                  <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 text-sm"> / {plan.period}</span>
                </div>
                <ul className="space-y-2 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      {f.included
                        ? <span className="text-green-500 font-bold">✓</span>
                        : <span className="text-gray-300 font-bold">✗</span>}
                      <span className={f.included ? 'text-gray-700' : 'text-gray-400 line-through'}>{f.text}</span>
                    </li>
                  ))}
                </ul>
                <ModalTriggerButton
                  className={`mt-6 w-full py-2.5 rounded-md text-sm font-semibold transition-colors ${plan.popular ? 'bg-primary text-white hover:bg-primary-dark' : 'border border-gray-300 text-gray-700 hover:bg-primary hover:text-white hover:border-primary'}`}
                >
                  Get Started
                </ModalTriggerButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Virtual Office Services in Noida</h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">Everything you need to run your business with a professional address — without the overhead.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Virtual Offices */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Top Virtual Offices in Noida</h2>
            <p className="text-gray-500 mt-2">Premium addresses, hassle-free setup.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {officeCards.map((card, i) => (
              <ModalTriggerButton key={i} as="div" className="w-full text-left border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <Image src={card.img} alt={`Premium virtual office in ${card.location} - Professional business address in Noida`} width={400} height={160} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-sm">{card.location}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Noida</p>
                  <p className="text-primary font-bold text-lg mt-2">{card.price} <span className="text-xs font-normal text-gray-500">/ month</span></p>
                  <div className="mt-3 w-full text-center border border-gray-300 text-gray-700 py-2 rounded-md text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-colors">
                    Get Quote
                  </div>
                </div>
              </ModalTriggerButton>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-sm mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Get a Custom Quote</h2>
          <LeadForm title="Request a Quote" subtitle="We'll call you within 24 hours" />
        </div>
      </section>

      <Footer />
    </>
  )
}
