'use client'
import { useState } from 'react'

export default function LeadForm({ title = "Yes, I'm Interested!", subtitle = "In virtual office Bangalore" }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', requirements: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          requirements: form.requirements,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-xl shadow-xl p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Thank you!</h3>
        <p className="text-gray-600">Our team will contact you within 24 hours.</p>
        <p className="mt-3 text-primary font-semibold">📞 8882735038</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm">
      <h3 className="text-lg font-bold text-center text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-center text-gray-500 mb-4">{subtitle}</p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          required
          value={form.name}
          onChange={e => setForm({...form, name: e.target.value})}
          className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={e => setForm({...form, email: e.target.value})}
          className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <div className="flex gap-2">
          <span className="border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-600 flex items-center gap-1 whitespace-nowrap">
            🇮🇳 +91
          </span>
          <input
            type="tel"
            placeholder="Phone"
            required
            value={form.phone}
            onChange={e => setForm({...form, phone: e.target.value})}
            className="flex-1 border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <textarea
          placeholder="Requirements"
          rows={3}
          value={form.requirements}
          onChange={e => setForm({...form, requirements: e.target.value})}
          className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
        />
        {error && <p className="text-red-500 text-xs text-center">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-3 rounded-md text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60"
        >
          {loading ? 'Sending...' : 'Enquiry Now'}
        </button>
        <p className="text-center text-sm text-gray-500">
          Call Now: <a href="tel:8882735038" className="text-primary font-semibold">8882735038</a>
        </p>
      </form>
    </div>
  )
}
