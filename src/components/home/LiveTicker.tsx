'use client'

import { locales, translator, type Locale } from '@/lib/i18n'
import { useEffect, useState, useRef } from 'react'
import { TrendingUp, TrendingDown, Zap } from 'lucide-react'
import { inventoryTicker } from '@/lib/data'

export function LiveTicker({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [mounted, setMounted] = useState(false)
  const offsetRef = useRef(0)
  const elRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    const el = elRef.current
    if (!el) return
    const timer = setInterval(() => {
      offsetRef.current -= 0.3
      el.style.transform = `translateX(${offsetRef.current}px)`
    }, 30)
    return () => clearInterval(timer)
  }, [])

  // duplicate for infinite scroll
  const items = [...inventoryTicker, ...inventoryTicker, ...inventoryTicker]

  return (
    <section className="bg-[#0D1520] border-y border-white/[0.06] py-3 overflow-hidden relative">
      {/* Label */}
      <div className="absolute left-0 top-0 bottom-0 z-20 flex items-center px-5 content-container bg-gradient-to-r from-[#0D1520] via-[#0D1520] to-transparent">
        <div className="flex items-center gap-2 text-xs font-bold text-[#D6DB30] uppercase tracking-[0.15em] whitespace-nowrap">
          <Zap size={14} className="animate-pulse" />
          {t('Live Market')}
        </div>
      </div>
      {/* Fade right */}
      <div className="absolute right-0 top-0 bottom-0 z-20 w-32 bg-gradient-to-l from-[#0D1520] to-transparent pointer-events-none" />

      {/* Scrolling Items */}
      <div ref={elRef} className="flex items-center gap-0" style={mounted ? { willChange: 'transform' } : undefined}>
        {items.map((item, i) => (
          <div key={`${item.part}-${i}`} className="flex items-center gap-4 px-5 py-1.5 shrink-0 border-r border-white/[0.04]">
            <span className="text-xs font-mono text-white font-medium">{item.part}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400">{item.brand}</span>
            <span className="text-xs font-mono text-[#71B941] font-semibold">{item.qty.toLocaleString(locales[locale].regional)}</span>
            <span className="text-xs font-mono text-white/70">${item.price.toFixed(2)}</span>
            <span className={`text-xs font-semibold flex items-center gap-0.5 ${item.change >= 0 ? 'text-[#71B941]' : 'text-red-400'}`}>
              {item.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {item.change > 0 ? '+' : ''}{item.change}%
            </span>
            <span className="text-[10px] text-slate-500">{t(item.leadTime)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
