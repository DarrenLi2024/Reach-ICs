'use client'

import { translator, localHref, type Locale } from '@/lib/i18n'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Upload, Sparkles, ChevronDown } from 'lucide-react'
import { ChipParticles } from '@/components/effects/ChipParticles'

// ============================================================
// 精密 HERO — 基于几何中心对齐、精确间距、克制动效
// ============================================================

const tickerItems = [
  { part: 'STM32F407VGT6', brand: 'ST', qty: '28.5K', price: '$8.42', up: true },
  { part: 'TMS320F28335PGFA', brand: 'TI', qty: '12.3K', price: '$18.75', up: false },
  { part: 'AD7606BSTZ', brand: 'ADI', qty: '15.6K', price: '$14.90', up: true },
  { part: 'LTC6811HG-2', brand: 'ADI', qty: '4.8K', price: '$28.30', up: true },
  { part: 'MT41K256M16TW', brand: 'Micron', qty: '34K', price: '$5.55', up: true },
]

export function HeroSection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 80])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-[#0D1520] overflow-hidden"
    >
      {/* ---- 粒子系统 ---- */}
      <ChipParticles />

      {/* ---- 晶圆背景 SVG ---- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 900 900" className="w-[900px] h-[900px] opacity-[0.035]">
          {/* Concentric wafer rings */}
          {[420, 370, 320, 270, 220, 170, 120, 70].map((r, i) => (
            <circle key={r} cx="450" cy="450" r={r} fill="none"
              stroke={i % 3 === 0 ? '#48BFE4' : i % 3 === 1 ? '#71B941' : '#D6DB30'}
              strokeWidth="0.5" strokeDasharray={i % 2 === 0 ? '8 16' : '3 20'}
              opacity={1 - i * 0.08} />
          ))}
          {/* Cross lines */}
          {[0, 60, 120].map(deg => (
            <line key={deg} x1="450" y1="30" x2="450" y2="870"
              stroke="#48BFE4" strokeWidth="0.3" opacity="0.4"
              transform={`rotate(${deg} 450 450)`} />
          ))}
        </svg>
      </div>

      {/* ---- 主内容 — 精确垂直 & 水平居中 ---- */}
      <motion.div style={{ opacity, y }} className="relative z-20 w-full">
        <div className="section-padding content-container">
          <div className={`mx-auto flex flex-col items-center py-12 text-center ${locale === 'zh' ? 'max-w-[880px]' : 'max-w-[720px]'}`}>

            {/* ---- BADGE ROW ---- */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-wrap justify-center items-center gap-2 mb-10"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#48BFE4] animate-pulse" />
                <span className="text-[11px] font-medium text-slate-300 tracking-wide">ISO 9001:2015</span>
              </span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-white/10" />
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm">
                <Sparkles size={11} className="text-[#D6DB30]" />
                <span className="text-[11px] font-medium text-slate-300 tracking-wide">{t('500+ Partners')}</span>
              </span>
            </motion.div>

            {/* ---- HEADLINE — 精确 letter-spacing ---- */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              className={`mb-6 font-black tracking-[-0.03em] text-white ${locale === 'zh'
                ? 'flex flex-col flex-wrap items-center justify-center gap-y-1 text-[clamp(2.5rem,6.8vw,5.25rem)] leading-[1.12] sm:flex-row sm:gap-x-[0.13em]'
                : 'text-[3.5rem] leading-[0.95] md:text-[5rem] lg:text-[6rem]'}`}
            >
              {locale === 'zh' ? <span className="whitespace-nowrap">{t('Global ICs,')}</span> : t('Global ICs,')}{' '}
              <span className={`bg-gradient-to-r from-[#48BFE4] via-[#71B941] to-[#D6DB30] bg-clip-text text-transparent ${locale === 'zh' ? 'whitespace-nowrap' : ''}`}>
                {t('Reached')}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="mb-12 max-w-[480px] text-balance text-lg leading-relaxed text-slate-400"
            >
              {t('Your global partner for electronic component sourcing — agile, quality-driven, worldwide reach.')}
            </motion.p>

            {/* ---- CTA ROW — 等宽按钮, 对称 ---- */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row items-center gap-3 mb-16"
            >
              <Link
                href={localHref(locale, '/contact')}
                className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#1676B9] to-[#48BFE4] text-white text-[15px] font-semibold tracking-tight hover:shadow-2xl hover:shadow-[#48BFE4]/25 hover:-translate-y-0.5 transition-all duration-300 min-w-[220px] justify-center"
              >
                <Upload size={18} />
                {t('Upload BOM')}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={localHref(locale, '/products')}
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white/[0.04] text-white text-[15px] font-medium tracking-tight border border-white/[0.08] backdrop-blur-sm hover:bg-white/[0.08] hover:border-white/[0.14] transition-all duration-300 min-w-[180px] justify-center"
              >
                {t('Browse Inventory')}
              </Link>
            </motion.div>

            {/* ---- LIVE TICKER BAR — 一行紧凑数据 ---- */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="w-full max-w-[640px]"
            >
              <div className="flex items-center gap-0 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md overflow-hidden">
                <div className="flex items-center gap-2 px-5 py-3 border-r border-white/[0.05] bg-white/[0.02] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6DB30] animate-pulse" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em]">{t('Live')}</span>
                </div>
                <div className="flex items-center flex-1 overflow-hidden">
                  {/* Duplicate for marquee-like feel */}
                  <motion.div
                    className="flex items-center gap-0 shrink-0"
                    animate={{ x: [0, -640] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    {[...tickerItems, ...tickerItems].map((item, i) => (
                      <div key={`${item.part}-${i}`} className="flex items-center gap-3 px-5 py-3 border-r border-white/[0.03] shrink-0">
                        <span className="text-[11px] font-mono text-white font-medium">{item.part}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400">{item.brand}</span>
                        <span className="text-[11px] font-mono text-[#71B941] font-semibold">{item.qty}</span>
                        <span className="text-[11px] font-mono text-white/70">{item.price}</span>
                        <span className={`text-[11px] font-semibold ${item.up ? 'text-[#71B941]' : 'text-red-400'}`}>
                          {item.up ? '↑' : '↓'}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>

      {/* ---- Scroll Indicator ---- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/15"
        >
          <ChevronDown size={20} />
          <span className="text-[9px] uppercase tracking-[0.3em]">{t('Scroll')}</span>
        </motion.div>
      </motion.div>

      {/* ---- Bottom fade ---- */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0D1520] via-[#0D1520]/60 to-transparent pointer-events-none z-10" />
    </section>
  )
}
