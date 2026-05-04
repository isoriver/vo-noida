import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🏢</span>
              <span className="font-bold text-white text-lg">virtualofficebangalore</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              India's #1 platform for finding and booking Virtual Offices, Co-working Spaces, and Private Offices in Bangalore.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:8882735038" className="hover:text-white flex items-center gap-2">
                  📞 8882735038
                </a>
              </li>
              <li>
                <a href="mailto:contact@virtualofficebangalore.in" className="hover:text-white flex items-center gap-2">
                  ✉️ contact@virtualofficebangalore.in
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Navigate</h4>
            <div className="flex flex-col md:flex-row md:flex-wrap md:gap-4 space-y-1 md:space-y-0 text-sm">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/pricing" className="hover:text-white">Pricing</Link>
              <Link href="/reviews" className="hover:text-white">Reviews</Link>
              <Link href="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
          © 2026 Virtual Office Bangalore. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
