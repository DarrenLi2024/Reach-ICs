'use client'

import { translator, type Locale } from '@/lib/i18n'
import { useEffect, useRef, useState } from 'react'
import { trustStats } from '@/lib/data'

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  const formatted = target % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  )
}

export function TrustBanner({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <section className="relative -mt-1 bg-[#0D1520] py-14 border-y border-white/5">
      <div className="section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-4">
          {trustStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight">
                {stat.suffix ? <CountUp target={stat.value} suffix={stat.suffix} /> : stat.value}
              </div>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wide">
                {t(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
