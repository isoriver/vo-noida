'use client'
import { useState, useEffect } from 'react'
import Script from 'next/script'

export default function TawkTo() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      // Hide on mobile (< 1024px) to avoid overlap with sticky CTA bar
      setIsVisible(window.innerWidth >= 1024)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  if (!isVisible) return null

  return (
    <Script
      src="https://embed.tawk.to/61260c2c649e0a0a5cd2d7ad/1fdu9v3rm"
      strategy="lazyOnload"
      crossOrigin="*"
    />
  )
}
