'use client'

import Link from 'next/link'
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-white mt-16">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Little Palm Cafe</h2>
            <p className="text-white/70 text-sm">
              Fresh comfort food delivered fast with bold flavors and quick service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="text-white/70 hover:text-white transition">All Products</Link></li>
              <li><Link href="/shop" className="text-white/70 hover:text-white transition">New Arrivals</Link></li>
              <li><Link href="/shop" className="text-white/70 hover:text-white transition">Deals</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-white/70 hover:text-white transition">About</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-white transition">Contact</Link></li>
              <li><Link href="/" className="text-white/70 hover:text-white transition">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-white/70 hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition">Shipping Info</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition">Returns</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/70 text-sm">
            © {currentYear} Baby Needs. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0 text-sm">
            <a href="#" className="text-white/70 hover:text-white transition">Privacy Policy</a>
            <a href="#" className="text-white/70 hover:text-white transition">Terms of Service</a>
            <a href="#" className="text-white/70 hover:text-white transition">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
