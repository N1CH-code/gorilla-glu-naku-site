'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, Ticket } from 'lucide-react'
import { formatDate } from '@/lib/utils'

const tourBgPhotos = [
  '/tour/1_слайд.jpg',
  '/tour/14_слайд.jpg',
  '/tour/3__2_.png',
  '/tour/dsc_1940.jpg',
  '/tour/dsc_2307.jpg',
  '/tour/hys_2318__3_.jpg',
  '/tour/img_9373__1_.jpg',
  '/tour/p1085312__2_.jpg',
]

interface Show {
  id: string
  date: string
  city: string
  country: string
  venue: string
  format: string
  status: string
  ticket_url?: string
}

export default function TourPage() {
  const locale = useLocale()
  const t = useTranslations('tour')
  const isRu = locale === 'ru'
  const [shows, setShows] = useState<Show[]>([])
  const [loading, setLoading] = useState(true)
  const [bgIndex, setBgIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((i) => (i + 1) % tourBgPhotos.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    fetch('/api/shows')
      .then((res) => res.json())
      .then((data) => setShows(Array.isArray(data) ? data.filter((s: Show) => s.status !== 'completed') : []))
      .catch(() => setShows([]))
      .finally(() => setLoading(false))
  }, [])

  const statusVariant: Record<string, 'success' | 'danger' | 'warning'> = {
    tickets_available: 'success',
    sold_out: 'danger',
    announced: 'warning',
  }

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={bgIndex}
              src={tourBgPhotos[bgIndex]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-dark" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">{t('title')}</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-none">
              {isRu ? 'Туры и концерты' : 'Tour & Shows'}
            </h1>
          </motion.div>
        </div>
      </section>

      <Section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-heading font-bold mb-8 uppercase tracking-wider">
            {t('upcoming')}
          </h2>

          {loading ? (
            <p className="text-muted">Loading...</p>
          ) : shows.length === 0 ? (
            <p className="text-muted">{t('no_shows')}</p>
          ) : (
            <div className="space-y-4">
              {shows.map((show, i) => (
                <motion.div
                  key={show.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 p-6 bg-dark-3 border border-border hover:border-accent/30 transition-all rounded-xl"
                >
                  <div className="flex items-center gap-4 md:w-48 shrink-0">
                    <Calendar className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-heading font-bold text-lg">
                      {formatDate(show.date, locale as 'ru' | 'en')}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted shrink-0" />
                      <span className="font-medium">
                        {show.city}, {show.country}
                      </span>
                    </div>
                    <span className="text-sm text-muted">{show.venue}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <Badge variant={statusVariant[show.status] || 'warning'}>
                      {t(`statuses.${show.status}`)}
                    </Badge>
                    {show.ticket_url && (
                      <a href={show.ticket_url} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="gap-2">
                          <Ticket className="w-4 h-4" />
                          {t('tickets')}
                        </Button>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </Section>
    </>
  )
}
