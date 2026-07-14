'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { Check, Music, Globe, Users, Mic } from 'lucide-react'

export default function AboutPage() {
  const locale = useLocale()
  const t = useTranslations('about')
  const isRu = locale === 'ru'

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none mb-8">
              {isRu ? 'История проекта' : 'The Story'}
            </h1>
            <p className="text-xl text-white/60 max-w-3xl leading-relaxed">
              {t('intro')}
            </p>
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
            <div className="aspect-square rounded-2xl border border-border overflow-hidden">
              <img src="/about/about-artists.jpg" alt="Gorilla Glue & Lil Naku" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <Badge className="mb-4">{t('story_title')}</Badge>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              {t('story_text')}
            </p>
            <Badge className="mb-4">{t('growth_title')}</Badge>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              {t('growth_text')}
            </p>
            <Badge className="mb-4">{t('western_title')}</Badge>
            <p className="text-lg text-white/60 leading-relaxed">
              {t('western_text')}
            </p>
          </motion.div>
        </div>
      </Section>

      <Section className="bg-dark-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-4">{t('achievements_title')}</Badge>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12">
            {isRu ? 'Ключевые достижения' : 'Key Highlights'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Music, text: t('achievement_1') },
              { icon: Globe, text: t('achievement_2') },
              { icon: Mic, text: t('achievement_3') },
              { icon: Users, text: t('achievement_4') },
              { icon: Check, text: t('achievement_5') },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-6 bg-dark-3 border border-border rounded-xl"
              >
                <div className="p-3 bg-accent/10 rounded-lg shrink-0">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-sm font-medium">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <Badge className="mb-4">{t('contact_title')}</Badge>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-8">
            {isRu ? 'Связь с командой' : 'Contact the Team'}
          </h2>
          <div className="space-y-6">
            {[
              { label: t('contact_management'), email: 'management@example.com' },
              { label: t('contact_booking'), email: 'booking@example.com' },
              { label: t('contact_press'), email: 'press@example.com' },
              { label: t('contact_collab'), email: 'collab@example.com' },
            ].map((contact) => (
              <div key={contact.label} className="flex items-center justify-between p-4 bg-dark-3 border border-border rounded-xl">
                <span className="text-sm font-medium">{contact.label}</span>
                <a href={`mailto:${contact.email}`} className="text-sm text-accent hover:underline">
                  {contact.email}
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>
    </>
  )
}
