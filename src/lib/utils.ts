import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string, locale: 'ru' | 'en') {
  return new Date(date).toLocaleDateString(locale === 'ru' ? 'ru-RU' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatPrice(price: number, currency: 'USD' | 'RUB') {
  return new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'ru-RU', {
    style: 'currency',
    currency,
  }).format(price)
}
