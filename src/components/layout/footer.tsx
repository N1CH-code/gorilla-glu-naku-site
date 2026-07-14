'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import { Camera, Music2, Video, Globe } from 'lucide-react'

const socialLinks = [
  { icon: Camera, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Music2, href: 'https://open.spotify.com', label: 'Spotify' },
  { icon: Video, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Globe, href: 'https://tiktok.com', label: 'TikTok' },
]

export function Footer() {
  const locale = useLocale()
  const t = useTranslations('footer')

  const menuLinks = [
    { key: 'about', href: '/about' },
    { key: 'tour', href: '/tour' },
    { key: 'music', href: '/music' },
    { key: 'merch', href: '/merch' },
  ]

  return (
    <footer className="bg-dark-2 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link href="/" className="text-2xl font-heading font-bold">
              <span className="text-accent">GORILLA GLUE</span>
              <span className="text-white/40 mx-1">&</span>
              <span className="text-white">NAKU</span>
            </Link>
            <p className="mt-4 text-sm text-muted max-w-xs">
              {locale === 'ru'
                ? 'Российский дуэт, покоряющий мировую сцену.'
                : 'Russian duo taking over the global stage.'}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-4">
              {locale === 'ru' ? 'Меню' : 'Menu'}
            </h3>
            <div className="flex flex-col gap-3">
              {menuLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-accent transition-colors"
                >
                  {link.key.charAt(0).toUpperCase() + link.key.slice(1)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-4">
              {locale === 'ru' ? 'Соцсети' : 'Socials'}
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border hover:border-accent hover:text-accent transition-all rounded-full"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Gorilla Glu & Lil Naku. {t('rights')}
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              {t('privacy')}
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors">
              {t('terms')}
            </Link>
          </div>
          <a href="/admin/login" className="text-[10px] text-white/20 hover:text-white/50 transition-colors">
            Admin
          </a>
        </div>
      </div>
    </footer>
  )
}
