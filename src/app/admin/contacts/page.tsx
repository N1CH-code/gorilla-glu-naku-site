'use client'

import { useEffect, useState, useCallback } from 'react'

interface Contact {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/contacts')
      const data = await res.json()
      setContacts(Array.isArray(data) ? data : [])
    } catch { setContacts([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  if (loading) return <div className="text-muted">Loading...</div>

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold mb-8">Messages</h1>
      <div className="bg-dark-3 border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Date</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Name</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Email</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Message</th>
              </tr>
            </thead>
            <tbody>
              {contacts.length === 0 ? (
                <tr><td colSpan={4} className="p-8 text-center text-muted">No messages yet</td></tr>
              ) : (
                contacts.map((c) => (
                  <tr key={c.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4 text-muted text-xs">{c.created_at ? new Date(c.created_at).toLocaleString() : '—'}</td>
                    <td className="p-4 font-medium">{c.name}</td>
                    <td className="p-4 text-accent">{c.email}</td>
                    <td className="p-4 text-muted max-w-xs truncate">{c.message}</td>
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
