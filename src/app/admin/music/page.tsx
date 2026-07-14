'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit2, Trash2, X, Upload, Loader2 } from 'lucide-react'
import { optimizeImage } from '@/lib/images'

interface Release {
  id: string
  title: string
  type: string
  release_date: string
  cover_url?: string
  artists: string[]
  spotify_url?: string
  apple_music_url?: string
  youtube_url?: string
  vk_music_url?: string
  soundcloud_url?: string
  created_at: string
}

const defaultForm = {
  title: '',
  type: 'single' as string,
  release_date: '',
  cover_url: '',
  artists: '',
  spotify_url: '',
  apple_music_url: '',
  youtube_url: '',
  vk_music_url: '',
  soundcloud_url: '',
}

export default function AdminMusicPage() {
  const [releases, setReleases] = useState<Release[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(defaultForm)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/releases')
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setReleases(Array.isArray(data) ? data : [])
    } catch { setReleases([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  function getPayload() {
    const payload: Record<string, any> = {
      title: form.title,
      type: form.type,
      release_date: form.release_date,
    }
    if (form.cover_url) payload.cover_url = form.cover_url
    if (form.artists) payload.artists = form.artists.split(',').map((s: string) => s.trim()).filter(Boolean)
    if (form.spotify_url) payload.spotify_url = form.spotify_url
    if (form.apple_music_url) payload.apple_music_url = form.apple_music_url
    if (form.youtube_url) payload.youtube_url = form.youtube_url
    if (form.vk_music_url) payload.vk_music_url = form.vk_music_url
    if (form.soundcloud_url) payload.soundcloud_url = form.soundcloud_url
    return payload
  }

  async function handleSave() {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const res = editingId
        ? await fetch(`/api/releases/${editingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(getPayload()) })
        : await fetch('/api/releases', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(getPayload()) })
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
    if (!confirm('Delete this release?')) return
    setError('')
    try {
      const res = await fetch(`/api/releases/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      await load()
    } catch (e: any) {
      setError(e.message)
    }
  }

  function handleEdit(r: Release) {
    setForm({
      title: r.title,
      type: r.type,
      release_date: r.release_date?.slice(0, 10) || '',
      cover_url: r.cover_url || '',
      artists: Array.isArray(r.artists) ? r.artists.join(', ') : '',
      spotify_url: r.spotify_url || '',
      apple_music_url: r.apple_music_url || '',
      youtube_url: r.youtube_url || '',
      vk_music_url: r.vk_music_url || '',
      soundcloud_url: r.soundcloud_url || '',
    })
    setEditingId(r.id)
    setShowForm(true)
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(errBody.error || 'Upload failed')
      }
      const data = await res.json()
      setForm({ ...form, cover_url: data.url })
    } catch (e: any) {
      setError(e.message)
    }
    setUploading(false)
    e.target.value = ''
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
        <h1 className="text-3xl font-heading font-bold">Releases</h1>
        <Button onClick={() => { setShowForm(true); setEditingId(null); setForm(defaultForm) }} size="sm" className="gap-2">
          <Plus className="w-4 h-4" /> Add Release
        </Button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}

      {showForm && (
        <div className="mb-8 p-6 bg-dark-3 border border-border rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-heading font-bold">{editingId ? 'Edit Release' : 'New Release'}</h2>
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
                <option value="single">Single</option>
                <option value="ep">EP</option>
                <option value="album">Album</option>
                <option value="remix">Remix</option>
                <option value="feature">Feature</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Release Date</label>
              <input type="date" value={form.release_date} onChange={(e) => setForm({ ...form, release_date: e.target.value })} className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Artists (comma separated)</label>
              <input value={form.artists} onChange={(e) => setForm({ ...form, artists: e.target.value })} placeholder="Gorilla Glu, Lil Naku" className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Cover Image</label>
              <div className="flex items-center gap-4">
                {form.cover_url ? (
                  <div className="relative w-20 h-20 shrink-0">
                    <img src={optimizeImage(form.cover_url, 160)}
                      alt="cover" className="w-full h-full object-cover rounded-lg" />
                    <button onClick={() => setForm({ ...form, cover_url: '' })}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 rounded-full text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-3 px-4 py-3 bg-dark-2 border border-dashed border-border rounded-lg cursor-pointer hover:border-accent/50 transition-colors">
                    <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
                    {uploading ? <Loader2 className="w-5 h-5 animate-spin text-accent" /> : <Upload className="w-5 h-5 text-muted" />}
                    <span className="text-sm text-muted">{uploading ? 'Uploading...' : 'Upload cover'}</span>
                  </label>
                )}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted block mb-2">Platform URLs</label>
              <div className="grid grid-cols-2 gap-3">
                <input value={form.spotify_url} onChange={(e) => setForm({ ...form, spotify_url: e.target.value })} placeholder="Spotify URL" className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
                <input value={form.apple_music_url} onChange={(e) => setForm({ ...form, apple_music_url: e.target.value })} placeholder="Apple Music URL" className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
                <input value={form.youtube_url} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} placeholder="YouTube URL" className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
                <input value={form.vk_music_url} onChange={(e) => setForm({ ...form, vk_music_url: e.target.value })} placeholder="VK Music URL" className="w-full px-4 py-3 bg-dark-2 border border-border text-white" />
              </div>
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
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Date</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Artists</th>
                <th className="text-left p-4 text-muted font-medium uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {releases.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-muted">No releases yet</td></tr>
              ) : (
                releases.map((r) => (
                  <tr key={r.id} className="border-b border-border/50 hover:bg-dark-2/50">
                    <td className="p-4 font-medium">{r.title}</td>
                    <td className="p-4"><Badge variant="default">{r.type}</Badge></td>
                    <td className="p-4 text-muted">{r.release_date?.slice(0, 10)}</td>
                    <td className="p-4 text-muted">{(Array.isArray(r.artists) ? r.artists : []).join(', ')}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(r)} className="p-2 text-muted hover:text-accent transition-colors"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(r.id)} className="p-2 text-muted hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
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
