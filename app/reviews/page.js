import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import { reviews } from '@/lib/data'

export const metadata = {
  title: 'Client Reviews | Virtual Office Noida | 4.9/5 Rating',
  description: 'Read 500+ client reviews for Virtual Office Noida. Trusted by startups, freelancers & enterprises for GST registration and business address needs.',
  alternates: { canonical: 'https://virtualofficenoida.in/reviews' },
  openGraph: {
    title: 'Client Reviews | Virtual Office Noida | 4.9/5 Rating',
    description: 'Read 500+ client reviews for Virtual Office Noida. Rated 4.9/5 by startups, freelancers & enterprises.',
    url: 'https://virtualofficenoida.in/reviews',
    images: [{ url: 'https://virtualofficenoida.in/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Reviews | Virtual Office Noida | 4.9/5 Rating',
    description: 'Read 500+ client reviews. Rated 4.9/5 by startups, freelancers & enterprises.',
    images: ['https://virtualofficenoida.in/opengraph-image'],
  },
}

export default function ReviewsPage() {
  return (
    <>
      <Navbar />
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900">Client Success Stories</h1>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">Trusted by 500+ businesses across Noida. Here's what our clients have to say.</p>
            <div className="mt-6 inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              ⭐ 4.9 / 5 average rating — 500+ reviews
            </div>
          </div>
          <TestimonialsGrid reviews={reviews} />
        </div>
      </section>
      <Footer />
    </>
  )
}
