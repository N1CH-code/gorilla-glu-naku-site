'use client'

import { useState, useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter, Link } from '@/lib/navigation'
import { useCart } from '@/lib/cart-context'
import { cn } from '@/lib/utils'
import { Menu, X, ShoppingCart } from 'lucide-react'

const navLinks = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'tour', href: '/tour' },
  { key: 'music', href: '/music' },
  { key: 'videos', href: '/videos' },
  { key: 'merch', href: '/merch' },
  { key: 'contacts', href: '/contacts' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { itemCount } = useCart()
  const locale = useLocale()
  const router = useRouter()
  const t = useTranslations('nav')
  const langT = useTranslations()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isRu = locale === 'ru'
  const otherLocale = isRu ? 'en' : 'ru'

  function switchLanguage() {
    router.replace(pathname, { locale: otherLocale })
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-dark/90 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-xl font-heading font-bold tracking-tight">
            <span className="text-accent">GORILLA GLUE</span>
            <span className="text-white/60 mx-1">&</span>
            <span className="text-white">NAKU</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  'text-sm uppercase tracking-widest transition-colors hover:text-accent',
                  isActive(link.href) ? 'text-accent' : 'text-white/70'
                )}
              >
                {t(link.key as any)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href={itemCount > 0 ? '/merch?cart=1' : '/merch'}
              className="p-2 hover:text-accent transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              onClick={switchLanguage}
              className="inline-flex px-3 py-1 text-xs font-bold uppercase tracking-wider border border-white/30 hover:border-accent hover:text-accent transition-colors"
            >
              {langT('language_switch')}
            </button>

            <button
              className="lg:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-dark/95 backdrop-blur-lg border-t border-border">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className={cn(
                    'text-lg uppercase tracking-widest transition-colors hover:text-accent',
                    isActive(link.href) ? 'text-accent' : 'text-white/70'
                  )}
                >
                  {t(link.key as any)}
                </Link>
              ))}
              <button
                onClick={switchLanguage}
                className="text-lg uppercase tracking-widest text-white/50 hover:text-accent transition-colors text-left"
              >
                {langT('language_switch')}
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
