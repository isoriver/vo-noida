'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏢</span>
            <span className="font-bold text-gray-900 text-lg">virtualofficebangalore</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="mailto:contact@virtualofficebangalore.in" className="text-sm text-gray-600 hover:text-primary flex items-center gap-1">
              ✉️ contact@virtualofficebangalore.in
            </a>
            <Link href="/reviews" className="text-sm text-gray-700 hover:text-primary font-medium">Reviews</Link>
            <Link href="/pricing" className="text-sm text-gray-700 hover:text-primary font-medium">Pricing</Link>
            <Link href="/contact" className="bg-primary text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-primary-dark transition-colors">
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
            <div className="w-5 h-0.5 bg-gray-700 mb-1"></div>
            <div className="w-5 h-0.5 bg-gray-700 mb-1"></div>
            <div className="w-5 h-0.5 bg-gray-700"></div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 pt-3 space-y-3">
            <Link href="/reviews" className="block text-sm text-gray-700 font-medium">Reviews</Link>
            <Link href="/pricing" className="block text-sm text-gray-700 font-medium">Pricing</Link>
            <Link href="/contact" className="block bg-primary text-white px-4 py-2 rounded-md text-sm font-semibold text-center">Contact Us</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
