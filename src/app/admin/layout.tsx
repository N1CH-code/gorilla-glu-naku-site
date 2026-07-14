'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, Package, Calendar, Music, Video, LogOut, ShoppingBag, MessageSquare, Mail, ExternalLink } from 'lucide-react'

const adminLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/shows', label: 'Shows', icon: Calendar },
  { href: '/admin/music', label: 'Releases', icon: Music },
  { href: '/admin/videos', label: 'Videos', icon: Video },
  { href: '/admin/contacts', label: 'Messages', icon: MessageSquare },
  { href: '/admin/subscribers', label: 'Subscribers', icon: Mail },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    const check = async () => {
      const res = await fetch('/api/auth/check')
      if (!res.ok) {
        router.push('/admin/login')
      } else {
        setAuthenticated(true)
      }
    }
    check()
  }, [router])

  if (pathname === '/admin/login') return <>{children}</>

  if (!authenticated) return null

  return (
    <div className="min-h-screen bg-dark flex">
      <aside className="w-64 bg-dark-2 border-r border-border p-6 hidden lg:flex flex-col">
        <Link href="/admin" className="text-xl font-heading font-bold mb-12">
          <span className="text-accent">ADMIN</span>
          <span className="text-white/40 text-xs block mt-1">Gorilla Glu & Naku</span>
        </Link>

        <nav className="flex flex-col gap-2 flex-1">
          {adminLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 text-sm rounded-xl transition-colors ${
                pathname === link.href
                  ? 'bg-accent/10 text-accent border border-accent/30'
                  : 'text-white/60 hover:text-white hover:bg-dark-3 border border-transparent'
              }`}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/ru"
          className="flex items-center gap-3 px-4 py-3 text-sm text-white/60 hover:text-white hover:bg-dark-3 rounded-xl transition-colors mb-2"
        >
          <ExternalLink className="w-4 h-4" />
          Back to Site
        </Link>

        <button
          onClick={async () => {
            await fetch('/api/auth/logout')
            router.push('/admin/login')
          }}
          className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
