import type { Locale } from '@/lib/i18n'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

import { HeroSection } from '@/components/home/HeroSection'
import { LiveTicker } from '@/components/home/LiveTicker'
import { TrustBanner } from '@/components/home/TrustBanner'
import { CapabilitiesSection } from '@/components/home/CapabilitiesSection'
import { BomUploadZone } from '@/components/home/BomUploadZone'
import { ProductSection } from '@/components/home/ProductSection'

// --- Below Fold — Lazy Loaded ---
const ManufacturerGrid       = dynamic(() => import('@/components/home/ManufacturerGrid').then(m => ({ default: m.ManufacturerGrid })))
const QualitySection     = dynamic(() => import('@/components/home/QualitySection').then(m => ({ default: m.QualitySection })))
const MarketDashboard    = dynamic(() => import('@/components/home/MarketDashboard').then(m => ({ default: m.MarketDashboard })))
const SupplierGlobe      = dynamic(() => import('@/components/home/SupplierGlobe').then(m => ({ default: m.SupplierGlobe })))
const IndustrySection    = dynamic(() => import('@/components/home/IndustrySection').then(m => ({ default: m.IndustrySection })))
const HotPartsSection    = dynamic(() => import('@/components/home/HotPartsSection').then(m => ({ default: m.HotPartsSection })))
const TestimonialsSection = dynamic(() => import('@/components/home/TestimonialsSection').then(m => ({ default: m.TestimonialsSection })))
const CertWall           = dynamic(() => import('@/components/home/CertWall').then(m => ({ default: m.CertWall })))
const NewsSection        = dynamic(() => import('@/components/home/NewsSection').then(m => ({ default: m.NewsSection })))
const CTASection         = dynamic(() => import('@/components/home/CTASection').then(m => ({ default: m.CTASection })))
const RfqFab             = dynamic(() => import('@/components/home/RfqFab').then(m => ({ default: m.RfqFab })))

function Loading() {
  return <div className="h-32 flex items-center justify-center bg-slate-50/50">
    <div className="w-5 h-5 border-2 border-[#48BFE4]/30 border-t-[#48BFE4] rounded-full animate-spin" />
  </div>
}

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      {/* Critical */}
      <HeroSection locale={locale} />
      <LiveTicker locale={locale} />
      <TrustBanner locale={locale} />
      <CapabilitiesSection locale={locale} />
      <BomUploadZone locale={locale} />
      <ProductSection locale={locale} />

      {/* Lazy */}
      <Suspense fallback={<Loading />}><ManufacturerGrid locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><QualitySection locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><MarketDashboard locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><SupplierGlobe locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><IndustrySection locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><HotPartsSection locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><TestimonialsSection locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><CertWall locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><NewsSection locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><CTASection locale={locale} /></Suspense>
      <Suspense fallback={<Loading />}><RfqFab locale={locale} /></Suspense>
    </>
  )
}
