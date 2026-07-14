'use client'

import { useState, useEffect, useRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/ui/section'
import { Badge } from '@/components/ui/badge'
import { Play, ArrowRight, Music, Calendar, ShoppingBag, Headphones } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Slide = 'video' | 'village' | 'gta'

export default function HomePage() {
  const locale = useLocale()
  const t = useTranslations('hero')
  const h = useTranslations('home')
  const videoRef = useRef<HTMLVideoElement>(null)
  const [slide, setSlide] = useState<Slide>('video')

  const isRu = locale === 'ru'

  useEffect(() => {
    if (slide === 'village') {
      const timer = setTimeout(() => setSlide('gta'), 6000)
      return () => clearTimeout(timer)
    }
    if (slide === 'gta') {
      const timer = setTimeout(() => {
        setSlide('video')
        if (videoRef.current) {
          videoRef.current.currentTime = 0
          videoRef.current.play()
        }
      }, 6000)
      return () => clearTimeout(timer)
    }
  }, [slide])

  function handleVideoEnd() {
    setSlide('village')
  }

  const slideStyles: Record<Slide, string> = {
    video: 'from-dark via-dark/95 to-dark',
    village: 'from-[#1a0f00] via-[#2d1a05] to-[#1a0f00]',
    gta: 'from-[#0a0a1a] via-[#1a0a2a] to-[#0a0a1a]',
  }

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video background */}
        {slide === 'video' && (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/hero/video.mov" />
          </video>
        )}

        {/* Background images */}
        {slide === 'village' && (
          <div className="absolute inset-0">
            <img src="/hero/village.png" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        )}
        {slide === 'gta' && (
          <div className="absolute inset-0">
            <img src="/hero/gta.png" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))' }} />
          </div>
        )}

        {/* Gradient overlay (always on top of bg) */}
        <div className={`absolute inset-0 bg-gradient-to-b transition-colors duration-1000 ${slideStyles[slide]}`} style={{ opacity: 0.6 }} />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            key={slide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="default" className="mb-6 text-xs">
              {isRu ? 'РОССИЙСКИЙ ДУЭТ • МЕЖДУНАРОДНАЯ СЦЕНА' : 'RUSSIAN DUO • GLOBAL STAGE'}
            </Badge>

            {slide === 'video' && (
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold leading-none mb-6 glow">
                GORILLA GLUE
                <br />
                <span className="text-accent">&</span> LIL NAKU
              </h1>
            )}

            {slide === 'village' && <VillageTitle />}
            {slide === 'gta' && <GTATitle />}

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 text-balance">
              {isRu
                ? 'Артисты из России, строящие международную музыкальную карьеру. Atlantic Records. Мировые фиты. Новая волна.'
                : 'A Russian duo bringing post-Soviet energy and village roots to the global stage. Atlantic Records. Western collabs. The new wave.'}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link href={'/music'}>
                <Button size="lg" className="gap-3">
                  <Headphones className="w-5 h-5" />
                  {t('cta_listen')}
                </Button>
              </Link>
              <Link href={'/tour'}>
                <Button variant="outline" size="lg" className="gap-3">
                  <Calendar className="w-5 h-5" />
                  {t('cta_tour')}
                </Button>
              </Link>
              <Link href={'/merch'}>
                <Button variant="outline" size="lg" className="gap-3">
                  <ShoppingBag className="w-5 h-5" />
                  {t('cta_merch')}
                </Button>
              </Link>
              <Link href={'/videos'}>
                <Button variant="ghost" size="lg" className="gap-3">
                  <Play className="w-5 h-5" />
                  {t('cta_videos')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Carpet scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <img src="/hero/carpet.jpg" alt="scroll" className="w-10 h-10 object-cover rounded-lg shadow-lg" />
        </div>
      </section>

      {/* ABOUT */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-dark to-dark-2" />
        <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-4">{isRu ? 'Об артистах' : 'About'}</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight mb-6">
              {h('about_title')}
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              {isRu
                ? 'Gorilla Glue и Lil Naku — артисты из России, которые стремительно ворвались на международную музыкальную сцену. Сделка с Atlantic Records / Hitmaker, совместные треки с западными артистами и растущая фан-база по всему миру.'
                : 'Gorilla Glue and Lil Naku are artists from Russia who have rapidly broken into the international music scene. A deal with Atlantic Records / Hitmaker, collaborations with Western artists, and a growing fan base worldwide.'}
            </p>
            <Link href={'/about'}>
              <Button variant="ghost" className="gap-2 p-0 hover:text-accent">
                {isRu ? 'Узнать больше' : 'Learn more'} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-dark-3"
          >
            <AboutCarousel />
          </motion.div>
        </div>
      </Section>

      {/* LATEST RELEASE */}
      <Section className="bg-dark-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
              <Badge className="mb-4">{h('latest_release')}</Badge>
            <div className="grid md:grid-cols-2 gap-12 items-center mt-8">
              <div className="relative aspect-square max-w-md mx-auto w-full rounded-2xl overflow-hidden border border-border">
                <img src="/about/chicken-trap.jpg" alt="CHICKEN TRAP" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-heading font-bold mb-2">
                  CHICKEN TRAP
                </h3>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-lg mb-2">
                  <span className="text-accent font-bold">GORILLA GLUE</span>
                  <span className="text-white/40">/</span>
                  <span className="text-white/80">LIL NAKU</span>
                </div>
                <p className="text-muted mb-8">26.06.2026</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Music className="w-4 h-4" /> Spotify
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Music className="w-4 h-4" /> Apple Music
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Music className="w-4 h-4" /> YouTube
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SUBSCRIBE */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-accent/5" />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              {h('subscribe_title')}
            </h2>
            <p className="text-muted mb-8">
              {h('subscribe_text')}
            </p>
            <SubscribeForm locale={locale} />
          </motion.div>
        </div>
      </Section>
    </>
  )
}

function VillageTitle() {
  return (
    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-6"
      style={{
        fontFamily: "'Times New Roman', 'Georgia', serif",
        color: '#f0d080',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(200, 150, 50, 0.3)',
        letterSpacing: '0.05em',
      }}
    >
      <span className="block">GORILLA GLUE</span>
      <span className="text-[#8B4513] text-4xl md:text-5xl lg:text-6xl block my-1">⚘</span>
      <span className="text-[#e0b060]">&amp;</span>{' '}
      <span className="text-[#f0d080]">LIL NAKU</span>
    </h1>
  )
}

function GTATitle() {
  return (
    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-none mb-6 tracking-wide"
      style={{
        fontFamily: "'Impact', 'Arial Black', sans-serif",
        color: '#f5c842',
        WebkitTextStroke: '3px #1a0a00',
        textShadow: '3px 3px 0 #1a0a00, 6px 6px 0 rgba(0,0,0,0.3), 0 0 30px rgba(245, 200, 66, 0.4)',
      }}
    >
      <span className="block">GORILLA GLUE</span>
      <span className="text-white px-4 text-4xl md:text-5xl lg:text-6xl block my-1"
        style={{
          WebkitTextStroke: '2px #000',
          textShadow: '2px 2px 0 #000, 4px 4px 0 rgba(0,0,0,0.2)',
        }}
      >
        ✦
      </span>
      <span className="text-white" style={{ WebkitTextStroke: '2px #000' }}>&amp;</span>{' '}
      <span className="text-[#f5c842]" style={{ WebkitTextStroke: '3px #1a0a00' }}>LIL NAKU</span>
    </h1>
  )
}

const aboutPhotos = ['/about/about-1.jpg', '/about/about-2.jpg', '/about/about-3.jpg']

function AboutCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % aboutPhotos.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute inset-0">
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={aboutPhotos[index]}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {aboutPhotos.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-accent w-6' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  )
}

function SubscribeForm({ locale }: { locale: string }) {
  const t = useTranslations('home')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'duplicate' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.status === 409) { setStatus('duplicate'); setTimeout(() => setStatus('idle'), 3000); return }
      if (!res.ok) throw new Error()
      setStatus('success')
      setEmail('')
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t('subscribe_placeholder')}
        className="flex-1 px-6 py-4 bg-dark-3 border border-border rounded-none text-white placeholder:text-muted hover:border-accent/50 focus:border-accent focus:outline-none transition-colors"
        required
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="px-8 py-4 bg-accent hover:bg-accent-dark text-white font-bold uppercase tracking-wider text-sm transition-colors disabled:opacity-50"
      >
        {status === 'sending' ? '...' : t('subscribe_button')}
      </button>
      {status === 'success' && <p className="text-green-500 text-sm mt-2">Subscribed!</p>}
      {status === 'duplicate' && <p className="text-yellow-500 text-sm mt-2">Already subscribed</p>}
      {status === 'error' && <p className="text-red-500 text-sm mt-2">Error. Try again.</p>}
    </form>
  )
}
