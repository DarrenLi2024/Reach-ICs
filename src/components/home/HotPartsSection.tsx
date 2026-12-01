'use client'

import { locales, translator, localHref, type Locale } from '@/lib/i18n'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { hotParts } from '@/lib/data'
import Link from 'next/link'
import { ArrowRight, TrendingUp } from 'lucide-react'

export function HotPartsSection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-spacing bg-slate-50">
      <div className="section-padding content-container" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-4 block">
              {t('Live Inventory')}
            </span>
            <h2 className="heading-lg text-[#0D1520]">
              {t('Trending Parts') + ' '} <span className="text-[#48BFE4]">{t('Right Now')}</span>
            </h2>
          </div>
          <Link
            href={localHref(locale, '/products')}
            className="group flex items-center gap-2 text-sm font-medium text-[#71B941] hover:text-[#71B941]/80 transition-colors shrink-0"
          >
            {t('Browse All Inventory')}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="glass-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200/50">
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('Part Number')}</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:table-cell">{t('Brand')}</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">{t('Category')}</th>
                  <th className="text-right py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('Stock')}</th>
                  <th className="text-right py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:table-cell">{t('Lead Time')}</th>
                </tr>
              </thead>
              <tbody>
                {hotParts.map((part) => (
                  <tr key={part.partNumber} className="border-b border-slate-200/30 hover:bg-[#48BFE4]/[0.02] transition-colors group cursor-pointer">
                    <td className="py-3.5 px-6 font-mono text-xs font-medium text-[#0D1520] group-hover:text-[#48BFE4] transition-colors">
                      {part.partNumber}
                    </td>
                    <td className="py-3.5 px-6 text-xs text-slate-500 hidden sm:table-cell">{part.brand}</td>
                    <td className="py-3.5 px-6 hidden md:table-cell">
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-200/50 text-slate-500 font-medium">
                        {t(part.category)}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono text-xs font-semibold text-[#71B941]">
                      {part.stock.toLocaleString(locales[locale].regional)}
                    </td>
                    <td className="py-3.5 px-6 text-right hidden sm:table-cell">
                      <span className={`text-xs font-medium ${
                        part.leadTime === 'In Stock' ? 'text-[#71B941]' : 'text-slate-400'
                      }`}>
                        {t(part.leadTime)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
