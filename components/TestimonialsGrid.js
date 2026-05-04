import Image from 'next/image'
import Stars from './Stars'

export default function TestimonialsGrid({ reviews }) {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
      {reviews.map((r, i) => (
        <div key={i} className="break-inside-avoid bg-gray-50 border border-gray-100 rounded-xl p-5">
          <Stars count={r.rating} />
          <p className="text-sm text-gray-700 leading-relaxed mt-3 mb-4">"{r.text}"</p>
          <div className="flex items-center gap-3">
            <Image src={r.avatar} alt={r.name} width={36} height={36} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">{r.name}</p>
              {r.company && <p className="text-xs text-gray-500">{r.company}</p>}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
