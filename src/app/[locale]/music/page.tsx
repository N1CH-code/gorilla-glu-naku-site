'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Music, ExternalLink } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Release {
  id: string
  title: string
  type: string
  release_date: string
  cover_url?: string
  artists?: string[]
  spotify_url?: string
  apple_music_url?: string
  youtube_url?: string
  vk_music_url?: string
  soundcloud_url?: string
}

export default function MusicPage() {
  const locale = useLocale()
  const t = useTranslations('music')
  const isRu = locale === 'ru'
  const [releases, setReleases] = useState<Release[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/releases')
      .then((res) => res.json())
      .then((data) => setReleases(Array.isArray(data) ? data : []))
      .catch(() => setReleases([]))
      .finally(() => setLoading(false))
  }, [])

  function getPlatformUrls(r: Release): [string, string][] {
    const platforms: [string, string, string][] = [
      ['spotify', 'Spotify', r.spotify_url || ''],
      ['apple_music', 'Apple Music', r.apple_music_url || ''],
      ['youtube', 'YouTube', r.youtube_url || ''],
      ['vk_music', 'VK Music', r.vk_music_url || ''],
      ['soundcloud', 'SoundCloud', r.soundcloud_url || ''],
    ]
    return platforms.filter(([, , url]) => url).map(([key, label, url]) => [key, url])
  }

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none">
              {isRu ? 'Музыка' : 'Music'}
            </h1>
          </motion.div>
        </div>
      </section>

      <Section>
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {releases.length === 0 ? (
              <p className="text-muted col-span-full">No releases yet</p>
            ) : (
              releases.map((release, i) => (
                <motion.div
                  key={release.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group bg-dark-3 border border-border rounded-2xl overflow-hidden hover:border-accent/30 transition-all"
                >
                  <div className="aspect-square bg-dark-2 flex items-center justify-center relative overflow-hidden">
                    {release.cover_url ? (
                      <img src={release.cover_url} alt={release.title} className="w-full h-full object-cover" />
                    ) : (
                      <Music className="w-20 h-20 text-muted" />
                    )}
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-all flex items-center justify-center">
                      <Button size="sm" variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        {t('listen')}
                      </Button>
                    </div>
                  </div>
                  <div className="p-6">
                    <Badge variant="default" className="mb-3">
                      {t(`types.${release.type}`)}
                    </Badge>
                    <h3 className="text-xl font-heading font-bold mb-2">{release.title}</h3>
                    <p className="text-xs text-white/30 mb-4">
                      {formatDate(release.release_date, locale as 'ru' | 'en')}
                    </p>
                    {(() => {
                      const urls = getPlatformUrls(release)
                      return urls.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {urls.map(([platform, url]) => (
                            <a key={platform} href={url} target="_blank" rel="noopener noreferrer">
                              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                                {platform} <ExternalLink className="w-3 h-3" />
                              </Button>
                            </a>
                          ))}
                        </div>
                      ) : null
                    })()}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </Section>
    </>
  )
}
