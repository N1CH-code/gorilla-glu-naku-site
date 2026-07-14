import { getAdminSupabase } from './supabase'
import type { Show, Release, Video, Product, Order, ContactSubmission, Subscriber } from '@/types'

const sb = () => getAdminSupabase()

// Shows
export async function getShows(): Promise<Show[]> {
  const { data } = await sb().from('shows').select('*').order('date', { ascending: true })
  return (data as Show[]) || []
}

export async function getUpcomingShows(): Promise<Show[]> {
  const { data } = await sb()
    .from('shows')
    .select('*')
    .neq('status', 'completed')
    .gte('date', new Date().toISOString())
    .order('date', { ascending: true })
  return (data as Show[]) || []
}

export async function getPastShows(): Promise<Show[]> {
  const { data } = await sb()
    .from('shows')
    .select('*')
    .or('status.eq.completed,date.lt.' + new Date().toISOString())
    .order('date', { ascending: false })
  return (data as Show[]) || []
}

export async function createShow(show: Omit<Show, 'id' | 'created_at'>) {
  return sb().from('shows').insert([show])
}

export async function updateShow(id: string, show: Partial<Show>) {
  return sb().from('shows').update(show).eq('id', id)
}

export async function deleteShow(id: string) {
  return sb().from('shows').delete().eq('id', id)
}

// Releases
export async function getReleases(): Promise<Release[]> {
  const { data } = await sb().from('releases').select('*').order('release_date', { ascending: false })
  return (data as Release[]) || []
}

export async function getLatestRelease(): Promise<Release | null> {
  const { data } = await sb().from('releases').select('*').order('release_date', { ascending: false }).limit(1).single()
  return data as Release | null
}

export async function createRelease(release: Omit<Release, 'id' | 'created_at'>) {
  return sb().from('releases').insert([release])
}

export async function updateRelease(id: string, release: Partial<Release>) {
  return sb().from('releases').update(release).eq('id', id)
}

export async function deleteRelease(id: string) {
  return sb().from('releases').delete().eq('id', id)
}

// Videos
export async function getVideos(): Promise<Video[]> {
  const { data } = await sb().from('videos').select('*').order('date', { ascending: false })
  return (data as Video[]) || []
}

export async function createVideo(video: Omit<Video, 'id' | 'created_at'>) {
  return sb().from('videos').insert([video])
}

export async function updateVideo(id: string, video: Partial<Video>) {
  return sb().from('videos').update(video).eq('id', id)
}

export async function deleteVideo(id: string) {
  return sb().from('videos').delete().eq('id', id)
}

// Products
export async function getProducts(): Promise<Product[]> {
  const { data } = await sb().from('products').select('*').eq('visible', true).order('created_at', { ascending: false })
  return (data as Product[]) || []
}

export async function getAllProducts(): Promise<Product[]> {
  const { data } = await sb().from('products').select('*').order('created_at', { ascending: false })
  return (data as Product[]) || []
}

export async function getProduct(id: string): Promise<Product | null> {
  const { data } = await sb().from('products').select('*').eq('id', id).single()
  return data as Product | null
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at'>) {
  return sb().from('products').insert([product])
}

export async function updateProduct(id: string, product: Partial<Product>) {
  return sb().from('products').update(product).eq('id', id)
}

export async function deleteProduct(id: string) {
  return sb().from('products').delete().eq('id', id)
}

// Orders
export async function getOrders(): Promise<Order[]> {
  const { data } = await sb().from('orders').select('*').order('created_at', { ascending: false })
  return (data as Order[]) || []
}

export async function createOrder(order: Omit<Order, 'id' | 'created_at'>) {
  return sb().from('orders').insert([order]).select().single()
}

export async function updateOrder(id: string, order: Partial<Order>) {
  return sb().from('orders').update(order).eq('id', id)
}

// Contact
export async function createContactSubmission(submission: Omit<ContactSubmission, 'id' | 'created_at'>) {
  return sb().from('contacts').insert([submission])
}

// Subscribers
export async function createSubscriber(subscriber: Omit<Subscriber, 'id' | 'created_at'>) {
  return sb().from('subscribers').insert([subscriber])
}
