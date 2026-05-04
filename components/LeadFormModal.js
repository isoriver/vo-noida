'use client'
import { useEffect } from 'react'
import LeadForm from './LeadForm'

export default function LeadFormModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative z-10 w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-500 hover:text-gray-800 font-bold text-lg leading-none z-20"
          aria-label="Close"
        >
          ×
        </button>
        <LeadForm title="Get in touch" subtitle="Tell us a bit about your needs and our team will reach out shortly." />
      </div>
    </div>
  )
}
