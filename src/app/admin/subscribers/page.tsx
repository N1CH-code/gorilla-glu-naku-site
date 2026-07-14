'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

interface Subscriber {
  id: string
  email: string
  created_at: string
}

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/subscribers')
      const data = await res.json()
      setSubscribers(Array.isArray(data) ? data : [])
    } catch { setSubscribers([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  function exportCSV() {
    const csv = 'email,subscribed_at\n' + subscribers.map((s) => `${s.email},${s.created_at}`).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'subscribers.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) return <div className="text-muted">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Subscribers</h1>
        <Button variant="outline" size="sm" className="gap-2" onClick={exportCSV}>
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="bg-dark-3 border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Email</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Subscribed</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.length === 0 ? (
                <tr><td colSpan={2} className="p-8 text-center text-muted">No subscribers yet</td></tr>
              ) : (
                subscribers.map((s) => (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4">{s.email}</td>
                    <td className="p-4 text-muted text-xs">{s.created_at ? new Date(s.created_at).toLocaleString() : '—'}</td>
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
