import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import FAQ from '@/components/FAQ'
import ModalTriggerButton from '@/components/ModalTriggerButton'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import { plans, officeCards, services, reviews } from '@/lib/data'

export const metadata = {
  title: 'Virtual Office in Noida for GST & Company Registration | From ₹625/month',
  description: 'Prestigious virtual office in Noida for GST registration, company registration & mail handling. Sector 62, Sector 63, Sector 2. Starting ₹625/month.',
  alternates: { canonical: 'https://virtualofficenoida.in' },
}

const locations = [
  { name: 'Virtual Office in Sector 62', price: '₹1500' },
  { name: 'Virtual Office in Sector 63', price: '₹1500' },
  { name: 'Virtual Office in Sector 2', price: '₹1500' },
  { name: 'Virtual Office in Sector 18', price: '₹1500' },
  { name: 'Virtual Office in Noida Extension', price: '₹1000' },
  { name: 'Virtual Office in Electronic City Noida', price: '₹1000' },
  { name: 'Virtual Office in Greater Noida', price: '₹1500' },
  { name: 'Virtual Office in Sector 125', price: '₹1000' },
]

const whyUs = [
  { icon: '📍', title: 'Prestigious Locations', desc: 'Virtual office addresses in Noida\'s most sought-after areas — Sector 62, Sector 63, Sector 18, Noida Extension and more.' },
  { icon: '⚖️', title: 'Compliance for Legal & Tax', desc: 'Fully compliant for GST registration, company incorporation, and other regulatory requirements.' },
  { icon: '💰', title: 'Cost Efficiency', desc: 'Save up to 80% versus renting a traditional office while still enjoying premium amenities.' },
  { icon: '🤝', title: 'Meeting Spaces', desc: 'Host your clients and team in our well-equipped, on-demand meeting rooms.' },
  { icon: '📬', title: 'Mail & Courier Handling', desc: 'Never miss an important delivery with reliable mail and courier management.' },
  { icon: '📋', title: 'Flexible Plans', desc: 'Multiple pricing plans tailored to your business needs, starting at just ₹1000/month.' },
]

const whoCanBenefit = [
  { icon: '💼', title: 'Freelancers', desc: 'Boost your credibility and attract high-paying clients with a professional business address.' },
  { icon: '🚀', title: 'Startups', desc: 'Cut down on operational costs while focusing on growth and innovation.' },
  { icon: '📈', title: 'SMEs', desc: 'Expand your footprint into Noida\'s competitive market without committing to physical office space.' },
  { icon: '🏢', title: 'Corporates', desc: 'Establish satellite offices to manage regional operations efficiently.' },
]

const topLocationsList = [
  { name: 'Sector 62', desc: 'A hub for corporate offices and premium businesses.' },
  { name: 'Sector 63', desc: 'Known for its vibrant business and lifestyle environment.' },
  { name: 'Sector 18', desc: 'The go-to location for startups and tech companies.' },
  { name: 'Noida Extension', desc: 'Perfect for IT and software firms, with top-tier infrastructure.' },
  { name: 'Sector 2', desc: 'A booming commercial hub with easy connectivity.' },
]

const enterprises = [
  { name: 'XpressBees', logo: '/images/enterprises_logo/xpressbees.webp' },
  { name: 'Blossom Stayz', logo: '/images/enterprises_logo/blossomstayz.webp' },
  { name: "Dr. Reddy's", logo: '/images/enterprises_logo/drreddys.webp' },
  { name: 'NestAway', logo: '/images/enterprises_logo/nestaway.webp' },
  { name: 'Suven', logo: '/images/enterprises_logo/suven.webp' },
  { name: 'Udaan', logo: '/images/enterprises_logo/udaan.webp' },
]

const ctaFeatures = [
  'Prestigious locations across Noida',
  'Compliant for GST & company registration',
  'Save up to 80% versus traditional offices',
  'On-demand meeting rooms',
  'Reliable mail and courier handling',
]

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="hero-bg min-h-[420px] relative flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80"
          alt="Modern coworking space in Noida - Virtual office solutions for startups and businesses"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="max-w-lg mx-auto lg:mx-0 w-full">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                Virtual Office in <span className="text-amber-400">Noida</span>
              </h1>
              <p className="text-gray-200 text-lg mb-6 max-w-md">
                Your one-stop destination for premium virtual office solutions in the heart of India's NCR region. Whether you're a freelancer, a startup, or an established business, our virtual office in Noida helps you project a professional image without the hefty cost of traditional office spaces.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="tel:8882735038" className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2.5 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  8882735038
                </a>
                <ModalTriggerButton className="bg-primary text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-primary-dark transition-colors">
                  Get Started
                </ModalTriggerButton>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* Top Locations Grid */}
      <section className="py-14 px-4 bg-gray-50" id="locations">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
            <div>
              <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">Top Locations</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-3">
                Top Virtual Office<br />Locations in Noida
              </h2>
            </div>
            <p className="text-gray-600 max-w-sm md:text-right text-sm md:pt-10">
              Give your business the address it deserves with our virtual office services. For best offers call{' '}
              <a href="tel:8882735038" className="text-primary font-semibold">8882735038</a>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {locations.map((loc, i) => (
              <ModalTriggerButton key={i} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-primary transition-all cursor-pointer group text-left w-full">
                <div className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">📍</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800 group-hover:text-primary transition-colors">{loc.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Starting {loc.price}/month</p>
                  </div>
                </div>
              </ModalTriggerButton>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-white" id="why-us">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">Why Us</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-4">
              Why Choose Our Virtual Office in Noida?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm">
              Noida, India's premier business hub in the NCR region, is the perfect place to establish a professional presence. Renting a physical office in prime areas can be prohibitively expensive — our virtual office space in Noida gives you the benefits of a prestigious business address without the overhead.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Virtual Offices */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Top Virtual Offices in Noida</h2>
            <p className="text-gray-500 mt-2">Premium addresses, hassle-free setup.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {officeCards.map((card, i) => (
              <ModalTriggerButton key={i} as="div" className="w-full text-left border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow bg-white cursor-pointer">
                <Image src={card.img} alt={`Premium virtual office in ${card.location} - Professional business address in Noida`} width={400} height={160} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-sm">{card.location}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Noida</p>
                  <p className="text-primary font-bold text-lg mt-2">{card.price} <span className="text-xs font-normal text-gray-500">/ month</span></p>
                  <div className="mt-3 w-full border border-gray-300 text-gray-700 py-2 rounded-md text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-colors text-center">
                    Get Quote
                  </div>
                </div>
              </ModalTriggerButton>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Virtual Office Services in Noida</h2>
            <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">Everything you need to run your business with a professional address — without the overhead.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Virtual Office Plans & Pricing</h2>
            <p className="text-gray-500 mt-2 text-sm">Choose the plan that fits your business needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div key={i} className={`rounded-xl border-2 p-6 relative flex flex-col ${plan.popular ? 'border-primary shadow-xl bg-white' : 'border-gray-200 bg-white'}`}>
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

      {/* Who Can Benefit + Top Locations */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Who Can Benefit */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Who Can Benefit from a Virtual Office in Noida?</h2>
            <p className="text-sm text-gray-600 mb-6">From solo professionals to large corporates, our virtual office plans flex around the way you actually work.</p>
            <div className="space-y-4">
              {whoCanBenefit.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Locations List */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Top Locations for Virtual Offices in Noida</h2>
            <p className="text-sm text-gray-600 mb-6">We offer virtual office addresses in the most prestigious and strategically located areas of Noida, ensuring your business is always at the center of action.</p>
            <div className="space-y-3">
              {topLocationsList.map((loc, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-primary mt-0.5">📍</span>
                  <div>
                    <span className="font-semibold text-gray-900">{loc.name} — </span>
                    <span className="text-sm text-gray-600">{loc.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprises */}
      <section className="py-12 px-4 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Enterprises using Virtual Office in Noida</h2>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {enterprises.map((e, i) => (
              <Image key={i} src={e.logo} alt={`${e.name} uses Virtual Office Noida`} width={120} height={36} className="h-[36px] w-auto object-contain grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all mix-blend-multiply" />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Client Success Stories</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">Trusted by 500+ businesses across Noida. Here's what our clients have to say.</p>
            <div className="mt-6 inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              ⭐ 4.9 / 5 average rating — 500+ reviews
            </div>
          </div>
          <TestimonialsGrid reviews={reviews.slice(0, 6)} />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-bg py-14 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="max-w-lg mx-auto lg:mx-0 w-full">
            <h2 className="text-3xl font-bold text-white mb-3">Get Started Today!</h2>
            <p className="text-blue-100 text-sm mb-6 max-w-sm leading-relaxed">
              At Virtual Office Noida, we're committed to helping businesses thrive with premium services and unmatched support. Establish a professional presence, simplify GST registration, or access top-notch meeting facilities.
            </p>
            <ModalTriggerButton className="bg-white text-primary px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors">
              Enquiry Now!
            </ModalTriggerButton>
          </div>
          <div className="space-y-3">
            {ctaFeatures.map((f, i) => (
              <div key={i} className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-amber-400 rounded-full flex-shrink-0"></span>
                <span className="text-white text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      <Footer />
    </>
  )
}
