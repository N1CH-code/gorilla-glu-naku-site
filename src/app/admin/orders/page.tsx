'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download } from 'lucide-react'

interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  items: any[]
  total: number
  currency: string
  address: string
  city: string
  country: string
  postal_code?: string
  payment_status: string
  shipping_status: string
  created_at: string
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/orders')
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setOrders(Array.isArray(data) ? data : [])
    } catch { setOrders([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  const statusVariant: Record<string, 'success' | 'danger' | 'warning' | 'default'> = {
    paid: 'success',
    pending: 'warning',
    failed: 'danger',
    refunded: 'danger',
    shipped: 'success',
    delivered: 'success',
    processing: 'warning',
  }

  if (loading) return <div className="text-muted">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Orders</h1>
        <Button variant="outline" size="sm" className="gap-2" onClick={() => window.open('/api/orders/export', '_blank')}>
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="bg-dark-3 border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Order</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Customer</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Items</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Total</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Payment</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Shipping</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-muted">No orders yet</td></tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4 font-mono text-xs">#{o.id.slice(0, 8)}</td>
                    <td className="p-4">
                      <div className="font-medium">{o.customer_name}</div>
                      <div className="text-xs text-muted">{o.customer_email}</div>
                    </td>
                    <td className="p-4">
                      {Array.isArray(o.items) ? o.items.length : 0} item(s)
                    </td>
                    <td className="p-4 font-medium">{o.currency} {Number(o.total).toFixed(2)}</td>
                    <td className="p-4">
                      <Badge variant={statusVariant[o.payment_status] || 'default'}>{o.payment_status}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant={statusVariant[o.shipping_status] || 'default'}>{o.shipping_status}</Badge>
                    </td>
                    <td className="p-4 text-muted text-xs">{o.created_at ? new Date(o.created_at).toLocaleDateString() : '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
