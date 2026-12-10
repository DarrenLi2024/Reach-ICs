import { translator, localHref, type Locale } from '@/lib/i18n'
import Link from 'next/link'
import { BrandLogo } from './BrandLogo'
import { MapPin, Linkedin, MessageCircle, ExternalLink } from 'lucide-react'
import { productCategories, shenzhenOfficeAddress } from '@/lib/data'

const footerLinks = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Team', href: '/about#team' },
    { label: 'Quality Policy', href: '/quality' },
    { label: 'Careers', href: '/contact' },
  ],
  Services: [
    { label: 'BOM Optimization', href: '/products' },
    { label: 'Shortage Sourcing', href: '/products' },
    { label: 'Excess Inventory', href: '/contact' },
    { label: 'Technical Support', href: '/contact' },
  ],
  Products: productCategories.slice(0, 5).map((cat) => ({
    label: cat.name,
    href: `/products#${cat.slug}`,
  })),
}

export function Footer({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      {/* Main Footer */}
      <div className="section-padding py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <BrandLogo className="block w-[136px] max-w-full sm:w-[152px]" sizes="(min-width: 640px) 152px, 136px" />
            <p className="text-sm leading-relaxed max-w-sm">
              {t('Your reliable global electronic component partner. ISO 9001 certified, 500+ manufacturer partnerships, delivering quality and agility worldwide.')}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <MapPin size={12} className="text-[#1676B9] shrink-0" />
              <span>
                {t(shenzhenOfficeAddress)}
              </span>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-[#e9f7fc] hover:text-[#0D1520] transition-all">
                <Linkedin size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-[#e9f7fc] hover:text-[#0D1520] transition-all">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-[#e9f7fc] hover:text-[#0D1520] transition-all">
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-3">
              <h4 className="text-[#0D1520] font-semibold text-sm tracking-wide uppercase">{t(title)}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={localHref(locale, link.href)} className="text-sm hover:text-[#125577] transition-colors link-underline">
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="section-padding py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} {' ' + t('REACH IC Limited. All rights reserved.')}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="#" className="hover:text-[#125577] transition-colors">{t('Privacy Policy')}</Link>
            <Link href="#" className="hover:text-[#125577] transition-colors">{t('Terms of Service')}</Link>
            <span className="text-slate-600">{t('ISO 9001:2015 Certified')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
