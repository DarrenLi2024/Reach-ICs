'use client'

import { formatNewsDate, translator, type Locale } from '@/lib/i18n'
import { motion } from 'framer-motion'
import { newsArticles } from '@/lib/data'
import { CalendarDays, Tag, ArrowRight } from 'lucide-react'

export default function NewsPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <>
      <section className="relative py-24 bg-[#0D1520] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30] opacity-5" />
        <div className="section-padding relative z-10 text-center content-container-narrow">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="heading-xl text-white mb-6">
            {t('News &') + ' '} <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#1676B9] via-[#48BFE4] to-[#D6DB30]">{t('Insights')}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="text-lg text-slate-400">
            {t('Industry intelligence and company updates from the world of semiconductor distribution.')}
          </motion.p>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="section-padding content-container-narrow">
          <div className="space-y-8">
            {newsArticles.map((article) => (
              <div key={article.id} id={article.id} className="scroll-mt-24 glass-card p-8 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1.5"><CalendarDays size={14} />{formatNewsDate(locale, article.date)}</span>
                  <span className="flex items-center gap-1.5"><Tag size={14} />{t(article.category)}</span>
                </div>
                <h2 className="text-xl font-semibold text-[#0D1520] mb-3">{t(article.title)}</h2>
                <p className="text-slate-500 leading-relaxed mb-4">{t(article.excerpt)}</p>
                {locale === 'en' && (
                  <button className="flex items-center gap-1.5 text-sm font-medium text-[#48BFE4] hover:text-[#48BFE4]-deep transition-colors">
                    Read More <ArrowRight size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
