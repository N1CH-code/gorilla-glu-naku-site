'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { Music, Video, Camera, MessageCircle, Music2, Globe, Headphones } from 'lucide-react'

const socialLinks = [
  { name: 'TikTok', icon: Globe, href: 'https://tiktok.com', color: 'hover:border-white' },
  { name: 'Instagram', icon: Camera, href: 'https://instagram.com', color: 'hover:border-pink-500' },
  { name: 'YouTube', icon: Video, href: 'https://youtube.com', color: 'hover:border-red-500' },
  { name: 'Spotify', icon: Music2, href: 'https://open.spotify.com', color: 'hover:border-green-500' },
  { name: 'Apple Music', icon: Headphones, href: 'https://music.apple.com', color: 'hover:border-pink-400' },
  { name: 'VK', icon: MessageCircle, href: 'https://vk.com', color: 'hover:border-blue-500' },
  { name: 'Telegram', icon: MessageCircle, href: 'https://t.me', color: 'hover:border-blue-400' },
  { name: 'SoundCloud', icon: Music, href: 'https://soundcloud.com', color: 'hover:border-orange-500' },
]

export default function SocialsPage() {
  const locale = useLocale()
  const t = useTranslations('socials')
  const isRu = locale === 'ru'

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none">
              {isRu ? 'Соцсети' : 'Socials'}
            </h1>
            <p className="text-xl text-white/60 mt-4">{t('follow')}</p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={`group flex items-center gap-4 p-6 bg-dark-3 border border-border rounded-xl transition-all ${link.color} hover:bg-dark-2`}
            >
              <link.icon className="w-8 h-8 text-white/60 group-hover:text-white transition-colors" />
              <span className="text-lg font-bold">{link.name}</span>
            </motion.a>
          ))}
        </div>
      </Section>
    </>
  )
}
