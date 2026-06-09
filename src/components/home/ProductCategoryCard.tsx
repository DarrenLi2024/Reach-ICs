import Image from 'next/image'

interface Props {
  name: string
  slug: string
  brands: string[]
  stock: number
}

export function ProductCategoryCard({ name, slug, brands, stock }: Props) {
  return (
    <div className="group glass-card overflow-hidden cursor-pointer hover:shadow-lg hover:shadow-[#48BFE4]/5 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
        <Image
          src={`/images/product-categories/${slug}.jpg`}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
          quality={80}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-slate-800 mb-2">{name}</h3>
        <p className="text-[11px] text-slate-400 font-mono mb-3">
          <span className="text-[#71B941] font-semibold">{stock.toLocaleString()}</span> in stock
        </p>
        <div className="flex flex-wrap gap-1 mt-auto min-h-[22px]">
          {brands.map((b) => (
            <span key={b} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-mono">{b}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
