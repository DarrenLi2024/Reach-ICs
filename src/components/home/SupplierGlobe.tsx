'use client'

import Image from 'next/image'
import { useState } from 'react'
import { locales, translator, type Locale } from '@/lib/i18n'
import { supplierNodes, type SupplierNode } from '@/lib/data'

const mapWidth = 1200
const mapHeight = 500

const markerTypes = {
  hq: { label: 'HQ', color: '#087b9c' },
  warehouse: { label: 'Warehouse', color: '#48698a' },
  partner: { label: 'Partner Hub', color: '#528127' },
  office: { label: 'Office', color: '#946024' },
} as const

// Each route has its own vertical lane, with the label attached at its nearest edge.
const labelPositions: Record<string, { x: number; y: number; bendX: number }> = {
  us: { x: 200, y: 124, bendX: 220 },
  kr: { x: 931, y: 62, bendX: 970 },
  jp: { x: 1044, y: 112, bendX: 1029 },
  sz: { x: 824, y: 136, bendX: 865 },
  hk: { x: 1044, y: 278, bendX: 990 },
  tw: { x: 1044, y: 194, bendX: 1007 },
  th: { x: 800, y: 234, bendX: 848 },
  my: { x: 800, y: 336, bendX: 855 },
}

function mapPoint(node: SupplierNode) {
  // The Natural Earth backdrop uses the same equirectangular projection.
  // Separate the two Pearl River Delta markers so both remain visible.
  const offset = node.id === 'sz' ? -5 : node.id === 'hk' ? 5 : 0
  return {
    x: 60 + (node.lng + 180) * 3 + offset,
    y: 40 + (82 - node.lat) * 3 + offset,
  }
}

function mapPosition(x: number, y: number) {
  return { left: `${x / mapWidth * 100}%`, top: `${y / mapHeight * 100}%` }
}

export function SupplierGlobe({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [activeId, setActiveId] = useState(supplierNodes[0].id)
  const activeNode = supplierNodes.find(node => node.id === activeId) ?? supplierNodes[0]
  const activeType = markerTypes[activeNode.type]

  return (
    <section aria-labelledby="supplier-network-title" className="section-spacing border-y border-slate-100 bg-[#f5f8f6]">
      <div className="section-padding content-container">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#376b30]">{t('Global Network')}</p>
          <h2 id="supplier-network-title" className="heading-lg scroll-mt-28 text-[#0D1520]">{t('500+ Partners Worldwide')}</h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#dae5e0] bg-white">
          <div className="relative aspect-[12/5] bg-[#fcfdfd]">
            <Image src="/images/world-land-110m.webp" alt="" fill sizes="(min-width: 1280px) 1120px, 100vw" />
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1200 500">
              {supplierNodes.map(node => {
                const point = mapPoint(node)
                const label = labelPositions[node.id]
                const selected = node.id === activeId
                return (
                  <path
                    key={node.id}
                    d={`M${point.x} ${point.y} H${label.bendX} V${label.y} H${label.x}`}
                    fill="none"
                    stroke={node.type === 'hq' || selected ? markerTypes[node.type].color : '#82958d'}
                    strokeWidth={node.type === 'hq' ? 1.8 : selected ? 1.5 : 1}
                    strokeDasharray={node.type === 'hq' || selected ? undefined : '3 3'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
            </svg>

            {supplierNodes.map(node => {
              const point = mapPoint(node)
              const label = labelPositions[node.id]
              const type = markerTypes[node.type]
              const selected = node.id === activeId
              const isHeadquarters = node.type === 'hq'

              return (
                <div key={node.id}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 ${selected ? 'z-10' : ''}`}
                    style={mapPosition(point.x, point.y)}
                  >
                    {isHeadquarters ? (
                      <span className="relative block h-2.5 w-2.5 sm:h-3.5 sm:w-3.5">
                        <span className="absolute -inset-1 rounded-full border border-[#48BFE4]/60 motion-safe:animate-map-ripple" />
                        <span className="absolute -inset-1 hidden rounded-full border border-[#48BFE4]/60 motion-safe:block motion-safe:animate-map-ripple motion-safe:[animation-delay:1.4s]" />
                        <span className="absolute inset-0 motion-safe:animate-map-breathe">
                          <span className="block h-full w-full rotate-45 rounded-[2px] border border-[#087b9c] bg-[#48BFE4] shadow-[0_0_0_1px_white]" />
                        </span>
                      </span>
                    ) : (
                      <span
                        className={`block rounded-full border border-white sm:border-2 ${selected ? 'h-2.5 w-2.5 ring-2 ring-[#a5c69c] sm:h-4 sm:w-4' : 'h-1.5 w-1.5 sm:h-3 sm:w-3'}`}
                        style={{ backgroundColor: type.color }}
                      />
                    )}
                  </span>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="supplier-network-location"
                    onClick={() => setActiveId(node.id)}
                    style={mapPosition(label.x, label.y)}
                    className={`absolute z-20 hidden -translate-y-1/2 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-left leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#376b30] lg:block ${label.x < point.x ? '-translate-x-full' : ''} ${isHeadquarters ? 'border-[#a3d6e5] bg-[#edfaff]' : selected ? 'border-[#a5c69c] bg-[#f0f7ec]' : 'border-[#dce6e0] bg-white hover:border-[#a5c69c]'}`}
                  >
                    <span className="block text-[10px] font-semibold" style={{ color: type.color }}>{t(type.label)}</span>
                    <span className="text-sm font-semibold text-[#0D1520]">{t(node.city)}</span>
                  </button>
                </div>
              )
            })}
          </div>

          <ul className="grid grid-cols-2 gap-2 border-t border-[#e5ede9] p-3 sm:grid-cols-4 sm:p-5 lg:hidden">
            {supplierNodes.map(node => {
              const type = markerTypes[node.type]
              const selected = node.id === activeId
              return (
                <li key={node.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="supplier-network-location"
                    onClick={() => setActiveId(node.id)}
                    className={`flex min-h-14 w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#376b30] ${selected ? 'border-[#a5c69c] bg-[#f0f7ec]' : 'border-[#dce6e0] hover:bg-slate-50'}`}
                  >
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: type.color }} />
                    <span className="text-xs font-semibold text-[#0D1520]">
                      {t(node.city)}
                      <span className="block text-[10px] font-medium text-slate-600">{t(type.label)}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div id="supplier-network-location" aria-live="polite" aria-atomic="true" className="border-t border-[#e5ede9] bg-[#fafcfb] px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span className="font-semibold text-[#0D1520]">{t(activeNode.city)}, {t(activeNode.country)}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold" style={{ color: activeType.color }}>
                {t(activeType.label)}
              </span>
              <span className="text-xs">{activeNode.suppliers.toLocaleString(locales[locale].regional)} {t('suppliers')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
