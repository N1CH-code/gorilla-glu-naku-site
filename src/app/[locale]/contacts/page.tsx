'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'

export default function ContactsPage() {
  const locale = useLocale()
  const t = useTranslations('contacts')
  const isRu = locale === 'ru'
  const [form, setForm] = useState({ name: '', email: '', company: '', request_type: 'booking', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, company: form.company || undefined, request_type: form.request_type, message: form.message }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      setForm({ name: '', email: '', company: '', request_type: 'booking', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none">
              {isRu ? 'Контакты' : 'Contact'}
            </h1>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4">{t('form_title')}</Badge>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('name')}</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('email')}</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" required />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('company')}</label>
                <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('request_type')}</label>
                <select value={form.request_type} onChange={(e) => setForm({ ...form, request_type: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white focus:outline-none focus:border-accent transition-colors">
                  {(['booking', 'press', 'collaboration', 'merch', 'other'] as const).map((type) => (
                    <option key={type} value={type}>
                      {t(`request_types.${type}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">{t('message')}</label>
                <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 bg-dark-3 border border-border text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors resize-none" required />
              </div>
              {status === 'success' ? (
                <p className="text-green-500 text-center font-medium">{t('success') || 'Message sent!'}</p>
              ) : status === 'error' ? (
                <p className="text-red-500 text-center font-medium">Error sending message. Try again.</p>
              ) : (
                <Button type="submit" className="w-full gap-2" disabled={status === 'sending'}>
                  <Send className="w-5 h-5" />
                  {status === 'sending' ? 'Sending...' : t('send')}
                </Button>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-6">
              {[
                { label: 'Management', email: 'management@example.com' },
                { label: 'Booking', email: 'booking@example.com' },
                { label: 'Press', email: 'press@example.com' },
                { label: 'Collaborations', email: 'collab@example.com' },
              ].map((contact) => (
                <div key={contact.label} className="flex items-center gap-4 p-4 bg-dark-3 border border-border rounded-xl">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider">{contact.label}</p>
                    <a href={`mailto:${contact.email}`} className="text-sm text-accent hover:underline">
                      {contact.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  )
}
