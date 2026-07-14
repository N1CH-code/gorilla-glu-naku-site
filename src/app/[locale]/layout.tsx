import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CartProvider } from '@/lib/cart-context'
import PageTracker from '@/components/PageTracker'

const locales = ['ru', 'en']

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return {
    title: locale === 'ru' ? 'Gorilla Glu & Lil Naku — Официальный сайт' : 'Gorilla Glu & Lil Naku — Official Website',
    description: locale === 'ru'
      ? 'Российский дуэт. Atlantic Records / Hitmaker. Слушай, смотри и покупай мерч.'
      : 'Russian duo. Atlantic Records / Hitmaker. Listen, watch and buy merch.',
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!locales.includes(locale)) notFound()

  const messages = await getMessages()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <CartProvider>
        <PageTracker />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </CartProvider>
    </NextIntlClientProvider>
  )
}
