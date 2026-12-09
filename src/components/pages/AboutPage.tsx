'use client'

import { translator, type Locale } from '@/lib/i18n'
import { motion } from 'framer-motion'
import { companyFoundedYear, timeline, teamMembers, companyValues, certifications, globalOffices } from '@/lib/data'
import { images } from '@/lib/images'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { MapPin, Phone, Mail, Award, Globe, Shield } from 'lucide-react'

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 bg-[#0D1520] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30] opacity-5" />
        <div className="section-padding relative z-10 text-center content-container-narrow">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-xl text-white mb-6"
          >
            {t('Your Reliable Global')}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#1676B9] via-[#48BFE4] to-[#D6DB30]">{t('Components Partner')}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-lg text-slate-400 leading-relaxed"
          >
            {t('REACH IC is a globally trusted independent distributor of electronic components, delivering agile, high-quality support for clients’ supply chain needs across automotive, industrial, medical, and consumer electronics sectors.')}
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-1 bg-[#0D1520] py-12 border-y border-white/5">
        <div className="section-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { v: companyFoundedYear, l: 'Founded' },
              { v: '30+', l: 'Countries Served' },
              { v: '20+', l: 'Professional Team' },
              { v: '300+', l: 'Clients Served' },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-bold text-white mb-1">{s.v}</div>
                <p className="text-xs text-slate-400 uppercase tracking-wide">{t(s.l)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-spacing bg-white">
        <div className="section-padding content-container-narrow">
          <h2 className="heading-lg text-[#0D1520] mb-8 text-center">{t('Our Story')}</h2>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div key={item.event} className="flex gap-6 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#48BFE4]/10 border-2 border-[#48BFE4]/20 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-[#48BFE4]">{item.year}</span>
                  </div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-[#48BFE4]/20 mt-2" />}
                </div>
                <div className="pt-3">
                  <p className="text-slate-500 leading-relaxed">{t(item.event)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-spacing bg-slate-50">
        <div className="section-padding content-container text-center">
          <h2 className="heading-lg text-[#0D1520] mb-12">{t('Our Values')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {companyValues.map((v) => (
              <div key={v.title} className="glass-card p-7">
                <Shield size={28} className="text-[#48BFE4] mb-4 mx-auto" />
                <h3 className="text-base font-semibold text-[#0D1520] mb-2">{t(v.title)}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{t(v.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-24 section-spacing bg-white">
        <div className="section-padding content-container text-center">
          <h2 className="heading-lg text-[#0D1520] mb-4">{t('Leadership Team')}</h2>
          <p className="text-slate-500 mb-12 max-w-lg mx-auto">
            {t('Senior professionals with deep industry expertise across semiconductor distribution and supply chain management.')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((m) => (
              <div key={m.name} className="glass-card p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30] mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{m.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#0D1520]">{t(m.name)}</h3>
                <p className="text-xs text-[#48BFE4] font-medium mb-2">{t(m.role)}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{t(m.bio)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="section-spacing bg-slate-50">
        <div className="section-padding content-container text-center">
          <Globe size={32} className="text-[#48BFE4] mx-auto mb-4" />
          <h2 className="heading-lg text-[#0D1520] mb-4">{t('Global Presence')}</h2>
          <p className="text-slate-500 mb-12 max-w-lg mx-auto">
            {t('Strategic locations to serve clients worldwide with local expertise and global reach.')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {globalOffices.map((o) => (
              <div key={o.city} className="glass-card p-6 text-left">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={16} className="text-[#48BFE4]" />
                  <span className="text-sm font-semibold text-[#0D1520]">{t(o.city)}</span>
                </div>
                <p className="text-xs text-[#71B941] font-medium mb-2">{t(o.role)}</p>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">{t(o.address)}</p>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Phone size={12} /> {o.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-spacing bg-white">
        <div className="section-padding content-container-narrow text-center">
          <Award size={32} className="text-[#C7924B] mx-auto mb-4" />
          <h2 className="heading-lg text-[#0D1520] mb-12">{t('Certifications & Compliance')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="glass-card p-5 text-center">
                <p className="text-sm font-bold text-[#0D1520] mb-1">{t(cert.name)}</p>
                <p className="text-[10px] text-slate-400">{t(cert.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
