'use client'

import { localHref, locales, translator, type Locale } from '@/lib/i18n'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowUpRight, Check, Globe, Mail, Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { BrandLogo } from './BrandLogo'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Quality', href: '/quality' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

const quoteButton = 'rounded-xl bg-[#48BFE4] px-4 py-2.5 text-sm font-semibold text-[#0D1520] transition-colors hover:bg-[#68ccea]'

export function Header({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const pathname = usePathname()
  const currentPath = locale === 'en' ? pathname : pathname.slice(locale.length + 1) || '/'
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [open])

  const closePanel = () => dialog.current?.close()

  const switchLanguage = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    closePanel()
    const { search, hash } = window.location
    if (!search && !hash) return

    event.preventDefault()
    window.location.assign(event.currentTarget.href + search + hash)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="section-padding flex h-16 items-center justify-between gap-3 lg:h-[72px]">
        <Link href={localHref(locale, '/')} className="shrink-0">
          <BrandLogo
            className="block w-24 min-[375px]:w-28 sm:w-36 lg:w-32 xl:w-40"
            sizes="(min-width: 1280px) 160px, (min-width: 1024px) 128px, (min-width: 640px) 144px, (min-width: 375px) 112px, 96px"
          />
        </Link>

        <nav aria-label={t('Navigation')} className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={localHref(locale, link.href)}
              aria-current={currentPath === link.href ? 'page' : undefined}
              className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 aria-[current=page]:bg-[#e9f7fc] aria-[current=page]:text-[#125577] xl:px-4"
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <Link href={localHref(locale, '/contact')} className={`hidden whitespace-nowrap lg:block ${quoteButton}`}>
            {t('Upload BOM')}
          </Link>
          <button
            type="button"
            aria-label={t('Open menu')}
            aria-controls="site-sidebar"
            aria-expanded={open}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            onClick={() => {
              dialog.current?.showModal()
              setOpen(true)
            }}
          >
            <Menu aria-hidden="true" size={19} />
            <span className="hidden xl:inline">{t('Menu')}</span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        id="site-sidebar"
        aria-labelledby="site-sidebar-title"
        onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) closePanel() }}
        className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-sm overflow-y-auto overscroll-contain border-0 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-[#0D1520]/40"
      >
        <div className="min-h-full">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
            <h2 id="site-sidebar-title" className="text-lg font-semibold">{t('Menu')}</h2>
            <button
              type="button"
              aria-label={t('Close menu')}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              onClick={closePanel}
            >
              <X aria-hidden="true" size={22} />
            </button>
          </div>

          <div className="space-y-7 px-6 py-6">
            <nav aria-label={t('Navigation')} className="grid grid-cols-2 gap-1 lg:hidden">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={localHref(locale, link.href)}
                  aria-current={currentPath === link.href ? 'page' : undefined}
                  onClick={closePanel}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 aria-[current=page]:bg-[#e9f7fc] aria-[current=page]:text-[#125577]"
                >
                  {t(link.label)}
                </Link>
              ))}
            </nav>

            <div>
              <h3 className="mb-3 text-sm font-semibold">{t('Contact Information')}</h3>
              <div className="space-y-1">
                <a href="tel:+8613972192481" className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm text-slate-700 hover:bg-slate-100">
                  <Phone aria-hidden="true" size={17} className="text-[#1676B9]" /> +86 139 7219 2481
                </a>
                <a href="mailto:ruby@reach-ics.com" className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm text-slate-700 hover:bg-slate-100">
                  <Mail aria-hidden="true" size={17} className="text-[#1676B9]" /> ruby@reach-ics.com
                </a>
              </div>
            </div>

            <nav aria-labelledby="site-language-title" className="border-t border-slate-200 pt-5">
              <h3 id="site-language-title" className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <Globe aria-hidden="true" size={17} className="text-[#1676B9]" /> {t('Language')}
              </h3>
              <ul className="space-y-1">
                {(Object.keys(locales) as Locale[]).map(language => {
                  const { lang, name } = locales[language]
                  const style = 'flex min-h-10 items-center justify-between rounded-lg px-3 text-sm font-medium'
                  return (
                    <li key={language}>
                      {language === locale ? (
                        <span lang={lang} aria-current="true" className={`${style} bg-[#e9f7fc] text-[#125577]`}>
                          {name} <Check aria-hidden="true" size={16} />
                        </span>
                      ) : (
                        <Link
                          href={localHref(language, currentPath)}
                          hrefLang={lang}
                          lang={lang}
                          onClick={switchLanguage}
                          className={`${style} text-slate-700 hover:bg-slate-100`}
                        >
                          {name}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>

            <Link href={localHref(locale, '/contact')} onClick={closePanel} className={`flex items-center justify-between gap-2 ${quoteButton}`}>
              {t('Request Quote')} <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  )
}
