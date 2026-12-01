'use client'

import { translator, type Locale } from '@/lib/i18n'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '@/lib/data'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

export function TestimonialsSection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = useCallback((dir: number) => {
    setDirection(dir)
    setActive(prev => (prev + dir + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => go(1), 5000)
    return () => clearInterval(timer)
  }, [go])

  const testimonial = testimonials[active]

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding content-container-narrow text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7924B] mb-3 block">{t('Client Stories')}</span>
        <h2 className="heading-lg text-slate-900 mb-8">
          {t('Trusted by') + ' '} <span className="text-[#C7924B]">{testimonials.length * 60}{t('+ Clients')}</span> {' ' + t('Worldwide')}
        </h2>

        {/* Carousel */}
        <div className="relative glass-card p-10 md:p-14 min-h-[280px] flex flex-col items-center justify-center">
          {/* Stars */}
          <div className="flex items-center gap-0.5 mb-6">
            {Array.from({ length: testimonial.rating }).map((_, j) => (
              <Star key={j} size={18} className="text-[#C7924B] fill-[#C7924B]" />
            ))}
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 40 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center">
              <Quote size={28} className="text-[#48BFE4]/10 mb-4" />
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mb-8 italic">
                &ldquo;{t(testimonial.quote)}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-slate-800">{testimonial.name}</p>
                <p className="text-xs text-slate-400">{t(testimonial.role)}, {t(testimonial.company)}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Arrows */}
          <button onClick={() => go(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-sm border border-slate-200 text-slate-400 hover:text-[#48BFE4] hover:border-[#48BFE4] transition-all flex items-center justify-center">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => go(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-sm border border-slate-200 text-slate-400 hover:text-[#48BFE4] hover:border-[#48BFE4] transition-all flex items-center justify-center">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Dots + Progress */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
              className={`transition-all rounded-full ${
                i === active ? 'w-8 h-2 bg-[#48BFE4]' : 'w-2 h-2 bg-slate-200 hover:bg-slate-300'
              }`} />
          ))}
        </div>
      </div>
    </section>
  )
}
