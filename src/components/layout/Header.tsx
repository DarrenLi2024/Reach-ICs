'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail, Globe, ChevronDown } from 'lucide-react'
import Link from 'next/link'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Quality', href: '/quality' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-[#0D1520] text-slate-400 text-xs font-medium">
        <div className="section-padding flex items-center justify-between h-9">
          <div className="flex items-center gap-6">
            <a href="tel:+8613972192481" className="flex items-center gap-1.5 hover:text-[#48BFE4] transition-colors">
              <Phone size={12} /> +86 139 7219 2481
            </a>
            <span className="w-px h-3 bg-slate-400/20" />
            <a href="mailto:sales@reach-ics.com" className="flex items-center gap-1.5 hover:text-[#48BFE4] transition-colors">
              <Mail size={12} /> sales@reach-ics.com
            </a>
            <span className="w-px h-3 bg-slate-400/20" />
            <span className="flex items-center gap-1.5">
              <Globe size={12} /> EN / 中文
            </span>
          </div>
          <Link href="/contact" className="text-[#48BFE4] hover:text-[#48BFE4]-deep transition-colors font-semibold">
            Request Quote →
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D1520]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/10'
            : 'bg-[#0D1520] border-b border-white/5'
        }`}
      >
        <div className="section-padding flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo */}
            <div className="flex gap-0.5">
              <div className="w-1.5 h-4 rounded-sm bg-[#48BFE4]" />
              <div className="w-1.5 h-4 rounded-sm bg-[#71B941]" />
              <div className="w-1.5 h-4 rounded-sm bg-[#D6DB30]" />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-white font-bold text-xl tracking-tight">REACH</span>
              <span className="text-[#48BFE4] font-bold text-xl tracking-tight">IC</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-[#48BFE4] text-[#0D1520] text-sm font-semibold hover:bg-[#48BFE4]/90 transition-all hover:shadow-lg hover:shadow-[#48BFE4]/20"
            >
              Upload BOM
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white hover:text-[#48BFE4] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div
          className={`lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#0D1520] z-40 transition-all duration-300 ${
            mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          <nav className="flex flex-col p-6 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-lg font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 px-5 py-3.5 rounded-xl bg-[#48BFE4] text-[#0D1520] text-center text-base font-semibold hover:bg-[#48BFE4]/90 transition-all"
            >
              Upload BOM
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
