'use client'

import { translator, type Locale } from '@/lib/i18n'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { marketData } from '@/lib/data'
import { TrendingUp, TrendingDown, Gauge, Flame } from 'lucide-react'

export function MarketDashboard({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding content-container-narrow" ref={ref}>
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7924B] mb-3 block">{t('Market Intelligence')}</span>
          <h2 className="heading-lg text-slate-900 mb-3">
            {t('Component Market') + ' '} <span className="text-[#48BFE4]">{t('Dashboard')}</span>
          </h2>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            {t('Real-time lead time trends, pricing indices, and demand heatmaps across major component categories.')}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Lead Time Bar Chart */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-6">
              <Gauge size={16} className="text-[#48BFE4]" />
              <h3 className="text-sm font-semibold text-slate-800">{t('Lead Time (Weeks)')}</h3>
            </div>
            <div className="space-y-3">
              {marketData.leadTimes.map((item) => (
                <div key={item.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">{t(item.category)}</span>
                    <span className="font-mono text-slate-400">{item.weeks}{t('w')}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} animate={isInView ? { width: `${(item.weeks / 30) * 100}%` } : {}}
                      transition={{ duration: 1, delay: 0.3 }}
                      className={`h-full rounded-full ${
                        item.trend === 'up' ? 'bg-gradient-to-r from-[#C7924B] to-red-400' :
                        item.trend === 'down' ? 'bg-gradient-to-r from-[#48BFE4] to-[#71B941]' :
                        'bg-gradient-to-r from-slate-300 to-slate-400'
                      }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hot Categories */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-6">
              <Flame size={16} className="text-[#D6DB30]" />
              <h3 className="text-sm font-semibold text-slate-800">{t('Hottest Categories')}</h3>
              <span className="text-[10px] text-slate-400 ml-auto">{t('Demand Index')}</span>
            </div>
            <div className="space-y-3">
              {marketData.hotCategories.map((item) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">{t(item.name)}</span>
                    <span className="font-mono font-semibold text-[#71B941] flex items-center gap-1">
                      <TrendingUp size={10} />+{item.change}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} animate={isInView ? { width: `${item.demand}%` } : {}}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#D6DB30] to-[#71B941]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Price Index Sparkline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card p-6 mt-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-[#71B941]" />
            <h3 className="text-sm font-semibold text-slate-800">{t('Component Price Index — 2026')}</h3>
            <span className="text-xs font-mono text-[#71B941] ml-auto">{t('+5.7% YTD')}</span>
          </div>
          {/* Mini bar chart */}
          <div className="flex items-end gap-3 h-24">
            {marketData.priceIndex.map((item) => (
              <div key={item.month} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-mono text-slate-400">{item.value.toFixed(1)}</span>
                <motion.div
                  initial={{ height: 0 }} animate={isInView ? { height: `${(item.value / 110) * 100}%` } : {}}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="w-full bg-gradient-to-t from-[#48BFE4]/40 to-[#48BFE4] rounded-t-md min-h-[4px]" />
                <span className="text-[10px] text-slate-400">{t(item.month)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
