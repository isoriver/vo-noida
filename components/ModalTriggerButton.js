'use client'
import { useState } from 'react'
import LeadFormModal from './LeadFormModal'

export default function ModalTriggerButton({ children, className, as = 'button' }) {
  const [open, setOpen] = useState(false)

  const Component = as

  return (
    <>
      <Component className={className} onClick={() => setOpen(true)}>
        {children}
      </Component>
      <LeadFormModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}
