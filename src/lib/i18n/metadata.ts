import type { Metadata } from 'next'
import { localHref, locales, type Locale } from './index'

const siteName = 'REACH IC Limited'
const siteUrl = 'https://reach-ics.com'

const pages = {
  '': {
    en: ['REACH IC Limited — Global Electronic Component Distributor', 'REACH IC is a globally trusted independent distributor of electronic components, specializing in sourcing, BOM optimization, and supply chain solutions for automotive, industrial, medical, and consumer electronics.'],
    zh: ['REACH IC — 全球电子元器件分销商', 'REACH IC为汽车、工业、医疗和消费电子客户提供元器件采购、物料清单（BOM）优化及供应链服务。'],
    de: ["REACH IC Limited — Globaler Distributor für elektronische Bauteile", "REACH IC bietet weltweite Bauteilbeschaffung, Stücklistenoptimierung und Lieferkettenservice für Industrie, Automobil, Medizintechnik und Unterhaltungselektronik."],
  },
  about: {
    en: ['About Us', 'Learn about REACH IC, our team, and our global electronic component supply network.'],
    zh: ['关于我们', '了解REACH IC的发展历程、管理团队和全球供应网络。'],
    de: ["Über uns", "Erfahren Sie mehr über REACH IC, unser Team und unser weltweites Beschaffungsnetz."],
  },
  products: {
    en: ['Component Catalog', 'Browse electronic component categories and search inventory by part number or brand.'],
    zh: ['产品中心', '浏览电子元器件分类，按型号或品牌查询库存。'],
    de: ["Bauteilkatalog", "Entdecken Sie elektronische Bauteile und durchsuchen Sie den Bestand nach Teilenummer oder Hersteller."],
  },
  quality: {
    en: ['Quality Assurance', 'Explore our component inspection process and quality management standards.'],
    zh: ['质量保障', '了解REACH IC的元器件检验流程和质量管理标准。'],
    de: ["Qualitätssicherung", "Erfahren Sie mehr über unsere Prüfverfahren und Qualitätsstandards für elektronische Bauteile."],
  },
  news: {
    en: ['News & Insights', 'Read semiconductor distribution insights and company updates from REACH IC.'],
    zh: ['新闻与行业洞察', '查看半导体分销行业趋势和REACH IC的公司动态。'],
    de: ["Aktuelles und Branchenwissen", "Lesen Sie Beiträge zum Halbleitervertrieb und aktuelle Meldungen von REACH IC."],
  },
  contact: {
    en: ['Contact Us', 'Contact the REACH IC team about electronic component sourcing and quotes.'],
    zh: ['联系我们', '联系REACH IC团队，咨询电子元器件采购和报价。'],
    de: ["Kontakt", "Kontaktieren Sie REACH IC zur Beschaffung elektronischer Bauteile und für ein Angebot."],
  },
}

export function pageMetadata(locale: Locale, slug: keyof typeof pages): Metadata {
  const [name, description] = pages[slug][locale]
  const title = slug ? `${name} | REACH IC` : name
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
    icons: { icon: { url: '/reach-ic-icon.png', type: 'image/png', sizes: '64x64' } },
    alternates: { canonical, languages: { en, 'zh-CN': zh, de, 'x-default': en } },
    openGraph: {
      title, description, url: canonical, siteName, type: 'website',
      locale: socialLocale,
      alternateLocale: Object.values(locales).map(({ regional }) => regional.replace('-', '_')).filter(value => value !== socialLocale),
    },
  }
}
