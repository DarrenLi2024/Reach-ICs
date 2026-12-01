'use client'

import { translator, type Locale } from '@/lib/i18n'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { certifications } from '@/lib/data'
import Image from 'next/image'
import { Shield } from 'lucide-react'

export function CertWall({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="section-padding content-container" ref={ref}>
        <div className="text-center mb-10">
          <h2 className="heading-lg text-slate-900 mb-3">{t('Certified') + ' '} <span className="text-[#48BFE4]">{t('Excellence')}</span></h2>
        </div>

        {/* Certificate Photo */}
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-3xl mx-auto">
            <Image src="/images/Reach-MP1.webp" alt={t('Reach IC business card')} width={1500} height={900} className="w-full h-auto" priority />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {certifications.map((cert, i) => (
            <motion.div key={cert.name}
              initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card p-5 text-center group hover:-translate-y-1 transition-all cursor-default">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-[#48BFE4]/10 to-[#71B941]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield size={22} className="text-[#48BFE4]" />
              </div>
              <p className="text-xs font-bold text-slate-800 mb-1">{t(cert.name)}</p>
              <p className="text-[10px] text-slate-400">{t(cert.desc)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
