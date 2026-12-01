'use client'

import { translator, type Locale } from '@/lib/i18n'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { industrySolutions } from '@/lib/data'
import { Car, Factory, Stethoscope, Smartphone, BatteryCharging, RadioTower } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  Car, Factory, Stethoscope, Smartphone, BatteryCharging, RadioTower,
}

export function IndustrySection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding content-container" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6DB30] mb-4 block">
            {t('Industry Solutions')}
          </span>
          <h2 className="heading-lg text-[#0D1520] mb-4">
            {t('Empowering') + ' '} <span className="text-[#48BFE4]">{t('Global Innovation')}</span>
          </h2>
          <p className="text-slate-500 leading-relaxed">
            {t('Tailored component solutions across six critical industries, each with specialized compliance and supply chain requirements.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industrySolutions.map((ind, i) => {
            const Icon = iconMap[ind.icon]
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group glass-card p-8 relative overflow-hidden hover:-translate-y-1 transition-all duration-300"
              >
                {/* Accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#71B941]/10 text-[#D6DB30] mb-5">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-[#0D1520] mb-2">{t(ind.title)}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{t(ind.desc)}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#48BFE4] bg-[#48BFE4]/5 px-2.5 py-1 rounded-full">
                  {t(ind.compliance)}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
