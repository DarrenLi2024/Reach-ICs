'use client'

import { translator, localHref, type Locale } from '@/lib/i18n'
import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { productCategories } from '@/lib/data'
import { ProductCategoryCard } from '@/components/home/ProductCategoryCard'
import { ArrowRight, X } from 'lucide-react'

const allBrands = Array.from(new Set(productCategories.flatMap(c => c.brands))).sort()

export function ProductSection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeBrand, setActiveBrand] = useState<string | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const filtered = productCategories.filter(cat => {
    if (activeCategory && cat.name !== activeCategory) return false
    if (activeBrand && !cat.brands.includes(activeBrand)) return false
    return true
  })

  return (
    <section className="section-spacing bg-slate-50">
      <div className="section-padding content-container" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71B941] mb-3 block">{t('Product Lines')}</span>
            <h2 className="heading-lg text-slate-900">{t('Semiconductor') + ' '} <span className="text-[#71B941]">{t('Portfolio')}</span></h2>
          </div>
          <Link href={localHref(locale, '/products')} className="group flex items-center gap-2 text-sm font-medium text-[#48BFE4] hover:text-[#1676B9] transition-colors shrink-0">
            {t('Full Catalog') + ' '} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{t('Filter:')}</span>
          <div className="flex flex-wrap gap-2">
            {productCategories.map(cat => (
              <button key={cat.name} onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
                className={`text-[11px] px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeCategory === cat.name ? 'bg-[#71B941] text-white shadow-sm' : 'bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200'
                }`}>{t(cat.name)}</button>
            ))}
          </div>
          <span className="text-slate-300 text-xs mx-1">|</span>
          <div className="flex flex-wrap gap-1.5">
            {allBrands.slice(0, 8).map(brand => (
              <button key={brand} onClick={() => setActiveBrand(activeBrand === brand ? null : brand)}
                className={`text-[10px] px-2 py-1 rounded font-mono transition-all ${
                  activeBrand === brand ? 'bg-[#48BFE4] text-white' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-200'
                }`}>{brand}</button>
            ))}
          </div>
          {(activeCategory || activeBrand) && (
            <button onClick={() => { setActiveCategory(null); setActiveBrand(null) }} className="flex items-center gap-1 text-[10px] text-red-400 hover:text-red-500"><X size={12} /> {' ' + t('Clear')}</button>
          )}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((cat, i) => (
              <motion.div key={cat.name} layout
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, delay: i * 0.03 }}>
                <ProductCategoryCard locale={locale} {...cat} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
