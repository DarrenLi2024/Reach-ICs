'use client'

import { translator, localHref, type Locale } from '@/lib/i18n'
import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { qualitySteps } from '@/lib/data'
import { images } from '@/lib/images'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { SearchCheck, ScanEye, Radio, FlaskConical, TestTubeDiagonal, PackageCheck, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import Link from 'next/link'

const iconMap: Record<string, React.ElementType> = {
  SearchCheck, ScanEye, Radio, FlaskConical, TestTubeDiagonal, PackageCheck,
}

export function QualitySection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [activeStep, setActiveStep] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const step = qualitySteps[activeStep]
  const Icon = iconMap[step.icon]
  const prev = () => setActiveStep(s => (s - 1 + qualitySteps.length) % qualitySteps.length)
  const next = () => setActiveStep(s => (s + 1) % qualitySteps.length)

  return (
    <section className="section-spacing bg-[#0D1520] relative overflow-hidden" ref={ref}>
      {/* Wafer background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg viewBox="0 0 600 600" className="w-full h-full">
          {[300, 250, 200, 150, 100].map((r, i) => (
            <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="#48BFE4" strokeWidth="0.5" strokeDasharray={i % 2 === 0 ? '6 12' : '3 15'} />
          ))}
        </svg>
      </div>

      <div className="section-padding relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-3 block">{t('Quality Assurance')}</span>
          <h2 className="heading-lg text-white mb-3">
            {t('ISO 9001 Certified') + ' '} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#48BFE4] to-[#71B941]">{t('Inspection Lab')}</span>
          </h2>
          <p className="text-slate-400 text-sm">
            {t('Every component undergoes 6-stage verification. Click through each step below.')}
          </p>
        </div>

        {/* Lab Photo — 实验室/检测场景 */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative aspect-[2.2/1] rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl">
            <OptimizedImage src="/images/qc.jpg" alt={t('Chip inspection in REACH IC quality lab')} />
          </div>
        </div>

        {/* Interactive Stage Display */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card-dark p-8 md:p-12 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <motion.div key={activeStep}
                initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="relative w-32 h-32 shrink-0">
                <div className="w-full h-full rounded-3xl bg-gradient-to-br from-[#48BFE4]/20 to-[#71B941]/20 border border-[#48BFE4]/20 flex items-center justify-center" />
                <div className="absolute inset-4 rounded-2xl bg-gradient-to-br from-[#48BFE4]/30 to-[#71B941]/30 flex items-center justify-center animate-pulse-glow">
                  <Icon size={48} className="text-[#48BFE4]" />
                </div>
              </motion.div>
              <div className="text-center md:text-left">
                <div className="flex items-center gap-3 mb-3 justify-center md:justify-start">
                  <span className="text-xs font-bold text-[#48BFE4] bg-[#48BFE4]/10 px-3 py-1 rounded-full font-mono">{t('Stage') + ' '} {step.step}/6</span>
                  <span className="text-white text-xl font-bold">{t(step.title)}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed max-w-md">{t(step.desc)}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.08] text-slate-400 hover:text-white hover:border-[#48BFE4]/30 transition-all flex items-center justify-center">
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-3">
              {qualitySteps.map((s, i) => (
                <button key={s.step} onClick={() => setActiveStep(i)}
                  className={`transition-all ${
                    i === activeStep ? 'w-10 h-10 rounded-full bg-gradient-to-br from-[#48BFE4] to-[#71B941] text-white text-xs font-bold'
                    : i < activeStep ? 'w-8 h-8 rounded-full bg-[#71B941]/30 text-[#71B941] text-[10px] font-bold'
                    : 'w-8 h-8 rounded-full bg-white/[0.06] text-slate-500 text-[10px] font-bold hover:bg-white/[0.1]'
                  }`}>{s.step}</button>
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.08] text-slate-400 hover:text-white hover:border-[#48BFE4]/30 transition-all flex items-center justify-center">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href={localHref(locale, '/quality')} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/[0.08] text-slate-300 text-sm font-medium hover:bg-white/[0.1] hover:border-[#48BFE4]/30 transition-all">
            <Play size={14} className="text-[#48BFE4]" /> {' ' + t('View Full Inspection Process')}
          </Link>
        </div>
      </div>
    </section>
  )
}
