import { formatNewsDate, translator, localHref, type Locale } from '@/lib/i18n'
import Link from 'next/link'
import { newsArticles } from '@/lib/data'
import { ArrowRight, CalendarDays, Tag } from 'lucide-react'

export function NewsSection({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <section className="section-spacing bg-slate-50">
      <div className="section-padding content-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-4 block">
              {t('News & Insights')}
            </span>
            <h2 className="heading-lg text-[#0D1520]">
              {t('Industry') + ' '} <span className="text-[#48BFE4]">{t('Intelligence')}</span>
            </h2>
          </div>
          <Link
            href={localHref(locale, '/news')}
            className="group flex items-center gap-2 text-sm font-medium text-[#48BFE4] hover:text-[#48BFE4]-deep transition-colors shrink-0"
          >
            {t('View All Articles')}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsArticles.map((article) => (
            <Link
              key={article.id}
              href={localHref(locale, `/news#${article.id}`)}
              className="group glass-card overflow-hidden hover:-translate-y-1 transition-all duration-300"
            >
              {/* Category bar */}
              <div className="h-1 bg-gradient-to-br from-[#1676B9] via-[#48BFE4] via-[#71B941] to-[#D6DB30]" />

              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={12} />
                    {formatNewsDate(locale, article.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag size={12} />
                    {t(article.category)}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-[#0D1520] mb-2 group-hover:text-[#48BFE4] transition-colors line-clamp-2">
                  {t(article.title)}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {t(article.excerpt)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
