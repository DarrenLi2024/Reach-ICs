'use client'

import { locales, translator, localHref, type Locale } from '@/lib/i18n'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { productCategories, hotParts } from '@/lib/data'
import { ProductCategoryCard } from '@/components/home/ProductCategoryCard'
import { Search, Upload, FileSpreadsheet, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ProductsPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [search, setSearch] = useState('')

  const filteredParts = hotParts.filter((p) =>
    p.partNumber.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    t(p.category).toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-[#0D1520] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30] opacity-5" />
        <div className="section-padding relative z-10 text-center content-container-narrow">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="heading-xl text-white mb-6">
            {t('Component') + ' '} <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#1676B9] via-[#48BFE4] to-[#D6DB30]">{t('Catalog')}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="text-lg text-slate-400 mb-8">
            {t('Browse our extensive inventory or upload your BOM for instant quoting.')}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex items-center gap-3 justify-center">
            <Link href={localHref(locale, '/contact')} className="px-6 py-3 rounded-xl bg-[#48BFE4] text-[#0D1520] text-sm font-semibold hover:bg-[#48BFE4]/90 transition-all flex items-center gap-2">
              <Upload size={16} /> {' ' + t('Upload BOM')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-spacing bg-white">
        <div className="section-padding content-container">
          <h2 className="heading-lg text-slate-900 mb-8">{t('Product Categories')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {productCategories.map((cat) => (
              <ProductCategoryCard locale={locale} key={cat.slug} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Inventory Table */}
      <section className="py-16 bg-slate-50">
        <div className="section-padding content-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <h2 className="heading-md text-[#0D1520]">{t('Inventory Search')}</h2>
            <div className="relative w-full sm:w-80">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" aria-label={t('Inventory Search')} placeholder={t('Search part number or brand...')} value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-slate-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-[#48BFE4]/20 transition-all" />
            </div>
          </div>
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200/50 bg-slate-50/50">
                    <th className="text-left py-3.5 px-6 text-xs font-semibold text-slate-400 uppercase">{t('Part Number')}</th>
                    <th className="text-left py-3.5 px-6 text-xs font-semibold text-slate-400 uppercase hidden sm:table-cell">{t('Brand')}</th>
                    <th className="text-left py-3.5 px-6 text-xs font-semibold text-slate-400 uppercase hidden md:table-cell">{t('Category')}</th>
                    <th className="text-right py-3.5 px-6 text-xs font-semibold text-slate-400 uppercase">{t('Stock')}</th>
                    <th className="text-right py-3.5 px-6 text-xs font-semibold text-slate-400 uppercase hidden sm:table-cell">{t('Lead Time')}</th>
                    <th className="text-center py-3.5 px-6 text-xs font-semibold text-slate-400 uppercase">{t('Quote')}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredParts.map((part) => (
                    <tr key={part.partNumber} className="border-b border-slate-200/30 hover:bg-[#48BFE4]/[0.02] transition-colors">
                      <td className="py-3 px-6 font-mono text-xs font-medium text-[#0D1520]">{part.partNumber}</td>
                      <td className="py-3 px-6 text-xs text-slate-500 hidden sm:table-cell">{part.brand}</td>
                      <td className="py-3 px-6 hidden md:table-cell">
                        <span className="text-xs px-2 py-0.5 rounded bg-slate-200/50 text-slate-500 font-medium">{t(part.category)}</span>
                      </td>
                      <td className="py-3 px-6 text-right font-mono text-xs font-semibold text-[#71B941]">{part.stock.toLocaleString(locales[locale].regional)}</td>
                      <td className="py-3 px-6 text-right hidden sm:table-cell">
                        <span className={`text-xs font-medium ${part.leadTime === 'In Stock' ? 'text-[#71B941]' : 'text-slate-400'}`}>{t(part.leadTime)}</span>
                      </td>
                      <td className="py-3 px-6 text-center">
                        <Link href={localHref(locale, '/contact')} className="inline-flex items-center gap-1 text-xs font-medium text-[#48BFE4] hover:text-[#1676B9] transition-colors">{t('RFQ') + ' '} <ArrowRight size={12} /></Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0D1520] text-center">
        <div className="section-padding content-container-narrow">
          <FileSpreadsheet size={40} className="text-[#48BFE4] mx-auto mb-6" />
          <h2 className="heading-md text-white mb-4">{t('Need a Custom BOM Quote?')}</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            {t('Upload your bill of materials and receive a detailed quotation within 24 hours. Our AI-powered matching finds the best prices across 500+ manufacturers.')}
          </p>
          <Link href={localHref(locale, '/contact')} className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#48BFE4] text-[#0D1520] text-base font-semibold hover:bg-[#48BFE4]/90 transition-all">
            <Upload size={18} /> {' ' + t('Upload Your BOM')}
          </Link>
        </div>
      </section>
    </>
  )
}
