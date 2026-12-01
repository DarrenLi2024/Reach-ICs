'use client'

import { translator, type Locale } from '@/lib/i18n'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { capabilities } from '@/lib/data'
import { images } from '@/lib/images'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import {
  Globe, AlertTriangle, BarChart3, ShieldCheck, Landmark, Lightbulb
} from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Globe, AlertTriangle, BarChart3, ShieldCheck, Landmark, Lightbulb,
}

const colorClasses: Record<string, string> = {
  cyan: 'bg-[#48BFE4]/10 text-[#48BFE4] border-[#48BFE4]/20',
  green: 'bg-[#71B941]/10 text-[#71B941] border-[#71B941]/20',
  yellow: 'bg-[#71B941]/10 text-[#D6DB30] border-[#D6DB30]/20',
  gold: 'bg-[#C7924B]/10 text-[#C7924B] border-[#C7924B]/20',
}

export function CapabilitiesSection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding content-container" ref={ref}>
        {/* Hero Photo — 办公室团队 */}
        <div className="relative w-full aspect-[2.5/1] rounded-2xl overflow-hidden mb-16 shadow-lg">
          <OptimizedImage src={images.office.team} alt={t('Reach IC team collaborating in modern office')} priority />
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-4 block">
            {t('What We Do')}
          </span>
          <h2 className="heading-lg text-slate-900 mb-4">
            {t('Value-Driven Semiconductor') + ' '} <span className="text-[#48BFE4]">{t('Channel Services')}</span>
          </h2>
          <p className="text-slate-500 leading-relaxed">
            {t('Beyond distribution — we provide end-to-end supply chain solutions that give you competitive advantage.')}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => {
            const Icon = iconMap[cap.icon]
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group glass-card p-8 hover:shadow-lg hover:shadow-[#48BFE4]/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border mb-5 ${colorClasses[cap.color]} group-hover:scale-110 transition-transform`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{t(cap.title)}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{t(cap.desc)}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
