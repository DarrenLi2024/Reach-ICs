'use client'

import { locales, translator, localHref, type Locale } from '@/lib/i18n'
import { useState, useCallback, DragEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileSpreadsheet, CheckCircle, Loader2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const mockParsedLines = [
  { partNumber: 'STM32F407VGT6', qty: 5000, price: 8.42, status: 'In Stock' },
  { partNumber: 'AD7606BSTZ', qty: 2000, price: 14.90, status: 'In Stock' },
  { partNumber: 'LTC6811HG-2#3ZZPBF', qty: 800, price: 28.30, status: 'Low Stock' },
  { partNumber: 'EP4CE22F17C8N', qty: 1200, price: 32.10, status: 'In Stock' },
  { partNumber: 'IRS2092STRPBF', qty: 10000, price: 2.95, status: 'In Stock' },
]

export function BomUploadZone({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [parsed, setParsed] = useState(false)
  const [totalPrice, setTotalPrice] = useState(0)

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    simulateUpload()
  }, [])

  const simulateUpload = () => {
    setUploading(true)
    let elapsed = 0
    const interval = setInterval(() => {
      elapsed += 200
      if (elapsed >= 2000) {
        clearInterval(interval)
        setUploading(false)
        setParsed(true)
        // Calculate total
        const total = mockParsedLines.reduce((sum, item) => sum + item.qty * item.price, 0)
        setTotalPrice(total)
      }
    }, 200)
  }

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding content-container-narrow">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48BFE4] mb-3 block">
            {t('Instant Quote')}
          </span>
          <h2 className="heading-lg text-slate-900 mb-3">
            {t('Upload Your') + ' '} <span className="text-[#48BFE4]">{t('BOM')}</span>{t(', Get Instant Pricing')}
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            {t('Drag & drop your Excel or CSV bill of materials. Our AI engine matches components across 500+ suppliers in seconds.')}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!parsed ? (
            <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-3xl p-16 text-center transition-all cursor-pointer ${
                  dragOver
                    ? 'border-[#48BFE4] bg-[#48BFE4]/5 scale-[1.01]'
                    : 'border-slate-200 hover:border-[#48BFE4]/40 hover:bg-slate-50/50'
                }`}
                onClick={simulateUpload}
              >
                {uploading ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 size={48} className="text-[#48BFE4] animate-spin" />
                    <p className="text-sm font-medium text-slate-600">{t('Analyzing BOM...')}</p>
                    <div className="w-64 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div className="h-full rounded-full bg-gradient-to-r from-[#48BFE4] to-[#71B941]"
                        initial={{ width: '0%' }} animate={{ width: '100%' }}
                        transition={{ duration: 2 }} />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-[#48BFE4]/10 flex items-center justify-center mb-2">
                      <Upload size={32} className="text-[#48BFE4]" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-800">
                        <span className="text-[#48BFE4]">{t('Click to upload')}</span> {' ' + t('or drag and drop')}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{t('CSV, XLSX up to 10MB')}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] px-2 py-1 rounded bg-slate-100 text-slate-500 font-mono">.csv</span>
                      <span className="text-[10px] px-2 py-1 rounded bg-slate-100 text-slate-500 font-mono">.xlsx</span>
                      <span className="text-[10px] px-2 py-1 rounded bg-slate-100 text-slate-500 font-mono">.xls</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="glass-card overflow-hidden">
                <div className="bg-gradient-to-r from-[#0D1520] to-[#152238] px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet size={20} className="text-[#48BFE4]" />
                    <span className="text-white text-sm font-semibold">bom-list.csv</span>
                    <span className="text-xs text-slate-400">{t('5 lines ·') + ' '} {totalPrice.toLocaleString(locales[locale].regional, { style: 'currency', currency: 'USD' })} {' ' + t('total')}</span>
                  </div>
                  <CheckCircle size={20} className="text-[#71B941]" />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-slate-200/50 bg-slate-50/50">
                      <tr>
                        <th className="text-left py-3 px-5 text-xs font-semibold text-slate-400 uppercase">{t('Part Number')}</th>
                        <th className="text-right py-3 px-5 text-xs font-semibold text-slate-400 uppercase">{t('Qty')}</th>
                        <th className="text-right py-3 px-5 text-xs font-semibold text-slate-400 uppercase">{t('Unit Price')}</th>
                        <th className="text-right py-3 px-5 text-xs font-semibold text-slate-400 uppercase">{t('Subtotal')}</th>
                        <th className="text-center py-3 px-5 text-xs font-semibold text-slate-400 uppercase">{t('Status')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockParsedLines.map((line) => (
                        <tr key={line.partNumber} className="border-b border-slate-200/30 hover:bg-[#48BFE4]/[0.02] transition-colors">
                          <td className="py-3 px-5 font-mono text-xs font-medium text-slate-800">{line.partNumber}</td>
                          <td className="py-3 px-5 text-right font-mono text-xs text-slate-600">{line.qty.toLocaleString(locales[locale].regional)}</td>
                          <td className="py-3 px-5 text-right font-mono text-xs text-slate-600">${line.price.toFixed(2)}</td>
                          <td className="py-3 px-5 text-right font-mono text-xs font-semibold text-slate-800">${(line.qty * line.price).toLocaleString(locales[locale].regional)}</td>
                          <td className="py-3 px-5 text-center">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                              line.status === 'In Stock' ? 'bg-[#71B941]/10 text-[#71B941]' : 'bg-[#D6DB30]/10 text-[#D6DB30]'
                            }`}>{t(line.status)}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
                <Link href={localHref(locale, '/contact')}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#1676B9] to-[#48BFE4] text-white text-sm font-semibold hover:shadow-lg hover:shadow-[#48BFE4]/20 transition-all">
                  {t('Confirm & Request Quote') + ' '} <ArrowRight size={16} />
                </Link>
                <button onClick={() => setParsed(false)}
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-4">
                  {t('Upload another BOM')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
