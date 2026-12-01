'use client'

import { translator, type Locale } from '@/lib/i18n'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supplierNodes, SupplierNode } from '@/lib/data'
import { images } from '@/lib/images'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { MapPin, Building2, Package, Users } from 'lucide-react'

const typeConfig = {
  hq:    { icon: Building2, color: '#48BFE4', label: 'HQ' },
  warehouse: { icon: Package, color: '#71B941', label: 'Warehouse' },
  partner: { icon: Users,    color: '#D6DB30', label: 'Partner Hub' },
  office: { icon: MapPin,    color: '#C7924B', label: 'Office' },
} as const

// Mercator projection
function toPct(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * 100
  const latRad = (lat * Math.PI) / 180
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2))
  const y = 50 - (mercN * 100) / (2 * Math.PI)
  return { x, y }
}

export function SupplierGlobe({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [activeNode, setActiveNode] = useState<SupplierNode | null>(null)

  return (
    <section className="section-spacing bg-[#0D1520] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{ backgroundImage: 'linear-gradient(rgba(72,191,228,1) 1px, transparent 1px), linear-gradient(90deg, rgba(72,191,228,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="section-padding relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-3 block">{t('Global Network')}</span>
          <h2 className="heading-lg text-white mb-3">{t('500+ Partners Worldwide')}</h2>
        </div>

        {/* ====== SINGLE MAP — Photo + Nodes OVERLAY ====== */}
        <div className="relative mx-auto rounded-2xl overflow-hidden border border-white/[0.08]" style={{ maxWidth: 896 }}>
          {/* Photo as map background */}
          <div className="relative w-full" style={{ paddingBottom: '45%' }}>
            <OptimizedImage src={images.global.network} alt={t('Global supply chain network')} />
          </div>

          {/* Connection lines SVG — on top of photo */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
            {supplierNodes.slice(1).map((node, i) => {
              const hq = toPct(22.543, 114.058)
              const pt = toPct(node.lat, node.lng)
              return (
                <motion.line key={node.id}
                  x1={hq.x} y1={hq.y} x2={pt.x} y2={pt.y}
                  stroke={i % 2 === 0 ? '#48BFE4' : '#71B941'}
                  strokeWidth="0.15" opacity="0.35"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: i * 0.15 }} />
              )
            })}
          </svg>

          {/* Nodes — on top of photo */}
          {supplierNodes.map((node) => {
            const pt = toPct(node.lat, node.lng)
            const cfg = typeConfig[node.type]
            const isActive = activeNode?.id === node.id
            return (
              <button key={node.id}
                onClick={() => setActiveNode(isActive ? null : node)}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              >
                <span className="absolute inset-0 -m-2.5 rounded-full animate-ping opacity-25 block"
                  style={{ backgroundColor: cfg.color }} />
                <span className="block w-3.5 h-3.5 rounded-full border-2 transition-transform hover:scale-125"
                  style={{ backgroundColor: cfg.color + '35', borderColor: cfg.color, boxShadow: `0 0 14px ${cfg.color}50` }} />
              </button>
            )
          })}

          {/* Active node popup — on top of photo */}
          <AnimatePresence>
            {activeNode && (() => {
              const pt = toPct(activeNode.lat, activeNode.lng)
              const cfg = typeConfig[activeNode.type]
              const Icon = cfg.icon
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 5 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="absolute z-30 glass-card-dark px-4 py-3 shadow-2xl"
                  style={{ left: `${Math.min(Math.max(pt.x, 10), 70)}%`, top: `${Math.max(pt.y - 12, 4)}%` }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={13} style={{ color: cfg.color }} />
                    <span className="text-white text-xs font-semibold">{t(activeNode.city)}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400">{t(cfg.label)}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">{t(activeNode.country)} &middot; {activeNode.suppliers} {' ' + t('suppliers')}</p>
                </motion.div>
              )
            })()}
          </AnimatePresence>
        </div>

        {/* Legend row — outside map */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
          {Object.entries(typeConfig).map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full block" style={{ backgroundColor: cfg.color }} />
              <span className="text-[10px] text-slate-500">{t(cfg.label)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
