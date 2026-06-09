'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, DollarSign, Clock, Truck } from 'lucide-react'

const demoParts = [
  { label: 'STM32F407VGT6 (MCU)', basePrice: 8.42 },
  { label: 'AD7606BSTZ (ADC)', basePrice: 14.90 },
  { label: 'IRS2092STRPBF (Audio Amp)', basePrice: 2.95 },
  { label: 'MT41K256M16TW-107:P (DRAM)', basePrice: 5.55 },
]

export function PriceCalculator() {
  const [part, setPart] = useState(demoParts[0])
  const [qty, setQty] = useState(1000)
  const [result, setResult] = useState({ unitPrice: 0, total: 0, discount: 0, leadTime: '', saving: 0 })

  useEffect(() => {
    const discount = qty >= 10000 ? 0.15 : qty >= 5000 ? 0.10 : qty >= 1000 ? 0.05 : 0
    const unitPrice = part.basePrice * (1 - discount)
    const total = unitPrice * qty
    const saving = part.basePrice * qty - total
    const leadTime = qty >= 10000 ? '4-6 weeks' : qty >= 5000 ? '2-3 weeks' : 'In Stock'
    setResult({ unitPrice, total, discount, leadTime, saving })
  }, [part, qty])

  return (
    <section className="section-spacing bg-gradient-to-br from-[#0D1520] to-[#152238] relative overflow-hidden">
      {/* Decorative hex grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'52\' viewBox=\'0 0 60 52\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpolygon points=\'30 0 60 15 60 37 30 52 0 37 0 15\' fill=\'none\' stroke=\'%2348BFE4\' stroke-width=\'0.5\'/%3E%3C/svg%3E")', backgroundSize: '60px 52px' }} />

      <div className="section-padding content-container-narrow relative z-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-3 block">Quick Estimator</span>
        <h2 className="heading-lg text-white mb-3">
          Real-Time <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#48BFE4] to-[#71B941]">Price Calculator</span>
        </h2>
        <p className="text-slate-400 mb-10 text-sm">Select a component and quantity to see volume pricing with instant lead time estimate.</p>

        <div className="glass-card-dark p-8">
          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            <div className="text-left">
              <label className="block text-xs font-semibold text-slate-300 mb-2">Component</label>
              <select value={part.label} onChange={(e) => setPart(demoParts.find(p => p.label === e.target.value) || demoParts[0])}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#48BFE4] transition-colors appearance-none cursor-pointer">
                {demoParts.map(p => <option key={p.label} value={p.label} className="bg-slate-800">{p.label}</option>)}
              </select>
            </div>
            <div className="text-left">
              <label className="block text-xs font-semibold text-slate-300 mb-2">Quantity: <span className="text-[#48BFE4] font-mono">{qty.toLocaleString()}</span></label>
              <input type="range" min="100" max="50000" step="100" value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/[0.08] accent-[#48BFE4]"
                style={{ accentColor: '#48BFE4' }} />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>100</span><span>50,000</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: DollarSign, label: 'Unit Price', value: `$${result.unitPrice.toFixed(2)}`, color: '#48BFE4' },
              { icon: Calculator, label: 'Total', value: `$${result.total.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0})}`, color: '#71B941' },
              { icon: Clock, label: 'Est. Lead Time', value: result.leadTime, color: '#D6DB30' },
              { icon: Truck, label: 'You Save', value: `$${result.saving.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0})}`, color: '#C7924B' },
            ].map((card) => {
              const Icon = card.icon
              return (
                <motion.div key={card.label}
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 text-center">
                  <Icon size={18} className="mx-auto mb-2" style={{ color: card.color }} />
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{card.label}</p>
                  <p className="text-sm font-bold text-white font-mono">{card.value}</p>
                </motion.div>
              )
            })}
          </div>

          {result.discount > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#71B941]/10 border border-[#71B941]/20">
              <span className="text-xs text-[#71B941] font-semibold">
                🎉 Volume discount applied: {(result.discount * 100).toFixed(0)}%
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
