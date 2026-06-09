'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { globalOffices } from '@/lib/data'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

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
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#1676B9] via-[#48BFE4] to-[#D6DB30]">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-lg text-slate-400"
          >
            24-hour response guaranteed. Tell us what you need and we will make it happen.
          </motion.p>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="section-padding content-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="heading-md text-[#0D1520] mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-[#48BFE4] mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#0D1520]">Phone</p>
                      <p className="text-sm text-slate-500">+86 139 7219 2481</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-[#48BFE4] mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#0D1520]">Email</p>
                      <p className="text-sm text-slate-500">sales@reach-ics.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-[#48BFE4] mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#0D1520]">Working Hours</p>
                      <p className="text-sm text-slate-500">Monday - Friday, 9:00 AM - 6:00 PM (GMT+8)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Offices */}
              <div>
                <h3 className="text-base font-semibold text-[#0D1520] mb-4">Global Offices</h3>
                <div className="space-y-4">
                  {globalOffices.map((o) => (
                    <div key={o.city} className="glass-card p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin size={14} className="text-[#48BFE4]" />
                        <span className="text-sm font-semibold text-[#0D1520]">{o.city}</span>
                      </div>
                      <p className="text-xs text-[#71B941] font-medium mb-1">{o.role}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{o.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="glass-card p-8 md:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle size={56} className="text-[#71B941] mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-[#0D1520] mb-2">Thank You!</h3>
                    <p className="text-slate-500">We will get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="heading-md text-[#0D1520] mb-2">Send Us a Message</h2>
                    <p className="text-sm text-slate-500 mb-6">
                      Fill out the form below or upload your BOM directly for instant quoting.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Name *</label>
                        <input
                          required
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Company *</label>
                        <input
                          required
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                          placeholder="Company name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Phone *</label>
                        <input
                          required
                          type="tel"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                          placeholder="+86 139 0000 0000"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Email *</label>
                        <input
                          required
                          type="email"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Part Number / BOM</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                        placeholder="e.g. STM32F407VGT6 or upload your BOM file"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Quantity</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                          placeholder="e.g. 10,000"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Target Price (Optional)</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all"
                          placeholder="USD per unit"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0D1520] mb-1.5">Message *</label>
                      <textarea
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1520] placeholder-silicon-400 focus:outline-none focus:border-[#48BFE4] focus:ring-1 focus:ring-brand-cyan/20 transition-all resize-none"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#48BFE4] text-[#0D1520] text-sm font-semibold hover:bg-[#48BFE4]/90 transition-all hover:shadow-lg hover:shadow-[#48BFE4]/20"
                    >
                      <Send size={16} /> Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
