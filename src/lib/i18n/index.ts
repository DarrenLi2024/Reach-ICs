import { de } from './de'
import { zh } from './zh'

export const locales = {
  en: { lang: 'en', regional: 'en-US', name: 'English', shortName: 'EN' },
  zh: { lang: 'zh-CN', regional: 'zh-CN', name: '简体中文', shortName: '中文' },
  de: { lang: 'de', regional: 'de-DE', name: 'Deutsch', shortName: 'DE' },
} as const

export type Locale = keyof typeof locales

const translations = { en: {}, zh, de } satisfies Record<Locale, Readonly<Record<string, string>>>

export function translator(locale: Locale) {
  const dictionary: Readonly<Record<string, string>> = translations[locale]
  return (text: string) => Object.hasOwn(dictionary, text) ? dictionary[text] : text
}

export function localHref(locale: Locale, href: string) {
  if (locale === 'en' || !href.startsWith('/') || href.startsWith('//')) return href
  return href === '/' ? `/${locale}` : `/${locale}${href}`
}

export function formatNewsDate(locale: Locale, date: string) {
  if (locale !== 'de') return date
  return new Intl.DateTimeFormat(locales.de.regional, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))
}
