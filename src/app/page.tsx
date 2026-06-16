import dynamic from 'next/dynamic'
import { Suspense } from 'react'

// --- First Screen — Critical Path (with SSR-safe wrappers) ---
const HeroSection = dynamic(() => import('@/components/home/HeroSection').then(m => ({ default: m.HeroSection })), { ssr: false })
import { LiveTicker } from '@/components/home/LiveTicker'
import { TrustBanner } from '@/components/home/TrustBanner'
import { CapabilitiesSection } from '@/components/home/CapabilitiesSection'
import { BomUploadZone } from '@/components/home/BomUploadZone'
import { ProductSection } from '@/components/home/ProductSection'

// --- Below Fold — Lazy Loaded ---
const BrandMarquee       = dynamic(() => import('@/components/home/BrandMarquee').then(m => ({ default: m.BrandMarquee })))
const PriceCalculator    = dynamic(() => import('@/components/home/PriceCalculator').then(m => ({ default: m.PriceCalculator })))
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

export default function HomePage() {
  return (
    <>
      {/* Critical */}
      <HeroSection />
      <LiveTicker />
      <TrustBanner />
      <CapabilitiesSection />
      <BomUploadZone />
      <ProductSection />

      {/* Lazy */}
      <Suspense fallback={<Loading />}><BrandMarquee /></Suspense>
      <Suspense fallback={<Loading />}><PriceCalculator /></Suspense>
      <Suspense fallback={<Loading />}><QualitySection /></Suspense>
      <Suspense fallback={<Loading />}><MarketDashboard /></Suspense>
      <Suspense fallback={<Loading />}><SupplierGlobe /></Suspense>
      <Suspense fallback={<Loading />}><IndustrySection /></Suspense>
      <Suspense fallback={<Loading />}><HotPartsSection /></Suspense>
      <Suspense fallback={<Loading />}><TestimonialsSection /></Suspense>
      <Suspense fallback={<Loading />}><CertWall /></Suspense>
      <Suspense fallback={<Loading />}><NewsSection /></Suspense>
      <Suspense fallback={<Loading />}><CTASection /></Suspense>
      <Suspense fallback={<Loading />}><RfqFab /></Suspense>
    </>
  )
}
