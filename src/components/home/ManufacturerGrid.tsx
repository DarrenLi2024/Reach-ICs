import Image from 'next/image'
import { translator, type Locale } from '@/lib/i18n'
import { partnerBrands } from '@/lib/data'

export function ManufacturerGrid({ locale }: { locale: Locale }) {
  const t = translator(locale)

  return (
    <section aria-labelledby="manufacturer-title" className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
      <div className="section-padding content-container">
        <h2 id="manufacturer-title" className="heading-md mb-8 scroll-mt-28 text-center text-[#0D1520] sm:mb-10">
          {t('Trusted Manufacturer Partners')}
        </h2>

        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-4 lg:grid-cols-5">
          {partnerBrands.map(brand => (
            <li key={brand.name} className="flex min-h-20 items-center justify-center bg-white px-3 py-3 sm:min-h-24 sm:px-4">
              <Image
                src={`/images/manufacturers/${brand.asset}.webp`}
                alt={brand.name}
                width={320}
                height={112}
                sizes="(min-width: 640px) 144px, 42vw"
                className="block h-auto w-full max-w-36"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
