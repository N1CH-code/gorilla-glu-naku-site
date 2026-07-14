'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit2, Trash2, X } from 'lucide-react'

interface Show {
  id: string
  date: string
  city: string
  country: string
  venue: string
  format: string
  status: string
  ticket_url?: string
  source_url?: string
  poster_url?: string
  comment?: string
  created_at: string
}

const defaultForm = {
  date: '',
  city: '',
  country: '',
  venue: '',
  format: 'solo_concert',
  status: 'announced',
  ticket_url: '',
  source_url: '',
  poster_url: '',
  comment: '',
}

type FormData = typeof defaultForm

const FORMATS = ['solo_concert', 'festival', 'club_show', 'media_performance'] as const
const STATUSES = ['announced', 'tickets_soon', 'tickets_available', 'sold_out', 'completed'] as const

export default function AdminShowsPage() {
  const [shows, setShows] = useState<Show[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormData>(defaultForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/shows')
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setShows(Array.isArray(data) ? data : [])
    } catch { setShows([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  async function handleSave() {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const res = editingId
        ? await fetch(`/api/shows/${editingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
        : await fetch('/api/shows', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Save failed')
      }
      setSuccess('Saved!')
      handleCancel()
      await load()
    } catch (e: any) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this show?')) return
    setError('')
    try {
      const res = await fetch(`/api/shows/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      await load()
    } catch (e: any) {
      setError(e.message)
    }
  }

  function handleEdit(show: Show) {
    setForm({
      date: show.date?.slice(0, 10) || '',
      city: show.city,
      country: show.country,
      venue: show.venue,
      format: show.format,
      status: show.status,
      ticket_url: show.ticket_url || '',
      source_url: show.source_url || '',
      poster_url: show.poster_url || '',
      comment: show.comment || '',
    })
    setEditingId(show.id)
    setShowForm(true)
  }

  function handleCancel() {
    setShowForm(false)
    setEditingId(null)
    setForm(defaultForm)
  }

  const statusVariant: Record<string, 'success' | 'danger' | 'warning'> = {
    tickets_available: 'success',
    sold_out: 'danger',
    tickets_soon: 'warning',
    announced: 'warning',
    completed: 'warning',
  }

  if (loading) return <div className="text-muted">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Shows</h1>
        <Button onClick={() => { setShowForm(true); setEditingId(null); setForm(defaultForm) }} size="sm" className="gap-2">
          <Plus className="w-4 h-4" /> Add Show
        </Button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}

      {showForm && (
        <div className="mb-8 p-6 bg-dark-3 border border-border rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-heading font-bold">{editingId ? 'Edit Show' : 'New Show'}</h2>
            <button onClick={handleCancel} className="text-muted hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">City</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Country</label>
              <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Venue</label>
              <input value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Format</label>
              <select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white">
                {FORMATS.map((f) => <option key={f} value={f}>{f.replace('_', ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white">
                {STATUSES.map((s) => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Ticket URL</label>
              <input value={form.ticket_url} onChange={(e) => setForm({ ...form, ticket_url: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Source URL</label>
              <input value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Poster URL</label>
              <input value={form.poster_url} onChange={(e) => setForm({ ...form, poster_url: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Comment</label>
              <input value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
            <Button variant="ghost" onClick={handleCancel}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="bg-dark-3 border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Date</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">City</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Venue</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Format</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Status</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shows.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-muted">No shows yet</td></tr>
              ) : (
                shows.map((show) => (
                  <tr key={show.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4">{show.date?.slice(0, 10)}</td>
                    <td className="p-4">{show.city}, {show.country}</td>
                    <td className="p-4 text-muted">{show.venue}</td>
                    <td className="p-4"><Badge variant="default">{show.format}</Badge></td>
                    <td className="p-4"><Badge variant={statusVariant[show.status] || 'warning'}>{show.status}</Badge></td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(show)} className="p-2 text-muted hover:text-accent transition-colors"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(show.id)} className="p-2 text-muted hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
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
