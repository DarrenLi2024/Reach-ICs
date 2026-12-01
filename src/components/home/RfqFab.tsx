'use client'

import { translator, type Locale } from '@/lib/i18n'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Phone, Mail } from 'lucide-react'

export function RfqFab({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="glass-card-dark p-6 w-80 mb-3"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-sm font-semibold">{t('Quick RFQ')}</h3>
                <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3">
                <a href="https://wa.me/8613972192481" target="_blank" rel="noopener"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#71B941]/10 border border-[#71B941]/20 hover:bg-[#71B941]/20 transition-all group">
                  <div className="w-10 h-10 rounded-full bg-[#71B941]/20 flex items-center justify-center">
                    <MessageCircle size={18} className="text-[#71B941]" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-xs font-semibold">WhatsApp</p>
                    <p className="text-[10px] text-slate-400">{t('Instant chat')}</p>
                  </div>
                  <Send size={14} className="text-[#71B941] ml-auto group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a href="tel:+8613972192481"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] transition-all group">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center">
                    <Phone size={18} className="text-[#48BFE4]" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-xs font-semibold">{t('Phone Call')}</p>
                    <p className="text-[10px] text-slate-400">+86 139 7219 2481</p>
                  </div>
                </a>

                <a href="mailto:ruby@reach-ics.com"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] transition-all group">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center">
                    <Mail size={18} className="text-[#C7924B]" />
                  </div>
                  <div className="text-left">
                    <p className="text-white text-xs font-semibold">{t('Email RFQ')}</p>
                    <p className="text-[10px] text-slate-400">{t('24hr response')}</p>
                  </div>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
            open
              ? 'bg-slate-700 text-white shadow-slate-700/20'
              : 'bg-gradient-to-br from-[#1676B9] to-[#48BFE4] text-white shadow-[#48BFE4]/30'
          }`}
        >
          {open ? <X size={22} /> : <MessageCircle size={22} />}
        </motion.button>
      </div>
    </>
  )
}
