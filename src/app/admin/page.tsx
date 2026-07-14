'use client'

import { useEffect, useState } from 'react'
import { Calendar, Music, Video, ShoppingBag, MessageSquare, Mail, DollarSign, Eye, Users, Construction } from 'lucide-react'

interface Stat {
  label: string
  value: string
  icon: React.ReactNode
  href: string
}

async function fetchJson(url: string, fallback: any = []) {
  try {
    const res = await fetch(url)
    return await res.json()
  } catch {
    return fallback
  }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stat[]>([])
  const [maintenance, setMaintenance] = useState(false)
  const [toggling, setToggling] = useState(false)

  useEffect(() => {
    async function load() {
      const [shows, releases, videos, products, orders, contacts, subscribers, vs, settings] = await Promise.all([
        fetchJson('/api/shows'),
        fetchJson('/api/releases'),
        fetchJson('/api/videos'),
        fetchJson('/api/products'),
        fetchJson('/api/orders'),
        fetchJson('/api/contacts'),
        fetchJson('/api/subscribers'),
        fetchJson('/api/stats', { total: 0, today: 0, unique_visitors: 0, today_unique: 0 }),
        fetchJson('/api/settings', {}),
      ])

      if (settings.maintenance?.enabled === true) {
        setMaintenance(true)
      }

      const totalRevenue = Array.isArray(orders)
        ? orders.reduce((sum: number, o: any) => sum + parseFloat(o.total || '0'), 0)
        : 0

      setStats([
        { label: 'Today Views', value: String(vs.today || 0), icon: <Eye className="w-5 h-5 text-accent" />, href: '#' },
        { label: 'Total Views', value: String(vs.total || 0), icon: <Eye className="w-5 h-5 text-accent" />, href: '#' },
        { label: 'Visitors Today', value: String(vs.today_unique || 0), icon: <Users className="w-5 h-5 text-accent" />, href: '#' },
        { label: 'Total Visitors', value: String(vs.unique_visitors || 0), icon: <Users className="w-5 h-5 text-accent" />, href: '#' },
        { label: 'Shows', value: String(Array.isArray(shows) ? shows.length : 0), icon: <Calendar className="w-5 h-5 text-accent" />, href: '/admin/shows' },
        { label: 'Releases', value: String(Array.isArray(releases) ? releases.length : 0), icon: <Music className="w-5 h-5 text-accent" />, href: '/admin/music' },
        { label: 'Videos', value: String(Array.isArray(videos) ? videos.length : 0), icon: <Video className="w-5 h-5 text-accent" />, href: '/admin/videos' },
        { label: 'Products', value: String(Array.isArray(products) ? products.length : 0), icon: <ShoppingBag className="w-5 h-5 text-accent" />, href: '/admin/products' },
        { label: 'Orders', value: String(Array.isArray(orders) ? orders.length : 0), icon: <DollarSign className="w-5 h-5 text-accent" />, href: '/admin/orders' },
        { label: 'Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: <DollarSign className="w-5 h-5 text-green-500" />, href: '/admin/orders' },
        { label: 'Messages', value: String(Array.isArray(contacts) ? contacts.length : 0), icon: <MessageSquare className="w-5 h-5 text-accent" />, href: '/admin/contacts' },
        { label: 'Subscribers', value: String(Array.isArray(subscribers) ? subscribers.length : 0), icon: <Mail className="w-5 h-5 text-accent" />, href: '/admin/subscribers' },
      ])
    }
    load()
  }, [])

  async function toggleMaintenance() {
    setToggling(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'maintenance', value: { enabled: !maintenance } }),
      })
      if (res.ok) setMaintenance(!maintenance)
    } catch {}
    setToggling(false)
  }

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold mb-8">Dashboard</h1>

      <div className="mb-8 p-6 bg-dark-3 border border-border rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Construction className={`w-5 h-5 ${maintenance ? 'text-accent' : 'text-muted'}`} />
            <div>
              <p className="font-bold text-sm">Maintenance Mode</p>
              <p className="text-xs text-muted">
                {maintenance
                  ? '404 page is shown to all visitors'
                  : 'Site is visible to everyone'}
              </p>
            </div>
          </div>
          <button
            onClick={toggleMaintenance}
            disabled={toggling}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              maintenance
                ? 'bg-accent hover:bg-accent-dark text-white'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            {toggling ? '...' : maintenance ? 'Turn Off' : 'Turn On'}
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="p-6 bg-dark-3 border border-border rounded-xl hover:border-accent/30 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl font-heading font-bold">{stat.value}</span>
              {stat.icon}
            </div>
            <p className="text-sm text-muted">{stat.label}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
