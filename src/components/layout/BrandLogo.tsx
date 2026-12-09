import Image from 'next/image'

export function BrandLogo({ className, sizes }: { className: string; sizes: string }) {
  return (
    <span className={className}>
      <Image
        src="/images/reach-ic-logo.png"
        alt="REACH IC"
        width={1687}
        height={292}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </span>
  )
}
