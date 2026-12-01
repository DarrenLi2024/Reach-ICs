import { translator, type Locale } from '@/lib/i18n'
import { partnerBrands } from '@/lib/data'

export function BrandMarquee({ locale }: { locale: Locale }) {
  const t = translator(locale)
  // Duplicate for seamless loop
  const brands = [...partnerBrands, ...partnerBrands]

  return (
    <section className="py-16 bg-white border-y border-slate-200/50 overflow-hidden">
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          {t('Trusted Manufacturer Partners')}
        </span>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Row 1 */}
        <div className="flex gap-12 animate-marquee mb-6">
          {brands.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="text-lg font-bold text-slate-200 hover:text-[#48BFE4] transition-colors cursor-default whitespace-nowrap select-none"
            >
              {brand}
            </span>
          ))}
        </div>

        {/* Row 2 — reverse */}
        <div className="flex gap-12 animate-marquee-reverse">
          {brands.slice(0, 10).concat(brands.slice(0, 10)).map((brand, i) => (
            <span
              key={`r-${brand}-${i}`}
              className="text-lg font-bold text-slate-200 hover:text-[#71B941] transition-colors cursor-default whitespace-nowrap select-none"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
