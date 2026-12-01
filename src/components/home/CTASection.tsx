import { translator, localHref, type Locale } from '@/lib/i18n'
import Link from 'next/link'
import { Upload, PhoneCall, MailQuestion } from 'lucide-react'

const ctaCards = [
  {
    icon: Upload,
    title: 'Upload BOM List',
    desc: 'Get instant pricing on your full bill of materials. 24-hour response guaranteed.',
    href: '/contact',
    accent: 'cyan' as const,
  },
  {
    icon: PhoneCall,
    title: 'Schedule a Call',
    desc: 'Speak directly with a senior sourcing specialist about your requirements.',
    href: '/contact',
    accent: 'green' as const,
  },
  {
    icon: MailQuestion,
    title: 'Email Inquiry',
    desc: 'Send us your RFQ and receive a detailed proposal within one business day.',
    href: 'mailto:ruby@reach-ics.com',
    accent: 'yellow' as const,
  },
]

const accentClasses = {
  cyan: 'bg-[#48BFE4]/10 text-[#48BFE4] border-[#48BFE4]/20 group-hover:bg-[#48BFE4] group-hover:text-[#0D1520]',
  green: 'bg-[#71B941]/10 text-[#71B941] border-[#71B941]/20 group-hover:bg-[#71B941] group-hover:text-[#0D1520]',
  yellow: 'bg-[#71B941]/10 text-[#D6DB30] border-[#D6DB30]/20 group-hover:bg-[#D6DB30] group-hover:text-[#0D1520]',
}

export function CTASection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <section className="section-spacing bg-[#0D1520] relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(72,191,228,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(72,191,228,0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="section-padding relative z-10 text-center">
        <h2 className="heading-lg text-white mb-4">
          {t('Ready to Streamline Your')}{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#1676B9] via-[#48BFE4] to-[#D6DB30]">{t('Supply Chain?')}</span>
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-12 text-lg leading-relaxed">
          {t('Three ways to get started. Choose the option that works best for your team.')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 content-container-narrow">
          {ctaCards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.title}
                href={localHref(locale, card.href)}
                className="group glass-card-dark p-8 hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl border mb-5 transition-all ${accentClasses[card.accent]}`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{t(card.title)}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{t(card.desc)}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
