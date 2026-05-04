'use client'
import { useState } from 'react'

const faqs = [
  { q: 'What is a virtual office in Bangalore?', a: 'A virtual office in Bangalore provides you with a prestigious business address, mail handling, and access to meeting rooms — without the cost of a physical office. It lets you maintain a professional presence in prime Bangalore locations like MG Road, Indiranagar, or Koramangala.' },
  { q: 'How much does a virtual office in Bangalore cost?', a: 'Virtual office plans in Bangalore start from just ₹625/month for a mailing address. Business registration packages start at ₹899/year, making it one of the most affordable ways to establish a business presence.' },
  { q: 'Can I use a virtual office for GST registration?', a: 'Yes! Our virtual office plans include all required documents for GST registration — rental agreements, NOCs, and utility bills — making the process smooth and compliant.' },
  { q: 'Are virtual offices legal in Bangalore?', a: 'Absolutely. Virtual offices are fully legal in India and widely used by startups, freelancers, and corporates. They are recognised by the Government of India for GST and company registration purposes.' },
  { q: 'What documents are provided with a virtual office?', a: 'You receive a rental agreement, NOC from the landlord, and utility bills — all the documents required for GST registration, company incorporation, and bank account opening.' },
  { q: 'Can I conduct meetings in a virtual office?', a: 'Yes. Our plans include access to well-equipped conference rooms and meeting spaces at our Bangalore locations on an on-demand basis.' },
  { q: 'Can I register my company with a virtual office address?', a: 'Yes, you can use our virtual office address as your registered company address with the Ministry of Corporate Affairs (MCA), provided you have the appropriate plan that includes company registration documents.' },
  { q: 'Do you provide mail handling services?', a: 'Yes. We provide professional mail and courier handling at all our Bangalore locations. You can receive notifications and forward your mail wherever you are.' },
  { q: 'Can startups benefit from virtual offices?', a: 'Definitely! Virtual offices are ideal for startups — you get a credible business address in a prime Bangalore location, reduce overhead costs by up to 80%, and focus your budget on growth instead of rent.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-16 px-4 bg-white" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(({ q, a }) => ({
              "@type": "Question",
              "name": q,
              "acceptedAnswer": { "@type": "Answer", "text": a },
            })),
          }),
        }}
      />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Answers to your virtual office questions
        </h2>
        <div className="divide-y divide-gray-200 border-t border-gray-200">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full flex items-center justify-between py-4 text-left text-sm font-medium text-gray-800 hover:text-primary"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-label={`Toggle answer: ${faq.q}`}
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-gray-400 text-lg">{open === i ? '∧' : '∨'}</span>
              </button>
              {open === i && (
                <div className="pb-4 text-sm text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
