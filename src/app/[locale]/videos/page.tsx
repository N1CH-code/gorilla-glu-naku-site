'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Play, Film } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Video {
  id: string
  title: string
  type: string
  date: string
  source_url: string
}

export default function VideosPage() {
  const locale = useLocale()
  const t = useTranslations('videos')
  const isRu = locale === 'ru'
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/videos')
      .then((res) => res.json())
      .then((data) => setVideos(Array.isArray(data) ? data : []))
      .catch(() => setVideos([]))
      .finally(() => setLoading(false))
  }, [])

  function getYouTubeId(url: string) {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/)
    return match ? match[1] : null
  }

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none">
              {isRu ? 'Видео' : 'Videos'}
            </h1>
          </motion.div>
        </div>
      </section>

      <Section>
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : videos.length === 0 ? (
          <p className="text-muted">{t('no_videos')}</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, i) => {
              const ytId = getYouTubeId(video.source_url)
              return (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group bg-dark-3 border border-border rounded-2xl overflow-hidden hover:border-accent/30 transition-all"
                >
                  <a href={video.source_url} target="_blank" rel="noopener noreferrer">
                    <div className="aspect-video bg-dark-2 flex items-center justify-center relative overflow-hidden">
                      {ytId ? (
                        <img
                          src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Film className="w-16 h-16 text-muted" />
                      )}
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                          <Play className="w-6 h-6 text-white ml-1" />
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <Badge>{t(`types.${video.type}`)}</Badge>
                      <span className="text-xs text-muted shrink-0">
                        {formatDate(video.date, locale as 'ru' | 'en')}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-bold">{video.title}</h3>
                    <a href={video.source_url} target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="sm" className="gap-2 mt-3 p-0 hover:text-accent">
                        <Play className="w-4 h-4" /> {t('watch')}
                      </Button>
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </Section>
    </>
  )
}
