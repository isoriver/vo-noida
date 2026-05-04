'use client'
import { useState } from 'react'
import LeadFormModal from './LeadFormModal'

export default function ModalTriggerButton({ children, className }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <LeadFormModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}
