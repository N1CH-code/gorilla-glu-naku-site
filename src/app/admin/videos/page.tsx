'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit2, Trash2, X } from 'lucide-react'

interface Video {
  id: string
  title: string
  type: string
  date: string
  source_url: string
  preview_url?: string
  platform?: string
  created_at: string
}

const defaultForm = {
  title: '',
  type: 'music_video' as string,
  date: '',
  source_url: '',
  preview_url: '',
  platform: 'youtube',
}

const VIDEO_TYPES = ['music_video', 'live', 'backstage', 'reality', 'montage', 'tiktok_edit'] as const
const PLATFORMS = ['youtube', 'tiktok', 'other'] as const

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(defaultForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/videos')
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setVideos(Array.isArray(data) ? data : [])
    } catch { setVideos([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  async function handleSave() {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const payload: Record<string, any> = {
        title: form.title,
        type: form.type,
        date: form.date,
        source_url: form.source_url,
      }
      if (form.preview_url) payload.preview_url = form.preview_url
      if (form.platform && form.platform !== 'youtube') payload.platform = form.platform
      const res = editingId
        ? await fetch(`/api/videos/${editingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        : await fetch('/api/videos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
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
    if (!confirm('Delete this video?')) return
    setError('')
    try {
      const res = await fetch(`/api/videos/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      await load()
    } catch (e: any) {
      setError(e.message)
    }
  }

  function handleEdit(v: Video) {
    setForm({
      title: v.title,
      type: v.type,
      date: v.date?.slice(0, 10) || '',
      source_url: v.source_url,
      preview_url: v.preview_url || '',
      platform: v.platform || 'youtube',
    })
    setEditingId(v.id)
    setShowForm(true)
  }

  function handleCancel() {
    setShowForm(false)
    setEditingId(null)
    setForm(defaultForm)
  }

  if (loading) return <div className="text-muted">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-heading font-bold">Videos</h1>
        <Button onClick={() => { setShowForm(true); setEditingId(null); setForm(defaultForm) }} size="sm" className="gap-2">
          <Plus className="w-4 h-4" /> Add Video
        </Button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}

      {showForm && (
        <div className="mb-8 p-6 bg-dark-3 border border-border rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-heading font-bold">{editingId ? 'Edit Video' : 'New Video'}</h2>
            <button onClick={handleCancel} className="text-muted hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white">
                {VIDEO_TYPES.map((t) => <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Platform</label>
              <select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white">
                {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Preview URL</label>
              <input value={form.preview_url} onChange={(e) => setForm({ ...form, preview_url: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Source URL</label>
              <input value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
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
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Title</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Type</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Platform</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Date</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-muted">No videos yet</td></tr>
              ) : (
                videos.map((v) => (
                  <tr key={v.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4 font-medium">{v.title}</td>
                    <td className="p-4"><Badge variant="default">{v.type}</Badge></td>
                    <td className="p-4 text-muted">{v.platform || 'youtube'}</td>
                    <td className="p-4 text-muted">{v.date?.slice(0, 10)}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(v)} className="p-2 text-muted hover:text-accent transition-colors"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(v.id)} className="p-2 text-muted hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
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
