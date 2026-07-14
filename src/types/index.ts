export type Locale = 'ru' | 'en'

export interface Show {
  id: string
  date: string
  city: string
  country: string
  venue: string
  format: EventFormat
  status: EventStatus
  ticket_url?: string
  source_url?: string
  poster_url?: string
  comment?: string
  created_at: string
}

export type EventFormat = 'solo_concert' | 'festival' | 'club_show' | 'media_performance'
export type EventStatus = 'announced' | 'tickets_soon' | 'tickets_available' | 'sold_out' | 'completed'

export interface Release {
  id: string
  title: string
  cover_url?: string
  release_date: string
  artists: string[]
  featured_artists?: string[]
  type: ReleaseType
  description?: string
  spotify_url?: string
  apple_music_url?: string
  youtube_url?: string
  vk_music_url?: string
  soundcloud_url?: string
  created_at: string
}

export type ReleaseType = 'single' | 'ep' | 'album' | 'remix' | 'feature'

export interface Video {
  id: string
  title: string
  type: VideoType
  source_url: string
  platform?: 'youtube' | 'tiktok' | 'other'
  date: string
  created_at: string
}

export type VideoType = 'music_video' | 'live' | 'backstage' | 'reality' | 'montage' | 'tiktok_edit'

export interface Product {
  id: string
  name: string
  description?: string
  composition?: string
  country_of_origin?: string
  price: number
  currency: 'USD' | 'RUB'
  images?: string[]
  sizes?: string[]
  size_chart_url?: string
  preorder?: boolean
  preorder_text_ru?: string
  preorder_text_en?: string
  shipping_date?: string
  stock?: number
  visible?: boolean
  created_at: string
}

export interface CartItem {
  product_id: string
  name: string
  price: number
  currency: 'USD' | 'RUB'
  size: string
  quantity: number
  image: string
}

export interface Order {
  id: string
  items: any[]
  total: number
  currency: 'USD' | 'RUB'
  customer_name: string
  customer_email: string
  customer_phone?: string
  address: string
  city: string
  country: string
  postal_code?: string
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
  shipping_status: 'pending' | 'processing' | 'shipped' | 'delivered'
  created_at: string
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  company?: string
  request_type: RequestType
  message: string
  created_at: string
}

export type RequestType = 'booking' | 'press' | 'collaboration' | 'merch' | 'other'

export interface Subscriber {
  id: string
  email: string
  name?: string
  country?: string
  consent?: boolean
  created_at: string
}

export interface SocialLink {
  id: string
  platform: string
  url: string
  icon: string
  order: number
}
