'use client'

import { translator, type Locale } from '@/lib/i18n'
import { motion } from 'framer-motion'
import { qualitySteps, certifications } from '@/lib/data'
import { Shield, Award, FileText, Download } from 'lucide-react'
import { SearchCheck, ScanEye, Radio, FlaskConical, TestTubeDiagonal, PackageCheck } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  SearchCheck, ScanEye, Radio, FlaskConical, TestTubeDiagonal, PackageCheck,
}

export default function QualityPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-[#0D1520] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30] opacity-5" />
        <div className="section-padding relative z-10 text-center content-container-narrow">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-xl text-white mb-6"
          >
            {t('Quality') + ' '} <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#1676B9] via-[#48BFE4] to-[#D6DB30]">{t('Assurance')}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-lg text-slate-400 leading-relaxed"
          >
            {t('Every component undergoes rigorous multi-stage verification. Our ISO 9001:2015 certified process ensures authenticity, reliability, and full traceability.')}
          </motion.p>
        </div>
      </section>

      {/* Process Detail */}
      <section className="section-spacing bg-white">
        <div className="section-padding content-container-narrow">
          <h2 className="heading-lg text-[#0D1520] text-center mb-16">{t('Inspection Process')}</h2>
          <div className="space-y-12">
            {qualitySteps.map((step) => {
              const Icon = iconMap[step.icon]
              return (
                <div key={step.title} className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl bg-[#48BFE4]/10 border border-[#48BFE4]/20 flex items-center justify-center shrink-0">
                    <Icon size={28} className="text-[#48BFE4]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-[#48BFE4] bg-[#48BFE4]/10 px-2 py-0.5 rounded-full">
                        {t('Step') + ' '} {step.step}
                      </span>
                      <h3 className="text-xl font-semibold text-[#0D1520]">{t(step.title)}</h3>
                    </div>
                    <p className="text-slate-500 leading-relaxed">{t(step.desc)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-spacing bg-slate-50">
        <div className="section-padding content-container-narrow text-center">
          <Award size={36} className="text-[#C7924B] mx-auto mb-4" />
          <h2 className="heading-lg text-[#0D1520] mb-12">{t('Certifications')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="glass-card p-5">
                <Shield size={24} className="text-[#71B941] mx-auto mb-2" />
                <p className="text-xs font-bold text-[#0D1520] mb-1">{t(cert.name)}</p>
                <p className="text-[10px] text-slate-400">{t(cert.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download */}
      <section className="py-20 bg-[#0D1520] text-center">
        <div className="section-padding content-container-narrow">
          <Download size={40} className="text-[#48BFE4] mx-auto mb-6" />
          <h2 className="heading-md text-white mb-4">{t('Quality Policy Document')}</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            {t('Download our complete quality management system documentation, including inspection procedures and counterfeit prevention protocols.')}
          </p>
          {locale !== 'en' ? (
            <a href="mailto:ruby@reach-ics.com" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#48BFE4] text-[#0D1520] font-semibold hover:bg-[#48BFE4]/90">
              <FileText size={18} /> {t('Request quality policy by email')}
            </a>
          ) : (
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#48BFE4] text-[#0D1520] text-base font-semibold hover:bg-[#48BFE4]/90 transition-all">
              <FileText size={18} /> Download Quality Policy (PDF)
            </button>
          )}
        </div>
      </section>
    </>
  )
}
