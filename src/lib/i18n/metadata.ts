import type { Metadata } from 'next'
import { localHref, locales, type Locale } from './index'

const siteName = 'Reach IC Limited'
const siteUrl = 'https://reach-ics.com'

const pages = {
  '': {
    en: ['Reach IC Limited — Global Electronic Component Distributor', 'Reach IC is a globally trusted independent distributor of electronic components, specializing in sourcing, BOM optimization, and supply chain solutions for automotive, industrial, medical, and consumer electronics.'],
    zh: ['芯创智联 Reach IC — 全球电子元器件分销商', '芯创智联为汽车、工业、医疗和消费电子客户提供元器件采购、物料清单（BOM）优化及供应链服务。'],
    de: ["Reach IC Limited — Globaler Distributor für elektronische Bauteile", "Reach IC bietet weltweite Bauteilbeschaffung, Stücklistenoptimierung und Lieferkettenservice für Industrie, Automobil, Medizintechnik und Unterhaltungselektronik."],
  },
  about: {
    en: ['About Us', 'Learn about Reach IC, our team, and our global electronic component supply network.'],
    zh: ['关于我们', '了解芯创智联的发展历程、管理团队和全球供应网络。'],
    de: ["Über uns", "Erfahren Sie mehr über Reach IC, unser Team und unser weltweites Beschaffungsnetz."],
  },
  products: {
    en: ['Component Catalog', 'Browse electronic component categories and search inventory by part number or brand.'],
    zh: ['产品中心', '浏览电子元器件分类，按型号或品牌查询库存。'],
    de: ["Bauteilkatalog", "Entdecken Sie elektronische Bauteile und durchsuchen Sie den Bestand nach Teilenummer oder Hersteller."],
  },
  quality: {
    en: ['Quality Assurance', 'Explore our component inspection process and quality management standards.'],
    zh: ['质量保障', '了解芯创智联的元器件检验流程和质量管理标准。'],
    de: ["Qualitätssicherung", "Erfahren Sie mehr über unsere Prüfverfahren und Qualitätsstandards für elektronische Bauteile."],
  },
  news: {
    en: ['News & Insights', 'Read semiconductor distribution insights and company updates from Reach IC.'],
    zh: ['新闻与行业洞察', '查看半导体分销行业趋势和芯创智联的公司动态。'],
    de: ["Aktuelles und Branchenwissen", "Lesen Sie Beiträge zum Halbleitervertrieb und aktuelle Meldungen von Reach IC."],
  },
  contact: {
    en: ['Contact Us', 'Contact the Reach IC team about electronic component sourcing and quotes.'],
    zh: ['联系我们', '联系芯创智联团队，咨询电子元器件采购和报价。'],
    de: ["Kontakt", "Kontaktieren Sie Reach IC zur Beschaffung elektronischer Bauteile und für ein Angebot."],
  },
}

export function pageMetadata(locale: Locale, slug: keyof typeof pages): Metadata {
  const [name, description] = pages[slug][locale]
  const title = slug ? `${name} | ${locale === 'zh' ? '芯创智联 Reach IC' : siteName}` : name
  const path = `/${slug}`
  const en = slug ? siteUrl + path : siteUrl
  const zh = siteUrl + localHref('zh', path)
  const de = siteUrl + localHref('de', path)
  const canonical = { en, zh, de }[locale]
  const socialLocale = locales[locale].regional.replace('-', '_')

  return {
    title,
    description,
    authors: [{ name: siteName }],
    icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
    alternates: { canonical, languages: { en, 'zh-CN': zh, de, 'x-default': en } },
    openGraph: {
      title, description, url: canonical, siteName, type: 'website',
      locale: socialLocale,
      alternateLocale: Object.values(locales).map(({ regional }) => regional.replace('-', '_')).filter(value => value !== socialLocale),
    },
  }
}
